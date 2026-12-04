import type { SessionStatus, SessionType } from "./portal";

export type ConnectionStatus =
  | "idle" | "connecting" | "connected" | "reconnecting"
  | "disconnected" | "error";

export interface WebSocketTicket {
  token: string;
  userId: string;
  loginExpiresAt: string;
}

export interface RealtimeSession {
  userId: string;
  mustChangePassword: boolean;
}



export interface SessionUpdate {
  sessionId: string;
  nowServing: number | null;
  numbersLeft: number;
  delayMinutes: number;
  status: SessionStatus;
  timestamp: string;
}

export interface MonitorSession {
  sessionId: string;
  doctorName: string;
  specialisationName: string;
  sessionDate: string;
  startTime: string;
  sessionType: SessionType;
  roomName: string;
  nowServing: number | null;
  waiting: number;
  numbersLeft: number;
  delayMinutes: number;
  status: SessionStatus;
}

export type NotificationType = "CALLED" | "THREE_AWAY" | "SESSION_DELAYED" | "SESSION_CANCELLED" | "CONSULTATION_STARTED";
export interface UserNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  read: boolean;
  sessionId: string | null;
  appointmentId: string | null;
  createdAt: string;
}
export interface NotificationPage { items: UserNotification[]; unreadCount: number; }
export interface NotificationChange { id: string; kind: "CREATED" | "READ"; }

export interface ChatMessage {
  id: string; appointmentId: string; senderId: string; senderName: string;
  body: string; createdAt: string; clientId: string | null;
}
export interface ChatHistory {
  appointmentId: string; sessionId: string; appointmentNumber: number;
  doctorName: string; patientName: string; status: string; readOnly: boolean;
  messages: ChatMessage[]; hasMore: boolean; nextCursor: string | null;
}
export interface ChatStateSignal { appointmentId: string; kind: "TYPING" | "REFRESH"; senderId: string | null; typing: boolean; }
export interface ChatError { appointmentId: string | null; clientId: string | null; message: string; }
