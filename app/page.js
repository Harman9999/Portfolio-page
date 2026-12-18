"use client";

import { useState } from "react";
import Image from "next/image";
import ProjectLayout from "./projectLayout";
import CursorDots from "./cursorDots";
import ChatBot from "./chatBot";

export default function Home() {
  const [contactVisible, setContactVisible] = useState(false);
  return (
      <main>
        <CursorDots/>
        <nav className="navbar">
          <a href="#home" className="logo">
            portfolio<span>.</span>
          </a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
          </div>
        </nav>

        <section className="hero" id="home">
          <div className="hero-content">
            <div className="intro-label">
              <span className="status-dot"></span>
              WELCOME!
            </div>

            <h1>
              Hi, I'm <br />
              <span className="gradient-text">
                Harmandeep.
              </span>
            </h1>

            <h2>Developer &amp; Creator.</h2>

            <p>
              I love to explore new ideas and turn them into something real with my creativity and technologies.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore my work ↗
              </a>

              <a href="#about" className="secondary-btn">
                About me
              </a>
            </div>
            <div className="contact-information" id="contact-links">
              <a href="https://github.com/Harman9999" target="_blank"><span>GitHub ↗</span></a>
              <a href="https://www.linkedin.com/in/harmandeep-singh-3bba0b33b/" target="_blank"><span>LinkedIn ↗</span></a>
              <a href="/documents/Resume.pdf" target="_blank"><span>Resume ↗</span></a>
              <a href="#contact"><span id="contactBtn">Contact</span></a>
            </div>
          </div>
          <img src="/images/websitePic.png" className="photo-myself"/>
          
        </section>

        {/* Technology Stack */}
        <div className="divider">
          <span>◆</span>
        </div>
        <section className="tech-stack">
          <p>TECH STACK</p>
          <span>HTML</span>
          <span>CSS</span>
          <span>Java</span>
          <span>JavaScript</span>
          <span>Python</span>
          <span>PHP</span>
          <span>C++</span>
          <span>React</span>
          <span>Node.js</span>
          <span>SQLite</span>
          <span>MySQL</span>
          <span>Swift</span>
          <span>Next.js</span>
        </section>

        {/* About Section */}
        <section className="content-section" id="about">
          <div className="about-handler">

            <div className="about-section-content">
              <p className="section-label">ABOUT ME!</p>
              <h2>A passion for building</h2>
              <p className="description">
                Computer Science student at San Jose State University passionate about developing web applications, integrating APIs, and building AI-powered tools to solve common real-world problems. 
                Created programs that can handle user data securely using PHP and MySQL. Designed AI-driven analytics with live data to give an edge in competitive crypto or stock decisions using Python. 
                Currently, I’m designing and building multi-agent LLM systems that help businesses automate operations by handling customer tickets and product descriptions using Python.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="content-section" id="projects">
          <p className="section-label">PROJECTS!</p>
          <h2>Personal Projects</h2>
          <div className="projects-handler">
            <aside className="sidebar">
              <h3>Work</h3>
              <p>Project 1: Stock/Crypto Bot</p>
              <p>Project 2: Finance Tracker</p>
            </aside>
            <div className="project-section" id="format-projects">
              {/* Project 1 */}
              <a href="https://github.com/Harman9999/Stock-Alert-Bot" target="_blank" title="Open project in GitHub"><ProjectLayout projectNum="0 / 1" classN="project-reverse" classC="project-card" label="AI-Powered Chat-Bot" project_name="Stock/Crypto Bot" des="This is a discord bot which will show you stock/crypto prices which you can set alerts to. The main feature of this discord bot is that you can use it to give you any important news updates powered and filtered by AI." image="/images/stock-alert-bot.png">
                  <span>Python</span>
                  <span>Discord.py</span>
                  <span>SQLite</span>
                  <span>Alpaca API</span>
                  <span>Coindesk RSS</span>
                  <span>Finnhub API</span>
                  <span>OpenAI API</span>
              </ProjectLayout></a>
              
              {/* Project 2 */}
              <a href="https://github.com/Harman9999/PHP-Log-In-System" target="_blank" title="Open project in GitHub"><ProjectLayout projectNum="0 / 2" classN="project-con" classC="project-card" label="Full Stack Application" project_name="PHP-Log-in-System" des="Lets users create an account, log in, and come back later without making a new account. I also made sure passwords are stored securely and used prepared SQL statements to help protect the website from SQL injection attacks." image="/images/stock-alert-bot.png">
                  <span>PHP</span>
                  <span>JavaScript</span>
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>MySQL</span>
              </ProjectLayout></a>
              <a href="https://github.com/Harman9999/PHP-Log-In-System" target="_blank" title="Open project in GitHub"><ProjectLayout projectNum="0 / 2" classN="project-con" classC="project-card" label="Full Stack Application" project_name="PHP-Log-in-System" des="Lets users create an account, log in, and come back later without making a new account. I also made sure passwords are stored securely and used prepared SQL statements to help protect the website from SQL injection attacks." image="/images/stock-alert-bot.png">
                  <span>PHP</span>
                  <span>JavaScript</span>
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>MySQL</span>
              </ProjectLayout></a>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="content-section" id="contact">
          <p className="section-label">Lets get in touch!</p>
          <h2>Contact Me</h2>
          <div className="contactContainer">
            <div className="contactInformationPage">
              <aside className="contact-sidebar">
                <p className="contact-description">Let's get in contact with each other and develop together!</p>
                <span className="contactBtn" onClick={() => setContactVisible(!contactVisible)}>Phone Number & Email</span>
              {contactVisible && (
                  <div className="contact-details">
                      <span id="emailContact">Email: harmandeepsingh3348@gmail.com</span>
                      <span id="phoneContact">Phone Number: +1 (669) 297 4345</span>
                  </div>
                )}
              </aside>
            </div>
            
            <div className="contactLayout">
                <form className="contactForm">
                  <label htmlFor="contact-name">Name<span className="form-star"> *</span></label>
                  <input id="contact-name" type="text" placeholder="Example: John Smith" required></input>
                  <label htmlFor="contact-email">Email<span className="form-star"> *</span></label>
                  <input id="contact-email" type="email" placeholder="example@example.com" required></input>
                  <label htmlFor="contact-message">Message<span className="form-star"> *</span></label>
                  <textarea id="contact-message" placeholder="Type your message..." required></textarea>
                  <button type="submit">Send</button>
                </form>
            </div>
          </div>
          
        </section>
        <footer>
          &copy; 2026 Harmandeep Singh.
        </footer>
        <ChatBot />
      </main>
  );
}


