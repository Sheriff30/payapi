export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  payapi: {
    Tables: {
      accounts: {
        Row: {
          user_id: string;
          plan: 'free' | 'basic' | 'premium';
          created_at: string;
        };
        Insert: {
          user_id: string;
          plan?: 'free' | 'basic' | 'premium';
          created_at?: string;
        };
        Update: {
          user_id?: string;
          plan?: 'free' | 'basic' | 'premium';
          created_at?: string;
        };
        Relationships: [];
      };
      calls: {
        Row: {
          id: number;
          user_id: string;
          key_id: string;
          product: string;
          status: number;
          at: string;
        };
        Insert: {
          id?: number;
          user_id: string;
          key_id: string;
          product: string;
          status: number;
          at?: string;
        };
        Update: {
          id?: number;
          user_id?: string;
          key_id?: string;
          product?: string;
          status?: number;
          at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'calls_key_id_fkey';
            columns: ['key_id'];
            isOneToOne: false;
            referencedRelation: 'keys';
            referencedColumns: ['id'];
          },
        ];
      };
      demos: {
        Row: {
          email: string;
          at: string;
        };
        Insert: {
          email: string;
          at?: string;
        };
        Update: {
          email?: string;
          at?: string;
        };
        Relationships: [];
      };
      help_requests: {
        Row: {
          id: string;
          name: string;
          email: string;
          company: string;
          title: string;
          message: string;
          wants_news: boolean;
          at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          company: string;
          title: string;
          message: string;
          wants_news?: boolean;
          at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          company?: string;
          title?: string;
          message?: string;
          wants_news?: boolean;
          at?: string;
        };
        Relationships: [];
      };
      keys: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          hint: string;
          hash: string;
          created_at: string;
          used_at: string | null;
          revoked_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          hint: string;
          hash: string;
          created_at?: string;
          used_at?: string | null;
          revoked_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          hint?: string;
          hash?: string;
          created_at?: string;
          used_at?: string | null;
          revoked_at?: string | null;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      ask_for_help: {
        Args: { p_name: string; p_email: string; p_company: string; p_title: string; p_message: string; p_news: boolean };
        Returns: undefined;
      };
      call_api: {
        Args: { p_key: string; p_product: string };
        Returns: Json;
      };
      choose_plan: {
        Args: { p_plan: string };
        Returns: undefined;
      };
      create_key: {
        Args: { p_name: string };
        Returns: string;
      };
      request_demo: {
        Args: { p_email: string };
        Returns: undefined;
      };
      revoke_key: {
        Args: { p_id: string };
        Returns: undefined;
      };
      usage: {
        Args: never;
        Returns: {
          day: string;
          ok: number;
          refused: number;
        }[];
      };
      used_this_month: {
        Args: never;
        Returns: number;
      };
    };
    Enums: Record<never, never>;
    CompositeTypes: Record<never, never>;
  };
};
