
import React, { useState, useEffect } from 'react';
import { Email } from '../types';
import { ICONS } from '../constants';
import { geminiService } from '../services/geminiService';

interface EmailDetailProps {
  email: Email;
  onClose: () => void;
  onDelete: () => void;
  onToggleStar: () => void;
}

const EmailDetail: React.FC<EmailDetailProps> = ({ email, onClose, onDelete, onToggleStar }) => {
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [replyDraft, setReplyDraft] = useState<string | null>(null);
  const [isDrafting, setIsDrafting] = useState(false);

  useEffect(() => {
    setSummary(null);
    setReplyDraft(null);
  }, [email.id]);

  const handleSummarize = async () => {
    setIsSummarizing(true);
    try {
      const res = await geminiService.summarizeEmail(email);
      setSummary(res);
    } catch (e) {
      setSummary("Failed to summarize.");
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleDraftReply = async (tone: string) => {
    setIsDrafting(true);
    try {
      const res = await geminiService.draftReply(email, tone);
      setReplyDraft(res);
    } catch (e) {
      setReplyDraft("Failed to generate draft.");
    } finally {
      setIsDrafting(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white">
      {/* Detail Toolbar */}
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0 bg-white">
        <div className="flex items-center gap-2">
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500 lg:hidden">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button onClick={onDelete} className="p-2 hover:bg-red-50 hover:text-red-500 rounded-full text-gray-500 transition-colors" title="Delete">
            <ICONS.Trash />
          </button>
          <button onClick={onToggleStar} className={`p-2 hover:bg-yellow-50 rounded-full transition-colors ${email.starred ? 'text-yellow-400' : 'text-gray-500'}`} title="Star">
            <ICONS.Starred />
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={handleSummarize}
            disabled={isSummarizing}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg text-xs font-semibold transition-all border border-indigo-100 disabled:opacity-50"
          >
            <ICONS.Magic />
            {isSummarizing ? "Summarizing..." : "Summarize"}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8 max-w-4xl mx-auto w-full">
        {summary && (
          <div className="mb-8 p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg text-white">
            <div className="flex items-center gap-2 mb-2">
              <ICONS.Magic />
              <span className="text-xs font-bold uppercase tracking-widest">AI Summary</span>
            </div>
            <p className="text-sm font-medium leading-relaxed italic">"{summary}"</p>
          </div>
        )}

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-bold shadow-sm ${email.avatarColor}`}>
              {email.sender.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 leading-tight">{email.sender.split('@')[0]}</h2>
              <p className="text-sm text-gray-500">{email.sender}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400">{new Date(email.timestamp).toLocaleString()}</p>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-6 leading-snug">{email.subject}</h1>

        <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed text-base border-l-2 border-gray-100 pl-6 py-2">
          {email.body}
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100">
          <h4 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
            <ICONS.Magic /> Smart Reply
          </h4>
          <div className="flex flex-wrap gap-2 mb-6">
            <button onClick={() => handleDraftReply('enthusiastic')} className="px-4 py-2 border border-gray-200 rounded-full text-xs font-medium hover:bg-gray-50 transition-colors">Enthusiastic</button>
            <button onClick={() => handleDraftReply('formal')} className="px-4 py-2 border border-gray-200 rounded-full text-xs font-medium hover:bg-gray-50 transition-colors">Formal</button>
            <button onClick={() => handleDraftReply('brief')} className="px-4 py-2 border border-gray-200 rounded-full text-xs font-medium hover:bg-gray-50 transition-colors">Keep it brief</button>
          </div>

          {isDrafting && (
            <div className="animate-pulse bg-gray-50 h-32 rounded-xl border border-dashed border-gray-200 flex items-center justify-center">
              <span className="text-gray-400 text-sm">Gemini is thinking...</span>
            </div>
          )}

          {replyDraft && (
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 relative group animate-in fade-in slide-in-from-bottom-2">
              <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{replyDraft}</p>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(replyDraft);
                  alert('Copied to clipboard!');
                }}
                className="absolute top-4 right-4 p-2 bg-white rounded-lg shadow-sm border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity"
                title="Copy to clipboard"
              >
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmailDetail;
