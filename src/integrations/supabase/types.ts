export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          action: string
          actor_id: string | null
          actor_name: string
          created_at: string
          detail: string
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          actor_name?: string
          created_at?: string
          detail?: string
          id?: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_name?: string
          created_at?: string
          detail?: string
          id?: string
        }
        Relationships: []
      }
      application_documents: {
        Row: {
          application_id: string | null
          doc_type: string
          file_name: string
          id: string
          storage_path: string
          uploaded_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          application_id?: string | null
          doc_type: string
          file_name: string
          id?: string
          storage_path: string
          uploaded_at?: string
          user_id: string
        }
        Update: {
          application_id?: string | null
          doc_type?: string
          file_name?: string
          id?: string
          storage_path?: string
          uploaded_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "application_documents_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      applications: {
        Row: {
          address: string | null
          blood_group: string | null
          city: string | null
          computer_level: string | null
          country: string | null
          course_code: string
          custom_fields: NonNullable<Json>
          declaration: boolean
          disability: string | null
          disability_details: string | null
          district: string | null
          dob: string | null
          education_level: string | null
          email: string | null
          emergency_phone: string | null
          father_name: string | null
          first_name: string | null
          full_name: string
          gender: string | null
          guarantor_address: string | null
          guarantor_first_name: string | null
          guarantor_last_name: string | null
          guarantor_phone: string | null
          guarantor_relationship: string | null
          guarantor_whatsapp: string | null
          guardian_name: string | null
          guardian_phone: string | null
          has_laptop: boolean | null
          id: string
          id_number: string | null
          kin_address: string | null
          kin_email: string | null
          kin_name: string | null
          kin_phone: string | null
          kin_relationship: string | null
          last_name: string | null
          marital_status: string | null
          middle_name: string | null
          mother_name: string | null
          nationality: string | null
          payment_method: string | null
          phone: string | null
          preferred_time: string | null
          prefix: string | null
          previous_education: string | null
          province: string | null
          qualification: string | null
          reference: string
          reviewed_at: string | null
          status: string
          street: string | null
          student_id: string | null
          submitted_at: string
          user_id: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          blood_group?: string | null
          city?: string | null
          computer_level?: string | null
          country?: string | null
          course_code: string
          custom_fields?: NonNullable<Json>
          declaration?: boolean
          disability?: string | null
          disability_details?: string | null
          district?: string | null
          dob?: string | null
          education_level?: string | null
          email?: string | null
          emergency_phone?: string | null
          father_name?: string | null
          first_name?: string | null
          full_name: string
          gender?: string | null
          guarantor_address?: string | null
          guarantor_first_name?: string | null
          guarantor_last_name?: string | null
          guarantor_phone?: string | null
          guarantor_relationship?: string | null
          guarantor_whatsapp?: string | null
          guardian_name?: string | null
          guardian_phone?: string | null
          has_laptop?: boolean | null
          id?: string
          id_number?: string | null
          kin_address?: string | null
          kin_email?: string | null
          kin_name?: string | null
          kin_phone?: string | null
          kin_relationship?: string | null
          last_name?: string | null
          marital_status?: string | null
          middle_name?: string | null
          mother_name?: string | null
          nationality?: string | null
          payment_method?: string | null
          phone?: string | null
          preferred_time?: string | null
          prefix?: string | null
          previous_education?: string | null
          province?: string | null
          qualification?: string | null
          reference: string
          reviewed_at?: string | null
          status?: string
          street?: string | null
          student_id?: string | null
          submitted_at?: string
          user_id: string
          whatsapp?: string | null
        }
        Update: {
          address?: string | null
          blood_group?: string | null
          city?: string | null
          computer_level?: string | null
          country?: string | null
          course_code?: string
          custom_fields?: NonNullable<Json>
          declaration?: boolean
          disability?: string | null
          disability_details?: string | null
          district?: string | null
          dob?: string | null
          education_level?: string | null
          email?: string | null
          emergency_phone?: string | null
          father_name?: string | null
          first_name?: string | null
          full_name?: string
          gender?: string | null
          guarantor_address?: string | null
          guarantor_first_name?: string | null
          guarantor_last_name?: string | null
          guarantor_phone?: string | null
          guarantor_relationship?: string | null
          guarantor_whatsapp?: string | null
          guardian_name?: string | null
          guardian_phone?: string | null
          has_laptop?: boolean | null
          id?: string
          id_number?: string | null
          kin_address?: string | null
          kin_email?: string | null
          kin_name?: string | null
          kin_phone?: string | null
          kin_relationship?: string | null
          last_name?: string | null
          marital_status?: string | null
          middle_name?: string | null
          mother_name?: string | null
          nationality?: string | null
          payment_method?: string | null
          phone?: string | null
          preferred_time?: string | null
          prefix?: string | null
          previous_education?: string | null
          province?: string | null
          qualification?: string | null
          reference?: string
          reviewed_at?: string | null
          status?: string
          street?: string | null
          student_id?: string | null
          submitted_at?: string
          user_id?: string
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "applications_course_code_fkey"
            columns: ["course_code"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["code"]
          },
        ]
      }
      certificates: {
        Row: {
          application_id: string
          id: string
          issued_at: string | null
          issued_by: string
          status: string
          updated_at: string
          user_id: string
          values: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          application_id: string
          id?: string
          issued_at?: string | null
          issued_by: string
          status?: string
          updated_at?: string
          user_id: string
          values: NonNullable<Json>
        }
        Update: {
          application_id?: string
          id?: string
          issued_at?: string | null
          issued_by?: string
          status?: string
          updated_at?: string
          user_id?: string
          values?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "certificates_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: true
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          active: boolean
          code: string
          deleted_at: string | null
          description: string
          duration: string
          name: string
          price: string
          programme_id: string | null
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          deleted_at?: string | null
          description?: string
          duration: string
          name: string
          price?: string
          programme_id?: string | null
          sort_order?: number
        }
        Update: {
          active?: boolean
          code?: string
          deleted_at?: string | null
          description?: string
          duration?: string
          name?: string
          price?: string
          programme_id?: string | null
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "courses_programme_id_fkey"
            columns: ["programme_id"]
            isOneToOne: false
            referencedRelation: "programmes"
            referencedColumns: ["id"]
          },
        ]
      }
      form_fields: {
        Row: {
          active: boolean
          created_at: string
          field_key: string
          field_type: string
          id: string
          label: string
          options: string
          required: boolean
          section: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          field_key: string
          field_type?: string
          id?: string
          label: string
          options?: string
          required?: boolean
          section?: string
          sort_order?: number
        }
        Update: {
          active?: boolean
          created_at?: string
          field_key?: string
          field_type?: string
          id?: string
          label?: string
          options?: string
          required?: boolean
          section?: string
          sort_order?: number
        }
        Relationships: []
      }
      grades: {
        Row: {
          assessment: string
          course_code: string
          created_at: string
          grade: string | null
          id: string
          remarks: string | null
          score: number | null
          student_id: string
          student_user_id: string
          tutor_id: string
        }
        ComputedFields: never
        Insert: {
          assessment: string
          course_code: string
          created_at?: string
          grade?: string | null
          id?: string
          remarks?: string | null
          score?: number | null
          student_id: string
          student_user_id: string
          tutor_id: string
        }
        Update: {
          assessment?: string
          course_code?: string
          created_at?: string
          grade?: string | null
          id?: string
          remarks?: string | null
          score?: number | null
          student_id?: string
          student_user_id?: string
          tutor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "grades_course_code_fkey"
            columns: ["course_code"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["code"]
          },
        ]
      }
      id_cards: {
        Row: {
          dob: string | null
          full_name: string
          id: string
          issued_at: string
          issued_by: string | null
          photo_path: string | null
          programme: string
          student_id: string
          user_id: string
          valid_until: string
        }
        ComputedFields: never
        Insert: {
          dob?: string | null
          full_name: string
          id?: string
          issued_at?: string
          issued_by?: string | null
          photo_path?: string | null
          programme?: string
          student_id: string
          user_id: string
          valid_until: string
        }
        Update: {
          dob?: string | null
          full_name?: string
          id?: string
          issued_at?: string
          issued_by?: string | null
          photo_path?: string | null
          programme?: string
          student_id?: string
          user_id?: string
          valid_until?: string
        }
        Relationships: []
      }
      nav_links: {
        Row: {
          created_at: string
          id: string
          is_cta: boolean
          label: string
          location: string
          sort_order: number
          url: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_cta?: boolean
          label: string
          location?: string
          sort_order?: number
          url: string
          visible?: boolean
        }
        Update: {
          created_at?: string
          id?: string
          is_cta?: boolean
          label?: string
          location?: string
          sort_order?: number
          url?: string
          visible?: boolean
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          message: string
          read: boolean
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          read?: boolean
          title?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          read?: boolean
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          code: string | null
          code_issued_at: string | null
          code_name: string | null
          code_used: boolean
          created_at: string
          id: string
          paid_at: string | null
          reference: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code?: string | null
          code_issued_at?: string | null
          code_name?: string | null
          code_used?: boolean
          created_at?: string
          id?: string
          paid_at?: string | null
          reference: string
          status?: string
          user_id: string
        }
        Update: {
          code?: string | null
          code_issued_at?: string | null
          code_name?: string | null
          code_used?: boolean
          created_at?: string
          id?: string
          paid_at?: string | null
          reference?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          phone: string
          student_id: string | null
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string
          full_name?: string
          id: string
          phone?: string
          student_id?: string | null
          verified?: boolean
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          phone?: string
          student_id?: string | null
          verified?: boolean
        }
        Relationships: []
      }
      programmes: {
        Row: {
          created_at: string
          description: string
          id: string
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          name: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      schedules: {
        Row: {
          course_code: string
          created_at: string
          day_label: string
          id: string
          time_label: string
          title: string
          venue: string
        }
        ComputedFields: never
        Insert: {
          course_code: string
          created_at?: string
          day_label: string
          id?: string
          time_label: string
          title: string
          venue?: string
        }
        Update: {
          course_code?: string
          created_at?: string
          day_label?: string
          id?: string
          time_label?: string
          title?: string
          venue?: string
        }
        Relationships: [
          {
            foreignKeyName: "schedules_course_code_fkey"
            columns: ["course_code"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["code"]
          },
        ]
      }
      site_content: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value?: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_first_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      claim_super_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _uid: string }; Returns: boolean }
      issue_application_payment_code: {
        Args: { _payment_id?: string; _user_id: string }
        Returns: Json
      }
      next_student_id: { Args: Record<PropertyKey, never>; Returns: string }
      redeem_application_payment_code: {
        Args: { _code: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "tutor" | "student" | "applicant" | "super_admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "tutor", "student", "applicant", "super_admin"],
    },
  },
} as const
