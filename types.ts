
export type FolderType = 'inbox' | 'sent' | 'drafts' | 'trash' | 'spam' | 'starred';

export interface Email {
  id: string;
  sender: string;
  recipient: string;
  subject: string;
  body: string;
  timestamp: string;
  read: boolean;
  starred: boolean;
  folder: FolderType;
  avatarColor: string;
  summary?: string;
}

export interface UserProfile {
  name: string;
  email: string;
}

export interface AIResponse {
  emails?: Email[];
  summary?: string;
  draft?: string;
}
