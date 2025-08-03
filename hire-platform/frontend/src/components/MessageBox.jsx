import React from 'react';

function MessageBox({ sender, message }) {
  const isBot = sender === 'bot';
  return (
    <div className={`my-2 p-3 rounded-md ${isBot ? 'bg-gray-200 self-start' : 'bg-blue-500 text-white self-end'}`}>
      <strong>{isBot ? 'Support Bot' : 'You'}:</strong> {message}
    </div>
  );
}

export default MessageBox;
