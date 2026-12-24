import React, { useEffect, useState } from 'react';
import { ArrowUp, Bot, Send, X } from 'lucide-react';

const replies = [
  {
    match: /real-time|live tracking|vehicle tracking/i,
    text: 'Vahanex real-time tracking gives you live location, speed, stops and vehicle status in one connected map.'
  },
  {
    match: /fleet|fleet management|multi-vehicle/i,
    text: 'Vahanex fleet management brings vehicles, drivers, routes, alerts and reports into one operational view.'
  },
  {
    match: /delivery|last mile|dispatch/i,
    text: 'Vahanex delivery management improves last-mile visibility with dispatch control, live updates and route planning.'
  },
  {
    match: /price|cost|quote|pricing/i,
    text: 'You can request a Vahanex demo from the Contact page. Tell me which operation you want to manage.'
  },
  {
    match: /track|gps|location/i,
    text: 'Vahanex can help you monitor compatible vehicles, review activity and stay informed with supported alerts.'
  },
  {
    match: /install|installation/i,
    text: 'Installation depends on the tracker model. Professional fitting may be required for wired devices.'
  },
  {
    match: /login|admin|account/i,
    text: 'Use the Admin Login link in the header to access the demo administration workspace.'
  },
  {
    match: /whatsapp|contact|human/i,
    text: 'Use the contact page to request a Vahanex demo or connect with our team.'
  }
];

function getReply(message) {
  const match = replies.find(item => item.match.test(message));
  return match ? match.text : 'I can help with Vahanex solutions, GPS tracking, installation, pricing, account access and support. What would you like to know?';
}

export function SupportWidgets() {
  const [chatStage, setChatStage] = useState('closed');
  const [showTop, setShowTop] = useState(false);
  const [message, setMessage] = useState('');
  const [visitor, setVisitor] = useState({ name: '', email: '', mobile: '' });
  const [consent, setConsent] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I am the Vahanex AI assistant. Ask me about tracking, fleets or solutions.' }
  ]);

  useEffect(() => {
    function updateTopButton() {
      setShowTop(window.scrollY > 300);
    }
    updateTopButton();
    window.addEventListener('scroll', updateTopButton);
    const savedVisitor = localStorage.getItem('nexa-ai-visitor');
    let introTimer;
    if (savedVisitor) {
      setVisitor(JSON.parse(savedVisitor));
    } else {
      introTimer = window.setTimeout(() => setChatStage('intro'), 800);
    }
    function openIntro() {
      setChatStage('intro');
    }
    window.addEventListener('nexa-open-ai', openIntro);
    return () => {
      window.removeEventListener('scroll', updateTopButton);
      window.removeEventListener('nexa-open-ai', openIntro);
      window.clearTimeout(introTimer);
    };
  }, []);

  function send(event) {
    event.preventDefault();
    const text = message.trim();
    if (!text) return;
    setMessages(current => [...current, { from: 'user', text }, { from: 'bot', text: getReply(text) }]);
    setMessage('');
  }

  function startChat(event) {
    event.preventDefault();
    if (!visitor.name.trim() || !visitor.email.trim() || !visitor.mobile.trim() || !consent) return;
    localStorage.setItem('nexa-ai-visitor', JSON.stringify(visitor));
    setMessages([
      { from: 'bot', text: `Hi ${visitor.name.trim()}! I am the Vahanex AI assistant. How can I help you today?` }
    ]);
    setChatStage('chat');
  }

  return (
    <>
      {showTop && <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp /></button>}
      <div className="support-widgets">
      {chatStage === 'intro' && (
        <section className="ai-intro" aria-label="Start Vahanex AI chat">
          <header><span><Bot /> Vahanex AI</span><button onClick={() => setChatStage('closed')} aria-label="Close AI assistant"><X /></button></header>
          <form onSubmit={startChat}>
            <h2>Welcome to Vahanex AI</h2>
            <p>Enter your details and allow Vahanex AI to use them for this chat. No login required.</p>
            <label>Name<input required name="name" value={visitor.name} onChange={event => setVisitor({ ...visitor, name: event.target.value })} placeholder="Your name*" /></label>
            <label>Email<input required type="email" name="email" value={visitor.email} onChange={event => setVisitor({ ...visitor, email: event.target.value })} placeholder="Email id*" /></label>
            <label>Mobile number<input required type="tel" inputMode="tel" pattern="[0-9]{10}" maxLength="10" name="mobile" value={visitor.mobile} onChange={event => setVisitor({ ...visitor, mobile: event.target.value.replace(/\D/g, '') })} placeholder="Mobile number*" /></label>
            <label className="ai-consent"><input required type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} /> I allow Vahanex AI to use these details for this chat.</label>
            <button className="btn primary">Start chat <Send /></button>
          </form>
        </section>
      )}
      {chatStage === 'chat' && (
        <section className="ai-chat" aria-label="Vahanex AI chatbot">
          <header><span><Bot /> Vahanex AI</span><button onClick={() => setChatStage('closed')} aria-label="Close chatbot"><X /></button></header>
          <div className="chat-messages">
            {messages.map((item, index) => <p key={index} className={item.from}>{item.text}</p>)}
          </div>
          <form onSubmit={send}><input value={message} onChange={event => setMessage(event.target.value)} placeholder="Ask Vahanex AI..." aria-label="Chat message" /><button aria-label="Send message"><Send /></button></form>
          <small>Local demo assistant · no login required</small>
        </section>
      )}
        <button className="chat-launch" onClick={() => setChatStage(chatStage === 'closed' ? 'intro' : 'closed')} aria-label={chatStage === 'closed' ? 'Open AI chatbot' : 'Close AI chatbot'}>{chatStage === 'closed' ? <Bot /> : <X />}</button>
      </div>
    </>
  );
}
