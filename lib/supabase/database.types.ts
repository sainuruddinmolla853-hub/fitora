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
      ai_conversations: {
        Row: {
          id: string
          user_id: string
          title: string | null
          context_tags: string[] | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          title?: string | null
          context_tags?: string[] | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          title?: string | null
          context_tags?: string[] | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      ai_messages: {
        Row: {
          id: string
          conversation_id: string
          user_id: string
          role: string
          content: string | null
          tool_calls: Json | null
          tool_results: Json | null
          created_at: string | null
        }
        Insert: {
          id?: string
          conversation_id: string
          user_id: string
          role: string
          content?: string | null
          tool_calls?: Json | null
          tool_results?: Json | null
          created_at?: string | null
        }
        Update: {
          id?: string
          conversation_id?: string
          user_id?: string
          role?: string
          content?: string | null
          tool_calls?: Json | null
          tool_results?: Json | null
          created_at?: string | null
        }
      }
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          display_name: string | null
          avatar_url: string | null
          phone: string | null
          body_type: string | null
          measurements: Json | null
          style_preferences: Json | null
          color_preferences: Json | null
          is_onboarded: boolean | null
          plan: string | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          display_name?: string | null
          avatar_url?: string | null
          phone?: string | null
          body_type?: string | null
          measurements?: Json | null
          style_preferences?: Json | null
          color_preferences?: Json | null
          is_onboarded?: boolean | null
          plan?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          display_name?: string | null
          avatar_url?: string | null
          phone?: string | null
          body_type?: string | null
          measurements?: Json | null
          style_preferences?: Json | null
          color_preferences?: Json | null
          is_onboarded?: boolean | null
          plan?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      wardrobe_items: {
        Row: {
          id: string
          user_id: string
          name: string | null
          category: string
          subcategory: string | null
          image_url: string
          color: string | null
          material: string | null
          size: string | null
          brand: string | null
          season: string[] | null
          style: string[] | null
          fit: string | null
          is_favorite: boolean | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          name?: string | null
          category: string
          subcategory?: string | null
          image_url: string
          color?: string | null
          material?: string | null
          size?: string | null
          brand?: string | null
          season?: string[] | null
          style?: string[] | null
          fit?: string | null
          is_favorite?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          name?: string | null
          category?: string
          subcategory?: string | null
          image_url?: string
          color?: string | null
          material?: string | null
          size?: string | null
          brand?: string | null
          season?: string[] | null
          style?: string[] | null
          fit?: string | null
          is_favorite?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      style_dna: {
        Row: {
          id: string
          user_id: string
          schema_version: string
          generated_by: string | null
          generated_by_model: string | null
          generation_session_id: string | null
          style_archetype: string | null
          fit_preference: string | null
          fashion_risk_score: number | null
          modesty_level: number | null
          climate_preference: string[] | null
          personality_vector: Json | null
          color_affinity: Json | null
          occasion_bias: Json | null
          brand_affinity: Json | null
          body_type_analysis: Json | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          schema_version?: string
          generated_by?: string | null
          generated_by_model?: string | null
          generation_session_id?: string | null
          style_archetype?: string | null
          fit_preference?: string | null
          fashion_risk_score?: number | null
          modesty_level?: number | null
          climate_preference?: string[] | null
          personality_vector?: Json | null
          color_affinity?: Json | null
          occasion_bias?: Json | null
          brand_affinity?: Json | null
          body_type_analysis?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          schema_version?: string
          generated_by?: string | null
          generated_by_model?: string | null
          generation_session_id?: string | null
          style_archetype?: string | null
          fit_preference?: string | null
          fashion_risk_score?: number | null
          modesty_level?: number | null
          climate_preference?: string[] | null
          personality_vector?: Json | null
          color_affinity?: Json | null
          occasion_bias?: Json | null
          brand_affinity?: Json | null
          body_type_analysis?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
    }
  }
}
