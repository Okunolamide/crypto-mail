
import React from 'react';
import { Email } from '../types';

interface EmailListProps {
  emails: Email[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onToggleStar: (id: string) => void;
}

const EmailList: React.FC<EmailListProps> = ({ emails, selectedId, onSelect, onToggleStar }) => {
  if (emails.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <p className="text-gray-400 text-sm">No emails found in this folder.</p>
      </div>
    );
  }

  const formatDate = (isoStr: string) => {
    const date = new Date(isoStr);
    const now = new Date();
    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  return (
    <div className="flex flex-col divide-y divide-gray-100">
      {emails.map(email => (
        <div 
          key={email.id}
          onClick={() => onSelect(email.id)}
          className={`px-4 py-4 cursor-pointer transition-all border-l-4 ${
            selectedId === email.id ? 'bg-white border-blue-500 shadow-sm' : 'hover:bg-gray-100 border-transparent'
          } ${!email.read ? 'font-semibold' : ''}`}
        >
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2 shrink min-w-0">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0 ${email.avatarColor}`}>
                {email.sender.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm truncate text-gray-900">{email.sender.split('@')[0]}</span>
            </div>
            <span className="text-[10px] text-gray-500 shrink-0 font-normal">
              {formatDate(email.timestamp)}
            </span>
          </div>
          
          <h4 className="text-sm text-gray-800 truncate mb-1 pr-6">{email.subject}</h4>
          
          <div className="flex items-start justify-between">
            <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
              {email.body}
            </p>
            <button 
              onClick={(e) => { e.stopPropagation(); onToggleStar(email.id); }}
              className={`p-1 rounded-full transition-colors ml-2 ${email.starred ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-200'}`}
            >
              <svg className="w-4 h-4" fill={email.starred ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EmailList;
