export interface Project {
  _id?: string;
  title: string;
  description: string;
  techStack: string[];
  githubLink?: string;
  liveLink?: string;
  image?: string;
  tags?: string[];
  createdAt?: string;
}

export interface Message {
  _id?: string;
  name: string;
  email: string;
  message: string;
  createdAt?: string;
}

export interface AuthState {
  token: string | null;
  user: {
    id: string;
    username: string;
  } | null;
}
