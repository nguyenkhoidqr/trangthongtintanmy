export type TabType = 
  | 'home' 
  | 'gioithieu' 
  | 'sodo' 
  | 'bando' 
  | 'baocao' 
  | 'diemdti' 
  | 'khoikhupho' 
  | 'thutuc' 
  | 'phananh' 
  | 'lienhe';

export type NavTab = TabType;

export interface NewsArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  content?: string;
  author: string;
  imageUrl?: string;
  isFeatured?: boolean;
  sourceName?: string;
  sourceUrl?: string;
}

export interface StatisticalMetric {
  title: string;
  value: string;
  unit?: string;
  colorBorderClass?: string;
  note?: string;
}

export interface OrgPerson {
  name: string;
  role: string;
  organization?: string;
  note?: string;
}

export interface OrgSection {
  id: string;
  title: string;
  bgColor: string;
  people: OrgPerson[];
}

export interface AdministrativeProcedure {
  id: string;
  code: string;
  name: string;
  field: string; // E.g. "Tư pháp - Hộ tịch", "Đô thị - Xây dựng", "Lao động - TBXH"
  duration: string;
  fee: string;
  requiredDocuments: string[];
  submissionOnlineUrl?: string;
  description: string;
}

export interface DtiCategory {
  id: string;
  name: string;
  score: number;
  maxScore: number;
  description: string;
}

export interface FeedbackRecord {
  id: string;
  title: string;
  category: string;
  senderName: string;
  phone: string;
  address: string;
  content: string;
  status: 'pending' | 'processing' | 'resolved';
  createdAt: string;
  response?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}
