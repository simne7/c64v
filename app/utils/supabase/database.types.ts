export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1";
  };
  graphql_public: {
    Tables: {
      [_ in never]: never;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      graphql: {
        Args: {
          extensions?: Json;
          operationName?: string;
          query?: string;
          variables?: Json;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  public: {
    Tables: {
      experiments: {
        Row: {
          company_summary: string | null;
          created_at: string;
          culture_cv_input: string | null;
          culture_jd_input: string | null;
          culture_result: Json | null;
          culture_system_prompt: string | null;
          culture_user_prompt: string | null;
          cv: string | null;
          cv_result: Json | null;
          domain_cv_input: string | null;
          domain_jd_input: string | null;
          domain_result: Json | null;
          domain_system_prompt: string | null;
          domain_user_prompt: string | null;
          id: number;
          job_description: string | null;
          job_description_result: Json | null;
          result: Json | null;
          role_cv_input: string | null;
          role_jd_input: string | null;
          role_result: Json | null;
          role_system_prompt: string | null;
          role_user_prompt: string | null;
          seniority_cv_input: string | null;
          seniority_jd_input: string | null;
          seniority_result: Json | null;
          seniority_system_prompt: string | null;
          seniority_user_prompt: string | null;
          skills_cv_input: string | null;
          skills_jd_input: string | null;
          skills_result: Json | null;
          skills_system_prompt: string | null;
          skills_user_prompt: string | null;
          tasks_cv_input: string | null;
          tasks_jd_input: string | null;
          tasks_result: Json | null;
          tasks_system_prompt: string | null;
          tasks_user_prompt: string | null;
          updated_at: string | null;
        };
        Insert: {
          company_summary?: string | null;
          created_at?: string;
          culture_cv_input?: string | null;
          culture_jd_input?: string | null;
          culture_result?: Json | null;
          culture_system_prompt?: string | null;
          culture_user_prompt?: string | null;
          cv?: string | null;
          cv_result?: Json | null;
          domain_cv_input?: string | null;
          domain_jd_input?: string | null;
          domain_result?: Json | null;
          domain_system_prompt?: string | null;
          domain_user_prompt?: string | null;
          id?: number;
          job_description?: string | null;
          job_description_result?: Json | null;
          result?: Json | null;
          role_cv_input?: string | null;
          role_jd_input?: string | null;
          role_result?: Json | null;
          role_system_prompt?: string | null;
          role_user_prompt?: string | null;
          seniority_cv_input?: string | null;
          seniority_jd_input?: string | null;
          seniority_result?: Json | null;
          seniority_system_prompt?: string | null;
          seniority_user_prompt?: string | null;
          skills_cv_input?: string | null;
          skills_jd_input?: string | null;
          skills_result?: Json | null;
          skills_system_prompt?: string | null;
          skills_user_prompt?: string | null;
          tasks_cv_input?: string | null;
          tasks_jd_input?: string | null;
          tasks_result?: Json | null;
          tasks_system_prompt?: string | null;
          tasks_user_prompt?: string | null;
          updated_at?: string | null;
        };
        Update: {
          company_summary?: string | null;
          created_at?: string;
          culture_cv_input?: string | null;
          culture_jd_input?: string | null;
          culture_result?: Json | null;
          culture_system_prompt?: string | null;
          culture_user_prompt?: string | null;
          cv?: string | null;
          cv_result?: Json | null;
          domain_cv_input?: string | null;
          domain_jd_input?: string | null;
          domain_result?: Json | null;
          domain_system_prompt?: string | null;
          domain_user_prompt?: string | null;
          id?: number;
          job_description?: string | null;
          job_description_result?: Json | null;
          result?: Json | null;
          role_cv_input?: string | null;
          role_jd_input?: string | null;
          role_result?: Json | null;
          role_system_prompt?: string | null;
          role_user_prompt?: string | null;
          seniority_cv_input?: string | null;
          seniority_jd_input?: string | null;
          seniority_result?: Json | null;
          seniority_system_prompt?: string | null;
          seniority_user_prompt?: string | null;
          skills_cv_input?: string | null;
          skills_jd_input?: string | null;
          skills_result?: Json | null;
          skills_system_prompt?: string | null;
          skills_user_prompt?: string | null;
          tasks_cv_input?: string | null;
          tasks_jd_input?: string | null;
          tasks_result?: Json | null;
          tasks_system_prompt?: string | null;
          tasks_user_prompt?: string | null;
          updated_at?: string | null;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
