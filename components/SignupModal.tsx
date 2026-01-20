
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { ICONS } from '../constants';

interface SignupModalProps {
  onSignup: (profile: UserProfile) => void;
}

const SignupModal: React.FC<SignupModalProps> = ({ onSignup }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      onSignup({ name, email });
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-gray-50/80 backdrop-blur-sm">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-12 text-center">
          <div className="w-20 h-20 bg-blue-600 rounded-[1.5rem] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-blue-200 rotate-3 transition-transform hover:rotate-0 cursor-default">
            <div className="text-white scale-125">
               <ICONS.Magic />
            </div>
          </div>
          <h2 className="text-4xl font-black text-gray-900 mb-3 tracking-tight">Crypto Mail</h2>
          <p className="text-gray-500 mb-10 leading-relaxed font-medium">The high-performance AI inbox for the crypto era. Sign up to get started.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6 text-left">
            <div className="group">
              <label className="block text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 ml-1 transition-colors group-focus-within:text-blue-500">Your Full Name</label>
              <input 
                type="text" 
                required
                className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all outline-none text-gray-800 placeholder:text-gray-300 shadow-inner"
                placeholder="e.g. Alex Reed"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="group">
              <label className="block text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 ml-1 transition-colors group-focus-within:text-blue-500">Work Email</label>
              <input 
                type="email" 
                required
                className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all outline-none text-gray-800 placeholder:text-gray-300 shadow-inner"
                placeholder="alex@crypto.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            
            <button 
              type="submit"
              className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-lg shadow-[0_10px_20px_-5px_rgba(37,99,235,0.4)] hover:shadow-[0_15px_25px_-5px_rgba(37,99,235,0.5)] transition-all active:scale-[0.98] mt-4"
            >
              Enter My Inbox
            </button>
          </form>
          
          <div className="mt-10 pt-8 border-t border-gray-50">
             <p className="text-xs text-gray-400 font-medium">
              Powered by <span className="text-blue-500 font-bold">Gemini 3 Flash</span> Intelligence
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupModal;
