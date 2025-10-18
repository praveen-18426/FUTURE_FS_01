import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import nodemailer from 'nodemailer';
import bodyParser from 'body-parser';
import { MongoClient } from 'mongodb';

// Load environment variables from .env when present
dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

let mongoClient = null;
let contactsCollection = null;

// Initialize optional MongoDB if MONGODB_URI present
async function initMongo() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return;
  try {
    mongoClient = new MongoClient(uri, { connectTimeoutMS: 5000 });
    await mongoClient.connect();
    const db = mongoClient.db(process.env.MONGODB_DB || 'portfolio');
    contactsCollection = db.collection('contacts');
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('Failed to connect to MongoDB', err);
    mongoClient = null;
  }
}

// POST /api/contact - expects { name, email, message }
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Missing fields' });
  }

  // Save to MongoDB if configured (best-effort)
  let saved = false;
  if (contactsCollection) {
    try {
      await contactsCollection.insertOne({ name, email, message, createdAt: new Date() });
      saved = true;
    } catch (err) {
      console.error('Failed to save contact to MongoDB', err);
    }
  }

  // Configure Nodemailer transporter using environment variables
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.example.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER || 'user@example.com',
      pass: process.env.SMTP_PASS || 'password'
    }
  });

  const mailOptions = {
    from: `${name} <${email}>`,
    to: process.env.CONTACT_EMAIL || 'you@example.com',
    subject: `Portfolio contact from ${name}`,
    text: message,
    html: `<p>${message}</p><p>From: ${name} &lt;${email}&gt;</p>`
  };

  try {
    await transporter.sendMail(mailOptions);
    return res.json({ ok: true, saved, sent: true });
  } catch (err) {
    console.error('Mail error', err);
    return res.status(500).json({ ok: false, saved, sent: false, error: 'Failed to send email' });
  }
});

// Admin endpoint to list contacts (protected by ADMIN_TOKEN env var)
app.get('/api/contacts', async (req, res) => {
  const token = req.headers['x-admin-token'] || req.query.token;
  if (!process.env.ADMIN_TOKEN || token !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }

  if (!contactsCollection) return res.json({ ok: true, contacts: [] });
  try {
    const items = await contactsCollection.find().sort({ createdAt: -1 }).limit(200).toArray();
    return res.json({ ok: true, contacts: items });
  } catch (err) {
    console.error('Failed to fetch contacts', err);
    return res.status(500).json({ ok: false, error: 'Failed to fetch contacts' });
  }
});

const port = process.env.PORT || 5000;
(async () => {
  await initMongo();
  app.listen(port, () => console.log(`Server listening on ${port}`));
})();
