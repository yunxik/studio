
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  date: Date;
  images?: string[]; // Array of data URLs for the images
  isStaged?: boolean;
}

export interface ApiConfig {
  apiUrl?: string;
  bearerToken?: string;
}

export interface Chat extends ApiConfig {
  id: string;
  assistantName: string;
  assistantAvatar: string;
  userId: string;
  userAvatar: string;
}
