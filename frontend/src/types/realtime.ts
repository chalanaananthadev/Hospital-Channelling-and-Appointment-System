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
