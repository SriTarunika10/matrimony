import React, { useState } from 'react';
import { 
  Send, 
  Phone, 
  Video, 
  Sparkles, 
  CheckCheck, 
  Smile, 
  Paperclip, 
  MoreVertical,
  ShieldAlert,
  User,
  Clock
} from 'lucide-react';
import { MOCK_CHATS } from '../data/mockProfiles';

export default function MessagesView({ currentUser, initialChatPartner }) {
  const [chats, setChats] = useState(MOCK_CHATS);
  const [activeChatId, setActiveChatId] = useState(initialChatPartner ? 'chat-1' : MOCK_CHATS[0].id);
  const [inputText, setInputText] = useState('');

  const activeChat = chats.find(c => c.id === activeChatId) || chats[0];

  const handleSendMessage = (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const newMessage = {
      id: `m-${Date.now()}`,
      sender: 'me',
      text: text.trim(),
      time: 'Just now'
    };

    setChats(chats.map(chat => {
      if (chat.id === activeChat.id) {
        return {
          ...chat,
          messages: [...chat.messages, newMessage]
        };
      }
      return chat;
    }));

    setInputText('');
  };

  const quickPrompts = [
    "Namaste! Our parents would love to speak on phone.",
    "Would you be open for a short video call this Sunday?",
    "Could we exchange WhatsApp numbers for family coordination?",
    "I really liked your perspective on balancing career and tradition."
  ];

  return (
    <div className="bg-white rounded-2xl border border-line shadow-sm overflow-hidden h-[750px] flex flex-col md:flex-row">
      
      {/* Left Chat Contacts List */}
      <div className="w-full md:w-80 border-r border-line flex flex-col h-full bg-surface-glow">
        <div className="p-4 border-b border-line bg-white">
          <h3 className="font-serif font-bold text-content-primary text-base">Conversations & Interests</h3>
          <p className="text-sm text-content-muted">Connected matrimonial matches</p>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-line/40">
          {chats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => setActiveChatId(chat.id)}
              className={`p-3.5 flex items-center gap-3 cursor-pointer transition ${
                activeChat.id === chat.id 
                  ? 'bg-sandal-100/80 border-l-4 border-sandal-700' 
                  : 'hover:bg-sandal-50'
              }`}
            >
              <div className="relative flex-shrink-0">
                <img
                  src={chat.avatar}
                  alt={chat.partnerName}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-sandal-200"
                />
                {chat.online && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-content-primary text-sm truncate">{chat.partnerName}</h4>
                  <span className="text-[10px] text-content-muted">Today</span>
                </div>
                <p className="text-xs text-content-muted truncate">{chat.role}</p>
                <p className="text-sm text-content-secondary truncate mt-0.5">
                  {chat.messages[chat.messages.length - 1]?.text}
                </p>
              </div>
              {chat.unread > 0 && (
                <span className="w-5 h-5 rounded-full bg-sandal-700 text-white text-[10px] flex items-center justify-center font-bold flex-shrink-0">
                  {chat.unread}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Safety tip */}
        <div className="p-3 bg-sandal-100/60 border-t border-line text-sm text-content-primary flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-sandal-600 flex-shrink-0" />
          <span>Keep conversations respectful. Never send monetary transfers.</span>
        </div>
      </div>

      {/* Right Chat Conversation Area */}
      <div className="flex-1 flex flex-col h-full bg-white">
        
        {/* Chat Header */}
        <div className="p-4 border-b border-line flex items-center justify-between bg-white/90 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <img
              src={activeChat.avatar}
              alt={activeChat.partnerName}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-sandal-200"
            />
            <div>
              <h4 className="font-bold text-content-primary text-sm">{activeChat.partnerName}</h4>
              <span className="text-[11px] text-emerald-600 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                {activeChat.online ? 'Online now' : 'Active 2h ago'} • {activeChat.role}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => alert(`Starting encrypted audio call with ${activeChat.partnerName}...`)}
              className="p-2.5 rounded-xl border border-line text-content-secondary hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition"
              title="Voice Call"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              onClick={() => alert(`Requesting 1-on-1 Matrimonial Video Meeting with ${activeChat.partnerName}...`)}
              className="p-2.5 rounded-xl border border-line text-content-secondary hover:bg-sandal-100 hover:text-sandal-700 hover:border-sandal-300 transition"
              title="Video Call"
            >
              <Video className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-surface-main/30">
          <div className="text-center my-2">
            <span className="text-[10px] uppercase font-bold text-content-muted bg-white px-3 py-1 rounded-full border border-line">
              End-to-End Encrypted Matrimony Chat
            </span>
          </div>

          {activeChat.messages.map((msg) => {
            const isMe = msg.sender === 'me';
            return (
              <div
                key={msg.id}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-md px-4 py-3 rounded-2xl text-sm shadow-2xs leading-relaxed ${
                    isMe
                      ? 'bg-sandal-700 text-white rounded-br-none'
                      : 'bg-white text-content-primary border border-line/60 rounded-bl-none'
                  }`}
                >
                  <p>{msg.text}</p>
                  <div
                    className={`text-[10px] mt-1 flex items-center justify-end gap-1 ${
                      isMe ? 'text-sandal-100' : 'text-content-muted'
                    }`}
                  >
                    <span>{msg.time}</span>
                    {isMe && <CheckCheck className="w-3.5 h-3.5 text-white" />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Matrimonial Prompts / Icebreakers */}
        <div className="px-4 py-2 bg-sandal-100/40 border-t border-line flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-bold text-content-muted flex items-center gap-1 flex-shrink-0">
            <Sparkles className="w-3 h-3 text-amber-500" /> Quick Starters:
          </span>
          {quickPrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(p)}
              className="text-sm whitespace-nowrap bg-white hover:bg-sandal-100 text-content-secondary hover:text-sandal-700 px-2.5 py-1 rounded-full border border-line hover:border-sandal-300 transition"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <div className="p-3 bg-white border-t border-line flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type your message or family greeting..."
            className="flex-1 text-sm px-4 py-3 rounded-xl border border-line focus:outline-none focus:ring-2 focus:ring-sandal-600/30 focus:border-sandal-600 bg-sandal-50/50 transition"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim()}
            className="p-3 bg-sandal-700 hover:bg-sandal-800 disabled:opacity-50 text-white rounded-xl transition shadow-md flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
