export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      skills: {
        Row: {
          id: string;
          user_name: string;
          skill_title: string;
          description: string;
          category: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_name: string;
          skill_title: string;
          description: string;
          category: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_name?: string;
          skill_title?: string;
          description?: string;
          category?: string;
          created_at?: string;
        };
      };
      skill_requests: {
        Row: {
          id: string;
          skill_id: string;
          requester_name: string;
          requester_email: string;
          message: string;
          status: 'pending' | 'accepted' | 'declined';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          skill_id: string;
          requester_name: string;
          requester_email: string;
          message: string;
          status?: 'pending' | 'accepted' | 'declined';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          skill_id?: string;
          requester_name?: string;
          requester_email?: string;
          message?: string;
          status?: 'pending' | 'accepted' | 'declined';
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}
