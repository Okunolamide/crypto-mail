
import React, { useState, useEffect, useCallback } from 'react';
import { Email, FolderType, UserProfile } from './types';
import { ICONS } from './constants';
import { geminiService } from './services/geminiService';
import Sidebar from './components/Sidebar';
import EmailList from './components/EmailList';
import EmailDetail from './components/EmailDetail';
import ComposeModal from './components/ComposeModal';
import SignupModal from './components/SignupModal';

const App: React.FC = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [emails, setEmails] = useState<Email[]>([]);
  const [activeFolder, setActiveFolder] = useState<FolderType>('inbox');
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(null);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  // Load profile from local storage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('gemini_mail_profile');
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    }
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const filteredEmails = emails
    .filter(e => e.folder === activeFolder || (activeFolder === 'starred' && e.starred))
    .filter(e => 
      e.subject.toLowerCase().includes(searchQuery.toLowerCase()) || 
      e.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.body.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const selectedEmail = emails.find(e => e.id === selectedEmailId) || null;

  const refreshInbox = useCallback(async () => {
    if (!userProfile) return;
    setIsRefreshing(true);
    try {
      const newEmails = await geminiService.generateIncomingEmails();
      setEmails(prev => {
        const uniqueNew = newEmails.filter(ne => !prev.some(pe => pe.subject === ne.subject && pe.sender === ne.sender));
        return [...uniqueNew, ...prev];
      });
    } catch (error) {
      console.error("Failed to fetch emails", error);
    } finally {
      setIsRefreshing(false);
    }
  }, [userProfile]);

  useEffect(() => {
    if (userProfile) {
      refreshInbox();
    }
  }, [userProfile, refreshInbox]);

  const toggleStar = (id: string) => {
    setEmails(prev => prev.map(e => e.id === id ? { ...e, starred: !e.starred } : e));
  };

  const markAsRead = (id: string) => {
    setEmails(prev => prev.map(e => e.id === id ? { ...e, read: true } : e));
  };

  const deleteEmail = (id: string) => {
    setEmails(prev => prev.map(e => e.id === id ? { ...e, folder: 'trash' as FolderType } : e));
    if (selectedEmailId === id) setSelectedEmailId(null);
    showToast("Email moved to trash");
  };

  const handleSignup = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem('gemini_mail_profile', JSON.stringify(profile));
    showToast(`Welcome, ${profile.name}!`);
  };

  const sendEmail = async (email: Partial<Email>) => {
    if (!userProfile) return;
    
    // Simulate real-time sending delay
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const newEmail: Email = {
          id: Math.random().toString(36).substr(2, 9),
          sender: userProfile.email,
          recipient: email.recipient || "unknown@domain.com",
          subject: email.subject || "(No Subject)",
          body: email.body || "",
          timestamp: new Date().toISOString(),
          read: true,
          starred: false,
          folder: 'sent',
          avatarColor: 'bg-gray-500'
        };
        setEmails(prev => [newEmail, ...prev]);
        setIsComposeOpen(false);
        showToast("Message sent successfully!");
        resolve();
      }, 1500);
    });
  };

  if (!userProfile) {
    return <SignupModal onSignup={handleSignup} />;
  }

  return (
    <div className="flex h-screen w-full bg-white text-gray-900 overflow-hidden">
      <Sidebar 
        user={userProfile}
        activeFolder={activeFolder} 
        onFolderChange={(f) => { setActiveFolder(f); setSelectedEmailId(null); }}
        onCompose={() => setIsComposeOpen(true)}
      />

      <div className="flex flex-col flex-1 min-w-0">
        <header className="h-16 border-b border-gray-200 flex items-center justify-between px-6 bg-white shrink-0">
          <div className="flex items-center gap-4 flex-1 max-w-2xl">
            <div className="relative w-full group">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none group-focus-within:text-blue-500 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </span>
              <input 
                type="text" 
                placeholder="Search emails..." 
                className="w-full pl-10 pr-4 py-2.5 bg-gray-100 border border-transparent rounded-xl focus:bg-white focus:border-blue-100 focus:ring-4 focus:ring-blue-500/5 transition-all outline-none text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4 ml-4">
            <button 
              onClick={refreshInbox}
              className={`p-2.5 text-gray-500 hover:bg-gray-100 rounded-full transition-all active:scale-95 ${isRefreshing ? 'animate-spin text-blue-500' : ''}`}
              title="Refresh inbox"
            >
              <ICONS.Refresh />
            </button>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700 hidden md:block">{userProfile.name}</span>
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold ring-4 ring-blue-50">
                {userProfile.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          <div className={`${selectedEmailId ? 'hidden lg:block w-96' : 'w-full'} border-r border-gray-200 overflow-y-auto shrink-0 bg-gray-50/50 transition-all`}>
            <EmailList 
              emails={filteredEmails} 
              selectedId={selectedEmailId} 
              onSelect={(id) => { setSelectedEmailId(id); markAsRead(id); }} 
              onToggleStar={toggleStar}
            />
          </div>

          <div className={`flex-1 overflow-y-auto bg-white ${!selectedEmailId ? 'hidden lg:flex items-center justify-center bg-gray-50/20' : 'flex flex-col'}`}>
            {selectedEmail ? (
              <EmailDetail 
                email={selectedEmail} 
                onClose={() => setSelectedEmailId(null)}
                onDelete={() => deleteEmail(selectedEmail.id)}
                onToggleStar={() => toggleStar(selectedEmail.id)}
              />
            ) : (
              <div className="text-center animate-in fade-in zoom-in-95 duration-500">
                <div className="w-24 h-24 bg-white shadow-xl shadow-gray-200/50 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-500">
                  <ICONS.Inbox />
                </div>
                <h3 className="text-lg font-bold text-gray-800">Select an email to read</h3>
                <p className="text-sm text-gray-500 mt-1 max-w-xs mx-auto">Click any email on the left to view its contents and get AI suggestions.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 bg-gray-900 text-white rounded-full shadow-2xl text-sm font-medium z-[100] animate-in slide-in-from-bottom-4 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          {toast}
        </div>
      )}

      {isComposeOpen && (
        <ComposeModal 
          onClose={() => setIsComposeOpen(false)} 
          onSend={sendEmail} 
        />
      )}
    </div>
  );
};

export default App;
