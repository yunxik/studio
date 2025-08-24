export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  date: Date;
}
