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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      accounting_templates: {
        Row: {
          category: string
          created_at: string
          description_ar: string
          description_en: string
          file_url: string | null
          format: string
          how_to_use_ar: string | null
          how_to_use_en: string | null
          id: string
          is_new: boolean
          is_official: boolean
          is_published: boolean
          pages: number
          preview_fields: string[]
          related_standard: string | null
          sort_order: number
          title_ar: string
          title_en: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description_ar: string
          description_en: string
          file_url?: string | null
          format?: string
          how_to_use_ar?: string | null
          how_to_use_en?: string | null
          id?: string
          is_new?: boolean
          is_official?: boolean
          is_published?: boolean
          pages?: number
          preview_fields?: string[]
          related_standard?: string | null
          sort_order?: number
          title_ar: string
          title_en: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          description_ar?: string
          description_en?: string
          file_url?: string | null
          format?: string
          how_to_use_ar?: string | null
          how_to_use_en?: string | null
          id?: string
          is_new?: boolean
          is_official?: boolean
          is_published?: boolean
          pages?: number
          preview_fields?: string[]
          related_standard?: string | null
          sort_order?: number
          title_ar?: string
          title_en?: string
          updated_at?: string
        }
        Relationships: []
      }
      certifications: {
        Row: {
          created_at: string
          credential_url: string | null
          id: string
          image_url: string | null
          is_published: boolean
          issue_date: string | null
          issuer_ar: string | null
          issuer_en: string | null
          sort_order: number
          title_ar: string
          title_en: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credential_url?: string | null
          id?: string
          image_url?: string | null
          is_published?: boolean
          issue_date?: string | null
          issuer_ar?: string | null
          issuer_en?: string | null
          sort_order?: number
          title_ar: string
          title_en: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          credential_url?: string | null
          id?: string
          image_url?: string | null
          is_published?: boolean
          issue_date?: string | null
          issuer_ar?: string | null
          issuer_en?: string | null
          sort_order?: number
          title_ar?: string
          title_en?: string
          updated_at?: string
        }
        Relationships: []
      }
      client_services: {
        Row: {
          client_id: string | null
          created_at: string | null
          id: string
          renewal_date: string | null
          service_id: string
          service_name: string
          start_date: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          created_at?: string | null
          id?: string
          renewal_date?: string | null
          service_id: string
          service_name: string
          start_date?: string | null
          status?: string | null
        }
        Update: {
          client_id?: string | null
          created_at?: string | null
          id?: string
          renewal_date?: string | null
          service_id?: string
          service_name?: string
          start_date?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_services_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_tags: {
        Row: {
          client_id: string | null
          created_at: string | null
          id: string
          tag: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          created_at?: string | null
          id?: string
          tag: string
        }
        Update: {
          client_id?: string | null
          created_at?: string | null
          id?: string
          tag?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_tags_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          business_type: string | null
          city: string | null
          client_since: string | null
          commercial_register: string | null
          company_name: string | null
          created_at: string | null
          email: string | null
          full_name: string
          id: string
          last_contact: string | null
          national_id: string | null
          notes: string | null
          phone: string
          status: string | null
          tax_number: string | null
          updated_at: string | null
          vat_quarter: string | null
          vat_registered: boolean | null
          zakat_registered: boolean | null
        }
        ComputedFields: never
        Insert: {
          business_type?: string | null
          city?: string | null
          client_since?: string | null
          commercial_register?: string | null
          company_name?: string | null
          created_at?: string | null
          email?: string | null
          full_name: string
          id?: string
          last_contact?: string | null
          national_id?: string | null
          notes?: string | null
          phone: string
          status?: string | null
          tax_number?: string | null
          updated_at?: string | null
          vat_quarter?: string | null
          vat_registered?: boolean | null
          zakat_registered?: boolean | null
        }
        Update: {
          business_type?: string | null
          city?: string | null
          client_since?: string | null
          commercial_register?: string | null
          company_name?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string
          id?: string
          last_contact?: string | null
          national_id?: string | null
          notes?: string | null
          phone?: string
          status?: string | null
          tax_number?: string | null
          updated_at?: string | null
          vat_quarter?: string | null
          vat_registered?: boolean | null
          zakat_registered?: boolean | null
        }
        Relationships: []
      }
      crm_message_templates: {
        Row: {
          created_at: string
          id: string
          label: string
          message: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label: string
          message: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          label?: string
          message?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      exam_questions: {
        Row: {
          answer_index: number
          choices_ar: NonNullable<Json>
          choices_en: NonNullable<Json>
          created_at: string
          created_by: string | null
          difficulty: string
          duplicate_hash: string | null
          exam_domain: string
          explanation_ar: string
          explanation_en: string
          id: string
          is_public: boolean
          question_ar: string
          question_en: string
          question_type: string
          reference: string
          status: string
          topic: string
          track: Database["public"]["Enums"]["exam_track"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer_index: number
          choices_ar: NonNullable<Json>
          choices_en: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          difficulty?: string
          duplicate_hash?: string | null
          exam_domain?: string
          explanation_ar?: string
          explanation_en?: string
          id?: string
          is_public?: boolean
          question_ar: string
          question_en: string
          question_type?: string
          reference?: string
          status?: string
          topic?: string
          track: Database["public"]["Enums"]["exam_track"]
          updated_at?: string
        }
        Update: {
          answer_index?: number
          choices_ar?: NonNullable<Json>
          choices_en?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          difficulty?: string
          duplicate_hash?: string | null
          exam_domain?: string
          explanation_ar?: string
          explanation_en?: string
          id?: string
          is_public?: boolean
          question_ar?: string
          question_en?: string
          question_type?: string
          reference?: string
          status?: string
          topic?: string
          track?: Database["public"]["Enums"]["exam_track"]
          updated_at?: string
        }
        Relationships: []
      }
      experience_items: {
        Row: {
          company_ar: string
          company_en: string
          company_logo_url: string | null
          created_at: string
          date_ar: string
          date_en: string
          id: string
          is_published: boolean
          points_ar: string[]
          points_en: string[]
          role_ar: string
          role_en: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_ar: string
          company_en: string
          company_logo_url?: string | null
          created_at?: string
          date_ar: string
          date_en: string
          id?: string
          is_published?: boolean
          points_ar?: string[]
          points_en?: string[]
          role_ar: string
          role_en: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          company_ar?: string
          company_en?: string
          company_logo_url?: string | null
          created_at?: string
          date_ar?: string
          date_en?: string
          id?: string
          is_published?: boolean
          points_ar?: string[]
          points_en?: string[]
          role_ar?: string
          role_en?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      ifrs_learning_attempts: {
        Row: {
          answered_at: string
          client_attempt_id: string
          created_at: string
          difficulty: string
          domain: string
          id: string
          is_correct: boolean
          mode: string
          question_id: string
          standard_code: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answered_at?: string
          client_attempt_id: string
          created_at?: string
          difficulty: string
          domain: string
          id?: string
          is_correct: boolean
          mode: string
          question_id: string
          standard_code: string
          user_id: string
        }
        Update: {
          answered_at?: string
          client_attempt_id?: string
          created_at?: string
          difficulty?: string
          domain?: string
          id?: string
          is_correct?: boolean
          mode?: string
          question_id?: string
          standard_code?: string
          user_id?: string
        }
        Relationships: []
      }
      kb_articles: {
        Row: {
          ai_model: string | null
          author_avatar: string | null
          author_name: string
          author_title: string | null
          category_id: string
          content_ar: NonNullable<Json>
          content_en: Json | null
          content_hash: string | null
          created_at: string
          excerpt_ar: string
          excerpt_en: string
          external_sources: NonNullable<Json>
          faq: NonNullable<Json>
          faq_en: Json | null
          featured_image: string | null
          generation_source: string
          id: string
          is_featured: boolean
          keywords: string[]
          meta_description: string | null
          meta_title: string | null
          published_at: string
          reading_minutes: number
          references: NonNullable<Json>
          review_notes: string | null
          reviewed_at: string | null
          reviewer_id: string | null
          scheduled_for: string | null
          slug: string
          status: Database["public"]["Enums"]["article_status"]
          title_ar: string
          title_en: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_model?: string | null
          author_avatar?: string | null
          author_name?: string
          author_title?: string | null
          category_id: string
          content_ar?: NonNullable<Json>
          content_en?: Json | null
          content_hash?: string | null
          created_at?: string
          excerpt_ar: string
          excerpt_en: string
          external_sources?: NonNullable<Json>
          faq?: NonNullable<Json>
          faq_en?: Json | null
          featured_image?: string | null
          generation_source?: string
          id?: string
          is_featured?: boolean
          keywords?: string[]
          meta_description?: string | null
          meta_title?: string | null
          published_at?: string
          reading_minutes?: number
          references?: NonNullable<Json>
          review_notes?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          scheduled_for?: string | null
          slug: string
          status?: Database["public"]["Enums"]["article_status"]
          title_ar: string
          title_en: string
          updated_at?: string
        }
        Update: {
          ai_model?: string | null
          author_avatar?: string | null
          author_name?: string
          author_title?: string | null
          category_id?: string
          content_ar?: NonNullable<Json>
          content_en?: Json | null
          content_hash?: string | null
          created_at?: string
          excerpt_ar?: string
          excerpt_en?: string
          external_sources?: NonNullable<Json>
          faq?: NonNullable<Json>
          faq_en?: Json | null
          featured_image?: string | null
          generation_source?: string
          id?: string
          is_featured?: boolean
          keywords?: string[]
          meta_description?: string | null
          meta_title?: string | null
          published_at?: string
          reading_minutes?: number
          references?: NonNullable<Json>
          review_notes?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          scheduled_for?: string | null
          slug?: string
          status?: Database["public"]["Enums"]["article_status"]
          title_ar?: string
          title_en?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "kb_articles_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "kb_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      kb_bookmarks: {
        Row: {
          article_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          article_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "kb_bookmarks_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "kb_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      kb_categories: {
        Row: {
          created_at: string
          description_ar: string | null
          description_en: string | null
          icon: string
          id: string
          name_ar: string
          name_en: string
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description_ar?: string | null
          description_en?: string | null
          icon?: string
          id?: string
          name_ar: string
          name_en: string
          slug: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          description_ar?: string | null
          description_en?: string | null
          icon?: string
          id?: string
          name_ar?: string
          name_en?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      kb_generation_jobs: {
        Row: {
          article_id: string | null
          attempts: number
          category_id: string | null
          created_at: string
          id: string
          last_error: string | null
          scheduled_for: string
          status: Database["public"]["Enums"]["job_status"]
          topic_hint: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          article_id?: string | null
          attempts?: number
          category_id?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          scheduled_for?: string
          status?: Database["public"]["Enums"]["job_status"]
          topic_hint?: string | null
          updated_at?: string
        }
        Update: {
          article_id?: string | null
          attempts?: number
          category_id?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          scheduled_for?: string
          status?: Database["public"]["Enums"]["job_status"]
          topic_hint?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "kb_generation_jobs_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "kb_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kb_generation_jobs_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "kb_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      kb_internal_links: {
        Row: {
          anchor_text: string
          article_id: string
          created_at: string
          id: string
          target_article_id: string
        }
        ComputedFields: never
        Insert: {
          anchor_text: string
          article_id: string
          created_at?: string
          id?: string
          target_article_id: string
        }
        Update: {
          anchor_text?: string
          article_id?: string
          created_at?: string
          id?: string
          target_article_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "kb_internal_links_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "kb_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kb_internal_links_target_article_id_fkey"
            columns: ["target_article_id"]
            isOneToOne: false
            referencedRelation: "kb_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      kb_publishing_calendar: {
        Row: {
          created_at: string
          generated_count: number
          id: string
          month: number
          planned_count: number
          published_count: number
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          generated_count?: number
          id?: string
          month: number
          planned_count?: number
          published_count?: number
          year: number
        }
        Update: {
          created_at?: string
          generated_count?: number
          id?: string
          month?: number
          planned_count?: number
          published_count?: number
          year?: number
        }
        Relationships: []
      }
      kb_ratings: {
        Row: {
          article_id: string
          created_at: string
          id: string
          rating: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          created_at?: string
          id?: string
          rating: number
          user_id: string
        }
        Update: {
          article_id?: string
          created_at?: string
          id?: string
          rating?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "kb_ratings_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "kb_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      kb_trusted_sources: {
        Row: {
          base_url: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          priority: number
        }
        ComputedFields: never
        Insert: {
          base_url: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          priority?: number
        }
        Update: {
          base_url?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          priority?: number
        }
        Relationships: []
      }
      library_items: {
        Row: {
          ai_model: string | null
          author: string | null
          category_slug: string
          cover_image: string | null
          created_at: string
          description_ar: string | null
          description_en: string | null
          duration_hours: number | null
          generation_source: string
          has_pdf: boolean | null
          id: string
          is_free: boolean
          is_published: boolean
          level: string | null
          pdf_path: string | null
          price: number | null
          provider: string | null
          sort_order: number
          tags: string[]
          title_ar: string
          title_en: string | null
          type: Database["public"]["Enums"]["library_item_type"]
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          ai_model?: string | null
          author?: string | null
          category_slug?: string
          cover_image?: string | null
          created_at?: string
          description_ar?: string | null
          description_en?: string | null
          duration_hours?: number | null
          generation_source?: string
          has_pdf?: never
          id?: string
          is_free?: boolean
          is_published?: boolean
          level?: string | null
          pdf_path?: string | null
          price?: number | null
          provider?: string | null
          sort_order?: number
          tags?: string[]
          title_ar: string
          title_en?: string | null
          type: Database["public"]["Enums"]["library_item_type"]
          updated_at?: string
          url?: string | null
        }
        Update: {
          ai_model?: string | null
          author?: string | null
          category_slug?: string
          cover_image?: string | null
          created_at?: string
          description_ar?: string | null
          description_en?: string | null
          duration_hours?: number | null
          generation_source?: string
          has_pdf?: never
          id?: string
          is_free?: boolean
          is_published?: boolean
          level?: string | null
          pdf_path?: string | null
          price?: number | null
          provider?: string | null
          sort_order?: number
          tags?: string[]
          title_ar?: string
          title_en?: string | null
          type?: Database["public"]["Enums"]["library_item_type"]
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      skill_groups: {
        Row: {
          created_at: string
          heading_ar: string
          heading_en: string
          id: string
          is_published: boolean
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          heading_ar: string
          heading_en: string
          id?: string
          is_published?: boolean
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          heading_ar?: string
          heading_en?: string
          id?: string
          is_published?: boolean
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      skill_items: {
        Row: {
          created_at: string
          desc_ar: string | null
          desc_en: string | null
          group_id: string
          id: string
          kpis_ar: string[]
          kpis_en: string[]
          level: number
          name_ar: string
          name_en: string
          sort_order: number
          tools: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          desc_ar?: string | null
          desc_en?: string | null
          group_id: string
          id?: string
          kpis_ar?: string[]
          kpis_en?: string[]
          level?: number
          name_ar: string
          name_en: string
          sort_order?: number
          tools?: string[]
          updated_at?: string
        }
        Update: {
          created_at?: string
          desc_ar?: string | null
          desc_en?: string | null
          group_id?: string
          id?: string
          kpis_ar?: string[]
          kpis_en?: string[]
          level?: number
          name_ar?: string
          name_en?: string
          sort_order?: number
          tools?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "skill_items_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "skill_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_declarations: {
        Row: {
          created_at: string
          id: string
          input_data: NonNullable<Json>
          notes: string | null
          period_label: string
          result_data: NonNullable<Json>
          type: Database["public"]["Enums"]["tax_declaration_type"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          input_data?: NonNullable<Json>
          notes?: string | null
          period_label: string
          result_data?: NonNullable<Json>
          type: Database["public"]["Enums"]["tax_declaration_type"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          input_data?: NonNullable<Json>
          notes?: string | null
          period_label?: string
          result_data?: NonNullable<Json>
          type?: Database["public"]["Enums"]["tax_declaration_type"]
          updated_at?: string
          user_id?: string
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
      whatsapp_log: {
        Row: {
          client_id: string | null
          id: string
          message: string
          message_type: string | null
          sent_at: string | null
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          id?: string
          message: string
          message_type?: string | null
          sent_at?: string | null
        }
        Update: {
          client_id?: string | null
          id?: string
          message?: string
          message_type?: string | null
          sent_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_log_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_article_rating_summary: {
        Args: { p_article_id: string }
        Returns: {
          avg_rating: number
          rating_count: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "reviewer" | "user"
      article_status:
        | "draft"
        | "pending_review"
        | "approved"
        | "published"
        | "rejected"
      exam_track: "IFRS" | "CMA" | "CPA" | "FMAA" | "ACCA" | "CFA"
      job_status:
        | "queued"
        | "running"
        | "succeeded"
        | "failed"
        | "skipped_duplicate"
      library_item_type: "course" | "book" | "video" | "external_link" | "tool" | "service"
      tax_declaration_type: "vat" | "zakat"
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
      app_role: ["admin", "reviewer", "user"],
      article_status: [
        "draft",
        "pending_review",
        "approved",
        "published",
        "rejected",
      ],
      exam_track: ["IFRS", "CMA", "CPA", "FMAA", "ACCA", "CFA"],
      job_status: [
        "queued",
        "running",
        "succeeded",
        "failed",
        "skipped_duplicate",
      ],
      library_item_type: ["course", "book", "video", "external_link", "tool", "service"],
      tax_declaration_type: ["vat", "zakat"],
    },
  },
} as const
