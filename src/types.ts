export interface User {
  id: string;
  email: string;
  password: string;
  createdAt: Date;
}

export interface UserInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    id: string;
    email: string;
  };
}
