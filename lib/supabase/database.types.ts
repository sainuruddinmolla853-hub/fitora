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
          onboarding_step: string | null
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
          onboarding_step?: string | null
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
          onboarding_step?: string | null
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
          image_url: string | null
          color: string | null
          secondary_colors: string[]
          material: string | null
          size: string | null
          brand: string | null
          season: string[] | null
          occasions: string[]
          style: string[] | null
          fit: string | null
          status: string
          source: string
          verification_status: string
          notes: string | null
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
          image_url?: string | null
          color?: string | null
          secondary_colors?: string[]
          material?: string | null
          size?: string | null
          brand?: string | null
          season?: string[] | null
          occasions?: string[]
          style?: string[] | null
          fit?: string | null
          status?: string
          source?: string
          verification_status?: string
          notes?: string | null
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
          image_url?: string | null
          color?: string | null
          secondary_colors?: string[]
          material?: string | null
          size?: string | null
          brand?: string | null
          season?: string[] | null
          occasions?: string[]
          style?: string[] | null
          fit?: string | null
          status?: string
          source?: string
          verification_status?: string
          notes?: string | null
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
          height: string | null
          weight: string | null
          body_shape: string | null
          skin_tone: string | null
          lifestyle: string | null
          budget: string | null
          personality: string | null
          fashion_goals: string[] | null
          style_archetype_primary: string | null
          fit_preference: string | null
          fashion_risk_score: number | null
          modesty_level: number | null
          climate_preference: string[] | null
          visual_dna_score: number | null
          confidence_dna_score: number | null
          wardrobe_dna_score: number | null
          consistency_dna_score: number | null
          growth_potential_score: number | null
          master_dna_score: number | null
          color_dna: Json | null
          fit_dna: Json | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          schema_version?: string
          height?: string | null
          weight?: string | null
          body_shape?: string | null
          skin_tone?: string | null
          lifestyle?: string | null
          budget?: string | null
          personality?: string | null
          fashion_goals?: string[] | null
          style_archetype_primary?: string | null
          fit_preference?: string | null
          fashion_risk_score?: number | null
          modesty_level?: number | null
          climate_preference?: string[] | null
          visual_dna_score?: number | null
          confidence_dna_score?: number | null
          wardrobe_dna_score?: number | null
          consistency_dna_score?: number | null
          growth_potential_score?: number | null
          master_dna_score?: number | null
          color_dna?: Json | null
          fit_dna?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          schema_version?: string
          height?: string | null
          weight?: string | null
          body_shape?: string | null
          skin_tone?: string | null
          lifestyle?: string | null
          budget?: string | null
          personality?: string | null
          fashion_goals?: string[] | null
          style_archetype_primary?: string | null
          fit_preference?: string | null
          fashion_risk_score?: number | null
          modesty_level?: number | null
          climate_preference?: string[] | null
          visual_dna_score?: number | null
          confidence_dna_score?: number | null
          wardrobe_dna_score?: number | null
          consistency_dna_score?: number | null
          growth_potential_score?: number | null
          master_dna_score?: number | null
          color_dna?: Json | null
          fit_dna?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
    }
  }
}
