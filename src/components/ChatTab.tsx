import { useState, useRef, useEffect } from 'react';
import { Send, Smile, Image as ImageIcon, Heart } from 'lucide-react';

const INITIAL_MESSAGES = [
  { id: 1, text: '今天晚上吃什么呀？', sender: 'girl', time: '17:30' },
  { id: 2, text: '你想吃火锅吗？我刚刚发了工资！', sender: 'boy', time: '17:32' },
  { id: 3, text: '好耶！那我们去吃海底捞吧', sender: 'girl', time: '17:35' },
  { id: 4, text: '没问题，我来记账~', sender: 'boy', time: '17:36' },
];

export default function ChatTab() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = {
      id: Date.now(),
      text: input,
      sender: 'boy', // Assuming current user is 'boy' for demo
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, newMessage]);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full bg-morandi-bg">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 pb-32">
        <div className="text-center text-xs text-morandi-text-light my-4">今天 17:30</div>
        
        {messages.map((msg) => {
          const isMe = msg.sender === 'boy';
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-4`}>
              <div className={`flex max-w-[75%] ${isMe ? 'flex-row-reverse' : 'flex-row'} items-end gap-2`}>
                <img 
                  src={`https://picsum.photos/seed/${msg.sender}/100/100`} 
                  alt={msg.sender} 
                  className="w-8 h-8 rounded-full object-cover border border-morandi-border"
                  referrerPolicy="no-referrer"
                />
                <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  <div 
                    className={`px-4 py-2.5 rounded-2xl text-sm shadow-sm
                      ${isMe 
                        ? 'bg-morandi-primary text-white rounded-br-sm' 
                        : 'bg-morandi-surface text-morandi-text-dark rounded-bl-sm'
                      }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-morandi-text-light mt-1 mx-1">{msg.time}</span>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="absolute bottom-20 left-0 right-0 p-4 bg-morandi-bg/80 backdrop-blur-md border-t border-morandi-border/50">
        <div className="flex items-center gap-2 bg-morandi-surface rounded-full p-2 shadow-sm">
          <button className="p-2 text-morandi-text-light hover:text-morandi-primary transition-colors">
            <Smile size={20} />
          </button>
          <button className="p-2 text-morandi-text-light hover:text-morandi-primary transition-colors">
            <ImageIcon size={20} />
          </button>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="说点悄悄话..." 
            className="flex-1 bg-transparent border-none focus:outline-none text-sm px-2"
          />
          <button 
            onClick={handleSend}
            className={`p-2 rounded-full transition-colors ${
              input.trim() ? 'bg-morandi-primary text-white' : 'bg-morandi-bg text-morandi-text-light'
            }`}
          >
            {input.trim() ? <Send size={18} /> : <Heart size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
