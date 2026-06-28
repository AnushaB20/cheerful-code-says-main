export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      budget_items: {
        Row: {
          amount: number
          budget_id: string | null
          budget_type: string
          category: string
          created_at: string
          description: string
          id: string
          subcategory: string | null
          year: number
        }
        Insert: {
          amount: number
          budget_id?: string | null
          budget_type: string
          category: string
          created_at?: string
          description: string
          id?: string
          subcategory?: string | null
          year: number
        }
        Update: {
          amount?: number
          budget_id?: string | null
          budget_type?: string
          category?: string
          created_at?: string
          description?: string
          id?: string
          subcategory?: string | null
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "budget_items_budget_id_fkey"
            columns: ["budget_id"]
            isOneToOne: false
            referencedRelation: "central_budgets"
            referencedColumns: ["id"]
          },
        ]
      }
      central_budgets: {
        Row: {
          categories: Json
          created_at: string
          fiscal_deficit: number
          gdp_percentage: number
          id: string
          total_expenditure: number
          total_revenue: number
          updated_at: string
          year: number
        }
        Insert: {
          categories?: Json
          created_at?: string
          fiscal_deficit: number
          gdp_percentage: number
          id?: string
          total_expenditure: number
          total_revenue: number
          updated_at?: string
          year: number
        }
        Update: {
          categories?: Json
          created_at?: string
          fiscal_deficit?: number
          gdp_percentage?: number
          id?: string
          total_expenditure?: number
          total_revenue?: number
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      citizen_feedback: {
        Row: {
          budget_type: string
          category: string | null
          comment: string
          created_at: string
          email: string
          id: string
          name: string
          sentiment: string
          state: string
          state_id: string | null
          year: number
        }
        Insert: {
          budget_type: string
          category?: string | null
          comment: string
          created_at?: string
          email: string
          id?: string
          name: string
          sentiment?: string
          state: string
          state_id?: string | null
          year: number
        }
        Update: {
          budget_type?: string
          category?: string | null
          comment?: string
          created_at?: string
          email?: string
          id?: string
          name?: string
          sentiment?: string
          state?: string
          state_id?: string | null
          year?: number
        }
        Relationships: []
      }
      economic_indicators: {
        Row: {
          created_at: string
          gdp: number
          gdp_growth_rate: number
          id: string
          inflation: number
          per_capita_income: number
          unemployment_rate: number
          updated_at: string
          year: number
        }
        Insert: {
          created_at?: string
          gdp: number
          gdp_growth_rate: number
          id?: string
          inflation: number
          per_capita_income: number
          unemployment_rate: number
          updated_at?: string
          year: number
        }
        Update: {
          created_at?: string
          gdp?: number
          gdp_growth_rate?: number
          id?: string
          inflation?: number
          per_capita_income?: number
          unemployment_rate?: number
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      state_budgets: {
        Row: {
          categories: Json
          created_at: string
          fiscal_deficit: number
          gsdp_percentage: number
          id: string
          state_name: string
          total_expenditure: number
          total_revenue: number
          updated_at: string
          year: number
        }
        Insert: {
          categories?: Json
          created_at?: string
          fiscal_deficit: number
          gsdp_percentage: number
          id?: string
          state_name: string
          total_expenditure: number
          total_revenue: number
          updated_at?: string
          year: number
        }
        Update: {
          categories?: Json
          created_at?: string
          fiscal_deficit?: number
          gsdp_percentage?: number
          id?: string
          state_name?: string
          total_expenditure?: number
          total_revenue?: number
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
