import { useState } from 'react'
import './App.css'

const skills = [
  'Python',
  'SQL',
  'React',
  'Git',
  'Azure',
  'AWS',
  'AI Tools',
  'Data Engineering'
]

const projects = [
  {
    title: 'AI Portfolio Website',
    description:
      'A modern portfolio built to showcase technical skills, projects, and personal brand in a polished digital format.',
    tags: ['React', 'CSS', 'Responsive Design']
  },
  {
    title: 'Data Pipeline Project',
    description:
      'Designed and implemented a scalable pipeline to collect, transform, and organize data for analytics and reporting.',
    tags: ['Python', 'SQL', 'Azure']
  },
  {
    title: 'Chatbot Assistant',
    description:
      'Developed an AI-powered assistant that improves productivity by answering questions and guiding users through tasks.',
    tags: ['AI Tools', 'Automation', 'User Experience']
  }
]

function getBotResponse(userInput) {
  const text = userInput.toLowerCase()

  if (/(skill|skills|python|sql|react|git|azure|aws|ai tools|data engineering)/.test(text)) {
    return 'Anasraj works with Python, SQL, React, Git, Azure, AWS, AI tools, and data engineering concepts. He enjoys building practical solutions that connect data and technology.'
  }

  if (/(project|projects|portfolio|pipeline|chatbot)/.test(text)) {
    return 'His featured projects include an AI Portfolio Website, a Data Pipeline Project, and a Chatbot Assistant. These projects focus on web development, data workflows, and AI-powered experiences.'
  }

  if (/(contact|email|reach|hire|connect|resume|message)/.test(text)) {
    return 'You can contact Anasraj at anasraj@example.com. He is open to collaborations, learning opportunities, and discussions about data and AI projects.'
  }

  if (/(name|who are you|anasraj|role|data engineer|ai student)/.test(text)) {
    return 'Anasraj Shivasothy is a Data Engineer and AI Student who enjoys working with data systems, cloud tools, and AI technologies.'
  }

  return 'I can help with Anasraj’s skills, projects, or contact details. Try asking about Python, SQL, React, the portfolio, or how to reach him.'
}

function App() {
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hi! Ask me about Anasraj’s skills, projects, or how to contact him.'
    }
  ])

  const handleSendMessage = (event) => {
    event.preventDefault()

    const trimmedInput = input.trim()
    if (!trimmedInput) return

    const userMessage = { sender: 'user', text: trimmedInput }
    const botMessage = {
      sender: 'bot',
      text: getBotResponse(trimmedInput)
    }

    setMessages((prevMessages) => [...prevMessages, userMessage, botMessage])
    setInput('')
  }

  return (
    <div className="portfolio-shell">
      <header className="top-nav">
        <a href="#home" className="nav-brand">
          Anasraj
        </a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <p className="eyebrow">Data Engineer | AI Student</p>
            <h1>
              Hi, I’m <span>Anasraj Shivasothy</span>
            </h1>
            <p className="hero-text">
              I build data-driven solutions and explore AI tools to turn information
              into real-world impact.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                View Projects
              </a>
              <a href="#contact" className="btn btn-secondary">
                Let’s Connect
              </a>
            </div>
            <div className="hero-highlights">
              <div>
                <strong>3+</strong>
                <span>Projects</span>
              </div>
              <div>
                <strong>AI</strong>
                <span>Focused</span>
              </div>
              <div>
                <strong>Cloud</strong>
                <span>Ready</span>
              </div>
            </div>
          </div>

          <div className="hero-card">
            <div className="profile-badge">AS</div>
            <h2>Anasraj Shivasothy</h2>
            <p>Data Engineer | AI Student</p>
            <ul>
              <li>Python & SQL</li>
              <li>Cloud & Data Systems</li>
              <li>AI & Automation</li>
            </ul>
          </div>
        </section>

        <section className="content-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">About Me</p>
            <h2>Passionate about data, AI, and building practical solutions</h2>
          </div>
          <div className="about-grid">
            <p>
              I’m a student with a strong interest in data engineering and artificial
              intelligence. My goal is to design efficient workflows, work with modern
              cloud platforms, and build tools that solve everyday problems.
            </p>
            <p>
              I enjoy learning new technologies, experimenting with AI applications,
              and transforming raw information into meaningful results.
            </p>
          </div>
        </section>

        <section className="content-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">Skills</p>
            <h2>Technical skills I’m growing every day</h2>
          </div>
          <div className="skills-grid">
            {skills.map((skill) => (
              <span key={skill} className="skill-pill">
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="content-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">Projects</p>
            <h2>Featured work and learning highlights</h2>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <div className="project-top">
                  <span className="project-tag">Featured</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section contact-section" id="contact">
          <div className="section-heading">
            <p className="eyebrow">Contact</p>
            <h2>Let’s connect and collaborate</h2>
          </div>
          <div className="contact-card">
            <p>
              I’m always open to learning opportunities, collaborations, and discussions
              about data and AI projects.
            </p>
            <a href="mailto:anasraj@example.com" className="btn btn-primary">
              Email Me
            </a>
          </div>
        </section>
      </main>

      {isChatOpen && (
        <section className="chat-widget">
          <div className="chat-header">
            <div>
              <p className="chat-title">Chat with Anasraj</p>
              <span className="chat-status">Online</span>
            </div>
            <button
              type="button"
              className="chat-close"
              onClick={() => setIsChatOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((message, index) => (
              <div
                key={`${message.sender}-${index}`}
                className={`chat-message ${message.sender}`}
              >
                {message.text}
              </div>
            ))}
          </div>

          <form className="chat-form" onSubmit={handleSendMessage}>
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about skills or projects..."
            />
            <button type="submit">Send</button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="chat-toggle"
        onClick={() => setIsChatOpen((prev) => !prev)}
        aria-label="Toggle chatbot"
      >
        💬
      </button>
    </div>
  )
}

export default App
