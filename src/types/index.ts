export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  date: Date;
  image?: string; // data URL for the image
}
