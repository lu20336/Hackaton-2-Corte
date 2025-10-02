export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: string;
}

export interface Dataset {
  id: number;
  name: string;
  description: string;
  tags: string[];
  size: number;
  createdAt: string;
  userId: number;
}

export interface AuthRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends AuthRequest {
  name: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  user?: Omit<User, 'password'>;
  error?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}
