
export type UserRole = 'student' | 'teacher';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface StudyMaterial {
  id: string;
  title: string;
  fileName: string;
  fileType: string;
  fileSize: string;
  uploadedBy: string;
  uploadDate: string;
  subject: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  role: UserRole;
}

export interface ChatSession {
  id: string;
  participantName: string;
  participantRole: UserRole;
  lastMessage: string;
  unreadCount: number;
}

export enum SubjectType {
  PHYSICS = 'Physics',
  CHEMISTRY = 'Chemistry',
  MATHEMATICS = 'Mathematics',
  BIOLOGY = 'Biology'
}

export interface Chapter {
  id: string;
  name: string;
  description: string;
}
