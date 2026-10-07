export interface Env {
  STUDIO_KV?: KVNamespace;
  CONFIG_KV?: KVNamespace;
}

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
  siteIds: string[];
}

export interface SessionRecord {
  userId: string;
  email: string;
  createdAt: string;
  expiresAt: number;
}

export interface UserSiteRecord {
  id: string;
  userId: string;
  name: string;
  slug: string;
  isPublished?: boolean;
  publishedAt?: string;
  config: any;
  createdAt: string;
  updatedAt: string;
}

