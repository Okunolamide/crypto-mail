
import React from 'react';
import { FolderType, UserProfile } from '../types';
import { ICONS } from '../constants';

interface SidebarProps {
  user: UserProfile;
  activeFolder: FolderType;
  onFolderChange: (folder: FolderType) => void;
  onCompose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, activeFolder, onFolderChange, onCompose }) => {
  const folders: { id: FolderType; label: string; icon: React.ReactNode }[] = [
    { id: 'inbox', label: 'Inbox', icon: <ICONS.Inbox /> },
    { id: 'starred', label: 'Starred', icon: <ICONS.Starred /> },
    { id: 'sent', label: 'Sent', icon: <ICONS.Sent /> },
    { id: 'drafts', label: 'Drafts', icon: <ICONS.Drafts /> },
    { id: 'spam', label: 'Spam', icon: <ICONS.Spam /> },
    { id: 'trash', label: 'Trash', icon: <ICONS.Trash /> },
  ];

  return (
    <aside className="w-64 border-r border-gray-200 hidden md:flex flex-col h-full bg-white shrink-0 p-4">
      <div className="flex items-center gap-2 mb-8 px-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <ICONS.Magic />
        </div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">Crypto Mail</h1>
      </div>

      <button 
        onClick={onCompose}
        className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md transition-all mb-8 font-semibold text-sm group"
      >
        <ICONS.Compose />
        <span>Compose</span>
      </button>

      <nav className="space-y-1">
        {folders.map(folder => (
          <button
            key={folder.id}
            onClick={() => onFolderChange(folder.id)}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeFolder === folder.id 
                ? 'bg-blue-50 text-blue-700' 
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
          >
            <span className={activeFolder === folder.id ? 'text-blue-600' : 'text-gray-400'}>
              {folder.icon}
            </span>
            {folder.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-gray-100">
        <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
          <p className="text-[10px] uppercase font-bold text-blue-600 tracking-wider mb-1">Signed in as</p>
          <p className="text-xs font-semibold text-gray-800 truncate">{user.name}</p>
          <p className="text-[10px] text-gray-500 truncate">{user.email}</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
