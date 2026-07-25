import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PERSONAL, ROUTES } from '../../utils/constants';
import { getChatBotResponse } from '../../services/portfolioService';
import './Hero.css';

// ─── ChatBot ──────────────────────────────────────────────────────────────────
function ChatBot() {
  const [messages,    setMessages]    = useState([]);
  const [userMessage, setUserMessage] = useState('');

  function sendMessage() {
    if (!userMessage.trim()) return;
    const botResponse = getChatBotResponse(userMessage);
    setMessages(prev => [
      ...prev,
      { text: userMessage, sender: 'user' },
      { text: botResponse, sender: 'bot'  },
    ]);
    setUserMessage('');
  }

  return (
    <div className="chat-container">
      <div className="chat-box">
        {messages.map((msg, i) => (
          <div key={i}>
            <div className={msg.sender === 'user' ? 'user-message' : 'bot-message'}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>
      <div className="input-container">
        <input
          value={userMessage}
          onChange={e => setUserMessage(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="Type your message..."
        />
        <button className="btn btn-primary" onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
export function Hero() {
  const [isChatbot, setIsChatbot] = useState(false);
  const navigate = useNavigate();

  return (
    <section className="profile-section">

      {/* ── Top row: profile image + overlaid text + description ── */}
      <div className="row">
        <div className="col-md-8">
          <div className="profile-section">

            {/* Image FIRST so float gives height to container on desktop */}
            <span className="profile-img">
              <img src="assets/images/kp-profile-new.jpg" alt="Arvind Yadav" />
            </span>

            {/* Headline */}
            <div className="profile-headline">
              <h2>Hi,<br />I'm <span className="profile-name">Arvind </span></h2>
              <h3> Software Developer | <br />MERN & Java Full-Stack Developer</h3>
              <button className="btn btn-primary" onClick={() => navigate(ROUTES.CONTACT)}>
                Hire Me{' '}
                <span className="right-arrow">
                  <img src="assets/images/right-arrow.png" alt="" />
                </span>
              </button>
            </div>

            {/* Social icons */}
            <ul className="connect-on-social-media">
              <li><a href={PERSONAL.linkedin}  target="_blank" rel="noreferrer"><img src="assets/images/linked-in.png"  alt="LinkedIn"  /></a></li>
              <li><a href={PERSONAL.github}    target="_blank" rel="noreferrer"><img src="assets/images/git.png"        alt="GitHub"    /></a></li>
              <li><a href={PERSONAL.facebook}  target="_blank" rel="noreferrer"><img src="assets/images/facebook.png"   alt="Facebook"  /></a></li>
              <li><a href={PERSONAL.twitter}   target="_blank" rel="noreferrer"><img className="big-icon" src="assets/images/twitter.png"   alt="Twitter"   /></a></li>
              <li><a href={PERSONAL.instagram} target="_blank" rel="noreferrer"><img className="big-icon" src="assets/images/instagram.png" alt="Instagram" /></a></li>
            </ul>

          </div>
        </div>

        {/* Right col */}
        <div className="col-md-4">
          <div className="profile-description">
            <h4>Specialist in</h4>
            <div className="mt-4">
              <h3>Based in Bhopal, India, I'm a Computer Science Engineering student passionate about Java, problem-solving, and Full-Stack Development.</h3>
            </div>
            <div className="mt-4">
              <p>I enjoy building efficient, scalable applications, solving real-world problems, and continuously learning modern technologies to create impactful software solutions.</p>
            </div>
            <div>
              <a className="download-btn" href={PERSONAL.resume} download="Arvind-Yadav">
                Download Resume
                <img src="assets/images/download.png" alt="" />
              </a>
            </div>
            <div className={isChatbot ? 'showChatbot' : 'hideChatbot'}>
              <span className="chat-btn" onClick={() => setIsChatbot(o => !o)}>
                Let's Chat <img src="assets/images/message.png" alt="Chat" />
              </span>
              {isChatbot && <ChatBot />}
            </div>
          </div>
        </div>
      </div>

      {/* ── Work section ── */}
      <div className="row">
        <div className="col-md-6">
          <div className="work-hard">
            <span className="palning-icon">
              <img src="assets/images/planning.png" alt="" />
            </span>
          </div>
          <h2 className="exp-title">Every piece of work is unique. Here are some examples.</h2>
        </div>
      </div>

      {/* ── Project preview boxes ── */}
      <div className="project-short-desc">
        <div className="row">
          {[
            { img: 'assets/images/portfolio/redpulse.png',    title: 'RedPulse'               },
            { img: 'assets/images/portfolio/inss.png',        title: 'INSS'                   },
            { img: 'assets/images/portfolio/roomlisting.jpg', title: 'Room & Hotel Listing'   },
          ].map(p => (
            <div key={p.title} className="col-md-4">
              <div className="project-box">
                <img src={p.img} alt={p.title} />
                {/* <div className="projectb-description">
                  <h3>{p.title}</h3>
                </div> */}
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
