import React from 'react';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import Certifications from './components/Certifications.jsx';

const sampleProjects = [
  { title: 'Storyscape', description: 'An interactive storytelling web app.', link: '#' },
];

export default function App() {
  return (
    <div className="app">
      <header className="hero flex items-center justify-between">
        <div>
          <h1>Hi, I'm Praveen</h1>
          <p>Front-end developer & CyberSecurity enthusiast</p>
        </div>
        <div className="flex items-center space-x-4">
          <nav className="nav space-x-4">
            <a href="#home" className="hover:underline">Home</a>
            <a href="#skills" className="hover:underline">Skills</a>
            <a href="#projects" className="hover:underline">Projects</a>
            <a href="#certifications" className="hover:underline">Certifications</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
          <div className="photo-circle" title="Your photo">
            <img src="profile.jpg" alt="Profile" />
          </div>
        </div>
      </header>

      <main className="content">
        <section id="home" className="section">
          <h2>About Me</h2>
          <p>Here you can find more information about me, my background, and my interests.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <aside className="p-6 rounded-lg bg-opacity-5" style={{background:'rgba(255,255,255,0.02)'}}>
              <h3 className="text-xl font-semibold mb-3" style={{color:'var(--primary)'}}>💡 Get to know me!</h3>
              <p>
                I'm an Aspiring Software Engineer and Frontend Web Developer passionate about building responsive, user-friendly Websites and Web Applications that drive the success of digital products. With hands-on experience in the MERN Stack (MongoDB, Express.js, React, Node.js), I love turning ideas into scalable and impactful solutions.
              </p>
              <p className="mt-4">
                I also enjoy sharing knowledge from my journey in Web Development so it can inspire and help other members of the Developer Community.
              </p>
            </aside>

            <aside className="p-6 rounded-lg bg-opacity-5" style={{background:'rgba(255,255,255,0.02)'}}>
              <h3 className="text-xl font-semibold mb-3" style={{color:'var(--primary)'}}>🎓 Education</h3>
              <div>
                <div className="text-lg font-semibold">Bachelor of Computer Engineering And Technology</div>
                <div className="text-sm mt-1" style={{color:'var(--muted)'}}>Chaitanya Bharathi Institute of Technology</div>

                <div className="mt-4">
                  <div className="text-lg font-semibold">Ethical Hacking</div>
                  <div className="text-sm mt-1" style={{color:'var(--muted)'}}>Completed via NPTEL — IIT Kharagpur</div>
                  <div className="text-sm mt-2">A 12-week course covering fundamentals of ethical hacking, assessments, and practical security techniques.</div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section id="skills" className="section">
          <Skills />
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <Projects projects={sampleProjects} />
        </section>

        <section id="certifications" className="section">
          <Certifications items={[ 'Ethical Hacking' ]} />
        </section>

        <section id="contact" className="section">
          <Contact />
        </section>
      </main>

      <footer className="footer flex items-center justify-between">
        <div>© {new Date().getFullYear()} [Praveen]</div>
        <div className="flex space-x-4">
          <a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.5a4.5 4.5 0 1 0 .001 9.001A4.5 4.5 0 0 0 12 8.5zm5.2-3.7a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z"/></svg>
          </a>
          <a href="https://youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23 7s-.2-1.6-.8-2.3c-.7-.9-1.5-.9-1.9-1C17.9 3 12 3 12 3s-5.9 0-8.3.7c-.4.1-1.2.1-1.9 1C1.2 5.4 1 7 1 7S1 8.8 1.2 10.5c.2 1.7.8 3 1.3 3.9.7 1.1 1.5 1.1 1.9 1.2C6.1 16.9 12 17 12 17s5.9 0 8.3-.7c.4-.1 1.2-.1 1.9-1 .5-.9 1.1-2.2 1.3-3.9.2-1.7.2-3.5.2-3.5zM9.8 14.1V9.9l4.8 2.1-4.8 2.1z"/></svg>
          </a>
          <a href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 16 .9a4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-14h4v2a4 4 0 0 1 4-2zM2 9h4v14H2zM4 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></svg>
          </a>
        </div>
      </footer>
    </div>
  );
}
