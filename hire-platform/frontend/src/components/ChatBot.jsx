import React, { useState } from 'react';
import MessageBox from './MessageBox';

const predefinedResponses = {
  help: "You can upload resumes, submit job descriptions, and view rankings in the dashboard.",
  apply: "Candidates must upload resumes and fill eligibility fields to apply.",
  theme: "Go to Settings to change theme to dark or light.",
  contact: "Only recruiters can send emails, handled by the platform.",
  default: "Sorry, I can only help with questions about using this platform.\nFor other issues, please contact: govarthanan1424@gmail.com"
};

function ChatBot() {
  const [messages, setMessages] = useState([
    { sender: 'bot', message: 'Hi! How can I assist you with the hiring platform?' }
  ]);
  const [input, setInput] = useState('');

  const getBotResponse = (text) => {
    const lower = text.toLowerCase();
    if (lower.includes("upload") || lower.includes("resume")) return predefinedResponses.help;
    if (lower.includes("apply")) return predefinedResponses.apply;
    if (lower.includes("theme") || lower.includes("dark")) return predefinedResponses.theme;
    if (lower.includes("email") || lower.includes("contact")) return predefinedResponses.contact;
    return predefinedResponses.default;
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { sender: 'user', message: input };
    const botMsg = { sender: 'bot', message: getBotResponse(input) };

    setMessages([...messages, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white border rounded-lg w-80 shadow-lg flex flex-col z-50">
      <div className="bg-blue-700 text-white p-3 rounded-t">Support ChatBot</div>
      <div className="flex-1 overflow-y-auto max-h-60 p-2 flex flex-col">
        {messages.map((msg, idx) => <MessageBox key={idx} {...msg} />)}
      </div>
      <form onSubmit={sendMessage} className="flex border-t">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          className="flex-1 p-2 border-none outline-none"
        />
        <button type="submit" className="bg-blue-600 text-white px-4">Send</button>
      </form>
    </div>
  );
}

export default ChatBot;

