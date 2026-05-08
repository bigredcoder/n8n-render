export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export type UserRole = "free" | "product_owner" | "member" | "client" | "admin";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          role: UserRole;
          entitlements: Json;
          stripe_customer_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          role?: UserRole;
          entitlements?: Json;
          stripe_customer_id?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };
      leads: {
        Row: {
          id: string;
          email: string;
          name: string | null;
          company: string | null;
          role: string | null;
          vertical: string | null;
          source: string | null;
          utm: Json;
          status: string;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          email: string;
          name?: string | null;
          company?: string | null;
          role?: string | null;
          vertical?: string | null;
          source?: string | null;
          utm?: Json;
          status?: string;
          notes?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["leads"]["Insert"]>;
      };
      purchases: {
        Row: {
          id: string;
          profile_id: string | null;
          email: string;
          sku: string;
          amount_cents: number;
          currency: string;
          stripe_payment_intent_id: string | null;
          stripe_checkout_session_id: string | null;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          profile_id?: string | null;
          email: string;
          sku: string;
          amount_cents: number;
          currency?: string;
          stripe_payment_intent_id?: string | null;
          stripe_checkout_session_id?: string | null;
          metadata?: Json;
        };
        Update: Partial<Database["public"]["Tables"]["purchases"]["Insert"]>;
      };
      subscriptions: {
        Row: {
          id: string;
          profile_id: string;
          sku: string;
          stripe_subscription_id: string;
          status: string;
          current_period_end: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          profile_id: string;
          sku: string;
          stripe_subscription_id: string;
          status: string;
          current_period_end?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["subscriptions"]["Insert"]>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
    };
  };
}
