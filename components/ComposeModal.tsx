
import React, { useState } from 'react';
import { Email } from '../types';
import { ICONS } from '../constants';

interface ComposeModalProps {
  onClose: () => void;
  onSend: (email: Partial<Email>) => Promise<void>;
}

const ComposeModal: React.FC<ComposeModalProps> = ({ onClose, onSend }) => {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    await onSend({ recipient: to, subject, body });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[600px] max-h-[90vh] animate-in slide-in-from-bottom-8 duration-300">
        {/* Header */}
        <div className="px-6 py-4 bg-blue-600 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <ICONS.Compose />
            <h3 className="font-bold">New Message</h3>
          </div>
          <button onClick={onClose} disabled={isSending} className="p-1 hover:bg-white/10 rounded-full transition-colors disabled:opacity-50">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSend} className="flex flex-col flex-1 overflow-hidden">
          <div className={`flex flex-col flex-1 ${isSending ? 'opacity-50 pointer-events-none' : ''}`}>
            {/* Recipient Field */}
            <div className="px-6 flex items-center border-b border-gray-100 group">
              <label className="text-sm font-semibold text-gray-400 w-16 shrink-0">To</label>
              <input 
                type="email" 
                required
                className="flex-1 py-4 text-sm outline-none bg-transparent text-gray-800 placeholder:text-gray-300"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="recipient@crypto.com"
              />
            </div>

            {/* Subject Field */}
            <div className="px-6 flex items-center border-b border-gray-100 group">
              <label className="text-sm font-semibold text-gray-400 w-16 shrink-0">Subject</label>
              <input 
                type="text" 
                className="flex-1 py-4 text-sm outline-none bg-transparent text-gray-800 placeholder:text-gray-300 font-medium"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="What's this about?"
              />
            </div>

            {/* Message Body - This is the primary "text box" */}
            <div className="px-6 py-4 flex-1 flex flex-col overflow-hidden bg-gray-50/30">
              <textarea 
                className="w-full flex-1 text-sm outline-none resize-none bg-transparent leading-relaxed text-gray-700 placeholder:text-gray-300"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write your message here..."
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 bg-white border-t border-gray-100 flex items-center justify-between shrink-0 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <div className="flex items-center gap-4">
              <button 
                type="submit" 
                disabled={isSending}
                className="flex items-center gap-2 px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-bold shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed min-w-[120px] justify-center"
              >
                {isSending ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Sending...</span>
                  </>
                ) : (
                  <span>Send</span>
                )}
              </button>
            </div>
            
            {!isSending && (
              <button 
                type="button" 
                onClick={onClose}
                className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                title="Discard draft"
              >
                <ICONS.Trash />
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ComposeModal;
