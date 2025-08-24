
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  date: Date;
  images?: string[]; // Array of data URLs for the images
}

export interface Chat {
  id: string;
  assistantName: string;
  assistantAvatar: string;
  userId: string;
  userAvatar: string;
}
