export interface UserProfile {
  id: string;
  email: string;
  plan: 'free' | 'premium';
  public_key: string;
}

export interface EmailService {
  id: string;
  user_id: string;
  service_id: string;
  provider: 'gmail' | 'outlook' | 'smtp' | 'sendgrid' | 'ses';
  credentials: any; // Encrypted or OAuth tokens
  created_at: string;
}

export interface EmailTemplate {
  id: string;
  user_id: string;
  template_id: string;
  name: string;
  subject: string;
  body: string;
  service_id: string;
}

export interface EmailLog {
  id: string;
  user_id: string;
  template_id: string;
  status: 'sent' | 'failed';
  error_message?: string;
  metadata: any;
  created_at: string;
}

export interface Whitelist {
  id: string;
  user_id: string;
  domain: string;
}
