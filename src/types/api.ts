export interface ApiError {
  message: string;
  status?: number;
}

export type AsyncStatus = "idle" | "loading" | "succeeded" | "failed";
