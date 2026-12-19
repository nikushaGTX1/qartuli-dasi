export type Role = 'SuperAdmin' | 'Editor';

export interface L10n {
  ka: string;
  en: string;
  ru: string;
}

export const emptyL10n = (): L10n => ({ ka: '', en: '', ru: '' });

export interface AdminUser {
  id: number;
  email: string;
  displayName: string;
  role: Role;
  isActive: boolean;
  createdAt: string;
  lastLoginAt: string | null;
  isLockedOut: boolean;
}

export interface LoginResponse {
  token: string;
  expiresAt: string;
  user: AdminUser;
}

export interface Dashboard {
  news: number;
  newsDrafts: number;
  videos: number;
  photos: number;
  team: number;
  texts: number;
  unreadJoin: number;
  unreadContact: number;
  subscribers: number;
}

export type NewsCategory = 'statement' | 'meeting' | 'regions' | 'video';
export const NEWS_CATEGORIES: { value: NewsCategory; label: string }[] = [
  { value: 'statement', label: 'განცხადება' },
  { value: 'meeting', label: 'შეხვედრა' },
  { value: 'regions', label: 'რეგიონები' },
  { value: 'video', label: 'ვიდეო' },
];

export interface NewsArticle {
  id: number;
  category: NewsCategory;
  publishedOn: string;
  isPublished: boolean;
  coverImageUrl: string | null;
  title: L10n;
  summary: L10n;
  body: L10n;
  createdAt: string;
  updatedAt: string;
}

export type VideoKind = 'interview' | 'debate' | 'speech' | 'report';
export const VIDEO_KINDS: { value: VideoKind; label: string }[] = [
  { value: 'interview', label: 'ინტერვიუ' },
  { value: 'debate', label: 'დებატები' },
  { value: 'speech', label: 'გამოსვლა' },
  { value: 'report', label: 'რეპორტაჟი' },
];

export interface Video {
  id: number;
  kind: VideoKind;
  youtubeUrl: string;
  title: L10n;
  show: L10n;
  channel: L10n;
  airedOn: string | null;
  isPublished: boolean;
  sortOrder: number;
}

export interface Photo {
  id: number;
  imageUrl: string;
  thumbUrl: string | null;
  caption: L10n;
  takenOn: string | null;
  isPublished: boolean;
  sortOrder: number;
}

export interface TeamMember {
  id: number;
  name: L10n;
  position: L10n;
  bio: L10n;
  photoUrl: string | null;
  isChairman: boolean;
  isPublished: boolean;
  sortOrder: number;
}

export interface Region {
  id: number;
  name: L10n;
  center: L10n;
  address: L10n;
  phone: string;
  sortOrder: number;
}

export interface SiteText {
  key: string;
  ka: string | null;
  en: string | null;
  ru: string | null;
  updatedAt: string;
}

export type SubmissionType = 'join' | 'contact' | 'newsletter';

export interface Submission {
  id: number;
  type: SubmissionType;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  phone: string | null;
  region: string | null;
  subject: string | null;
  message: string | null;
  language: string | null;
  isRead: boolean;
  createdAt: string;
}

export interface AuditEntry {
  id: number;
  userId: number | null;
  userEmail: string;
  action: string;
  entity: string;
  entityId: string | null;
  details: string | null;
  ip: string | null;
  at: string;
}

export interface UploadedImage {
  url: string;
  thumbUrl: string;
  width: number;
  height: number;
}
