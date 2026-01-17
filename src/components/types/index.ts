export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      gifts: {
        Row: {
          id: string
          user_id: string
          recipient: string
          description: string
          note: string
          gift_date: string
          is_public: boolean
          image_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          recipient: string
          description: string
          note: string
          gift_date: string
          is_public?: boolean
          image_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          recipient?: string
          description?: string
          note?: string
          gift_date?: string
          is_public?: boolean
          image_url?: string | null
          created_at?: string
        }
      }
      profiles: {
        Row: {
          id: string
          username: string | null
          is_public: boolean
          created_at: string
        }
        Insert: {
          id: string
          username?: string | null
          is_public?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          username?: string | null
          is_public?: boolean
          created_at?: string
        }
      }
    }
  }
}

export type Gift = Database['public']['Tables']['gifts']['Row']
export type Profile = Database['public']['Tables']['profiles']['Row']