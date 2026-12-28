import { useState, useEffect, useRef } from 'react';
import './App.css';

function getReply(message) {
  const text = message.toLowerCase();
  if (/\b(hello|hi|hey)\b/.test(text)) return 'Hello! How can I help you today? 😊';
  if (text.includes('how are you')) return 'I am doing great! Thanks for asking 😊';
  if (text.includes('your name') || text.includes('who are you')) return 'My name is Chatbot 🤖';
  if (text.includes('help')) return 'I can respond to greetings and simple questions. Try asking my name!';
  if (text.includes('thank')) return 'You are welcome! 😊';
  if (text.includes('bye')) return 'Goodbye! Have a lovely day! 👋';
  return 'Sorry, I do not understand that yet. Try saying hello or asking my name.';
}

export default function App() {
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([{ sender: 'bot', text: 'Hello! Welcome to Chatbot 🤖 How can I help you?' }]);
  const bottomRef = useRef(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [chat]);
  function sendMessage(event) {
    event.preventDefault();
    const text = message.trim();
    if (!text) return;
    setChat(previous => [...previous, { sender: 'user', text }, { sender: 'bot', text: getReply(text) }]);
    setMessage('');
  }
  return <main className="app"><section className="chat-container" aria-label="Chatbot conversation">
    <header><div className="avatar">🤖</div><div><h1>Chatbot</h1><p>Online • Rule-based assistant</p></div></header>
    <div className="chat-box" role="log" aria-live="polite" aria-label="Messages">
      {chat.map((item, index) => <div key={index} className={`message ${item.sender}`}>{item.text}</div>)}
      <div ref={bottomRef}/>
    </div>
    <form className="input-box" onSubmit={sendMessage}>
      <input aria-label="Your message" placeholder="Type your message..." value={message} onChange={e => setMessage(e.target.value)} />
      <button type="submit" disabled={!message.trim()}>Send ➤</button>
    </form>
    <small>Try: Hello • What is your name? • Help</small>
  </section></main>;
}
