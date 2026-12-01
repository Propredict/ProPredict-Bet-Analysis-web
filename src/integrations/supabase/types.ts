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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      ai_engine_v7_analysis: {
        Row: {
          created_at: string
          error: string | null
          fixture: Json | null
          id: string
          league_tier: number
          match_date: string
          match_id: string
          result: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          fixture?: Json | null
          id?: string
          league_tier?: number
          match_date: string
          match_id: string
          result?: Json | null
        }
        Update: {
          created_at?: string
          error?: string | null
          fixture?: Json | null
          id?: string
          league_tier?: number
          match_date?: string
          match_id?: string
          result?: Json | null
        }
        Relationships: []
      }
      ai_predictions: {
        Row: {
          analysis: string | null
          away_team: string
          away_win: number
          bookmakers_count: number | null
          confidence: number
          confidence_adjustment: number | null
          consensus_away: number | null
          consensus_draw: number | null
          consensus_home: number | null
          consensus_odds: number | null
          created_at: string | null
          data_quality: number | null
          data_quality_label: string | null
          draw: number
          engine_version: string | null
          home_team: string
          home_win: number
          id: string
          injury_impact_away: number | null
          injury_impact_home: number | null
          is_diamond: boolean
          is_live: boolean | null
          is_locked: boolean | null
          is_premium: boolean | null
          is_safe_pick: boolean
          is_value_bet: boolean | null
          key_factors: string[] | null
          last_away_goals: number | null
          last_home_goals: number | null
          league: string | null
          league_tier: number | null
          lineup_confirmed: boolean | null
          main_market: string | null
          main_probability: number | null
          market_probs: Json | null
          market_trend: string | null
          market_trend_strength: string | null
          market_type: string | null
          match_date: string | null
          match_day: string | null
          match_id: string
          match_time: string | null
          match_timestamp: string | null
          missing_away_players: Json | null
          missing_home_players: Json | null
          odds_movement_pct: number | null
          predicted_score: string | null
          prediction: string
          publish_tier: string | null
          push_sent_at: string | null
          result_status: string | null
          risk_level: string | null
          updated_at: string | null
          value_away: number | null
          value_draw: number | null
          value_home: number | null
          variance_score: number | null
          variance_stable: boolean | null
          xg_away: number | null
          xg_diff: number | null
          xg_home: number | null
          xg_source: string | null
          xg_total: number | null
        }
        ComputedFields: never
        Insert: {
          analysis?: string | null
          away_team: string
          away_win: number
          bookmakers_count?: number | null
          confidence: number
          confidence_adjustment?: number | null
          consensus_away?: number | null
          consensus_draw?: number | null
          consensus_home?: number | null
          consensus_odds?: number | null
          created_at?: string | null
          data_quality?: number | null
          data_quality_label?: string | null
          draw: number
          engine_version?: string | null
          home_team: string
          home_win: number
          id?: string
          injury_impact_away?: number | null
          injury_impact_home?: number | null
          is_diamond?: boolean
          is_live?: boolean | null
          is_locked?: boolean | null
          is_premium?: boolean | null
          is_safe_pick?: boolean
          is_value_bet?: boolean | null
          key_factors?: string[] | null
          last_away_goals?: number | null
          last_home_goals?: number | null
          league?: string | null
          league_tier?: number | null
          lineup_confirmed?: boolean | null
          main_market?: string | null
          main_probability?: number | null
          market_probs?: Json | null
          market_trend?: string | null
          market_trend_strength?: string | null
          market_type?: string | null
          match_date?: string | null
          match_day?: string | null
          match_id: string
          match_time?: string | null
          match_timestamp?: string | null
          missing_away_players?: Json | null
          missing_home_players?: Json | null
          odds_movement_pct?: number | null
          predicted_score?: string | null
          prediction: string
          publish_tier?: string | null
          push_sent_at?: string | null
          result_status?: string | null
          risk_level?: string | null
          updated_at?: string | null
          value_away?: number | null
          value_draw?: number | null
          value_home?: number | null
          variance_score?: number | null
          variance_stable?: boolean | null
          xg_away?: number | null
          xg_diff?: number | null
          xg_home?: number | null
          xg_source?: string | null
          xg_total?: number | null
        }
        Update: {
          analysis?: string | null
          away_team?: string
          away_win?: number
          bookmakers_count?: number | null
          confidence?: number
          confidence_adjustment?: number | null
          consensus_away?: number | null
          consensus_draw?: number | null
          consensus_home?: number | null
          consensus_odds?: number | null
          created_at?: string | null
          data_quality?: number | null
          data_quality_label?: string | null
          draw?: number
          engine_version?: string | null
          home_team?: string
          home_win?: number
          id?: string
          injury_impact_away?: number | null
          injury_impact_home?: number | null
          is_diamond?: boolean
          is_live?: boolean | null
          is_locked?: boolean | null
          is_premium?: boolean | null
          is_safe_pick?: boolean
          is_value_bet?: boolean | null
          key_factors?: string[] | null
          last_away_goals?: number | null
          last_home_goals?: number | null
          league?: string | null
          league_tier?: number | null
          lineup_confirmed?: boolean | null
          main_market?: string | null
          main_probability?: number | null
          market_probs?: Json | null
          market_trend?: string | null
          market_trend_strength?: string | null
          market_type?: string | null
          match_date?: string | null
          match_day?: string | null
          match_id?: string
          match_time?: string | null
          match_timestamp?: string | null
          missing_away_players?: Json | null
          missing_home_players?: Json | null
          odds_movement_pct?: number | null
          predicted_score?: string | null
          prediction?: string
          publish_tier?: string | null
          push_sent_at?: string | null
          result_status?: string | null
          risk_level?: string | null
          updated_at?: string | null
          value_away?: number | null
          value_draw?: number | null
          value_home?: number | null
          variance_score?: number | null
          variance_stable?: boolean | null
          xg_away?: number | null
          xg_diff?: number | null
          xg_home?: number | null
          xg_source?: string | null
          xg_total?: number | null
        }
        Relationships: []
      }
      ai_predictions_backup_pre_v7: {
        Row: {
          analysis: string | null
          away_team: string | null
          away_win: number | null
          bookmakers_count: number | null
          confidence: number | null
          confidence_adjustment: number | null
          consensus_away: number | null
          consensus_draw: number | null
          consensus_home: number | null
          consensus_odds: number | null
          created_at: string | null
          draw: number | null
          home_team: string | null
          home_win: number | null
          id: string | null
          injury_impact_away: number | null
          injury_impact_home: number | null
          is_diamond: boolean | null
          is_live: boolean | null
          is_locked: boolean | null
          is_premium: boolean | null
          is_safe_pick: boolean | null
          is_value_bet: boolean | null
          key_factors: string[] | null
          last_away_goals: number | null
          last_home_goals: number | null
          league: string | null
          lineup_confirmed: boolean | null
          market_trend: string | null
          market_trend_strength: string | null
          market_type: string | null
          match_date: string | null
          match_day: string | null
          match_id: string | null
          match_time: string | null
          match_timestamp: string | null
          missing_away_players: Json | null
          missing_home_players: Json | null
          odds_movement_pct: number | null
          predicted_score: string | null
          prediction: string | null
          push_sent_at: string | null
          result_status: string | null
          risk_level: string | null
          updated_at: string | null
          value_away: number | null
          value_draw: number | null
          value_home: number | null
          variance_score: number | null
          variance_stable: boolean | null
          xg_away: number | null
          xg_diff: number | null
          xg_home: number | null
          xg_source: string | null
          xg_total: number | null
        }
        ComputedFields: never
        Insert: {
          analysis?: string | null
          away_team?: string | null
          away_win?: number | null
          bookmakers_count?: number | null
          confidence?: number | null
          confidence_adjustment?: number | null
          consensus_away?: number | null
          consensus_draw?: number | null
          consensus_home?: number | null
          consensus_odds?: number | null
          created_at?: string | null
          draw?: number | null
          home_team?: string | null
          home_win?: number | null
          id?: string | null
          injury_impact_away?: number | null
          injury_impact_home?: number | null
          is_diamond?: boolean | null
          is_live?: boolean | null
          is_locked?: boolean | null
          is_premium?: boolean | null
          is_safe_pick?: boolean | null
          is_value_bet?: boolean | null
          key_factors?: string[] | null
          last_away_goals?: number | null
          last_home_goals?: number | null
          league?: string | null
          lineup_confirmed?: boolean | null
          market_trend?: string | null
          market_trend_strength?: string | null
          market_type?: string | null
          match_date?: string | null
          match_day?: string | null
          match_id?: string | null
          match_time?: string | null
          match_timestamp?: string | null
          missing_away_players?: Json | null
          missing_home_players?: Json | null
          odds_movement_pct?: number | null
          predicted_score?: string | null
          prediction?: string | null
          push_sent_at?: string | null
          result_status?: string | null
          risk_level?: string | null
          updated_at?: string | null
          value_away?: number | null
          value_draw?: number | null
          value_home?: number | null
          variance_score?: number | null
          variance_stable?: boolean | null
          xg_away?: number | null
          xg_diff?: number | null
          xg_home?: number | null
          xg_source?: string | null
          xg_total?: number | null
        }
        Update: {
          analysis?: string | null
          away_team?: string | null
          away_win?: number | null
          bookmakers_count?: number | null
          confidence?: number | null
          confidence_adjustment?: number | null
          consensus_away?: number | null
          consensus_draw?: number | null
          consensus_home?: number | null
          consensus_odds?: number | null
          created_at?: string | null
          draw?: number | null
          home_team?: string | null
          home_win?: number | null
          id?: string | null
          injury_impact_away?: number | null
          injury_impact_home?: number | null
          is_diamond?: boolean | null
          is_live?: boolean | null
          is_locked?: boolean | null
          is_premium?: boolean | null
          is_safe_pick?: boolean | null
          is_value_bet?: boolean | null
          key_factors?: string[] | null
          last_away_goals?: number | null
          last_home_goals?: number | null
          league?: string | null
          lineup_confirmed?: boolean | null
          market_trend?: string | null
          market_trend_strength?: string | null
          market_type?: string | null
          match_date?: string | null
          match_day?: string | null
          match_id?: string | null
          match_time?: string | null
          match_timestamp?: string | null
          missing_away_players?: Json | null
          missing_home_players?: Json | null
          odds_movement_pct?: number | null
          predicted_score?: string | null
          prediction?: string | null
          push_sent_at?: string | null
          result_status?: string | null
          risk_level?: string | null
          updated_at?: string | null
          value_away?: number | null
          value_draw?: number | null
          value_home?: number | null
          variance_score?: number | null
          variance_stable?: boolean | null
          xg_away?: number | null
          xg_diff?: number | null
          xg_home?: number | null
          xg_source?: string | null
          xg_total?: number | null
        }
        Relationships: []
      }
      app_ratings: {
        Row: {
          created_at: string
          feedback: string | null
          id: string
          rewarded: boolean
          stars: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          feedback?: string | null
          id?: string
          rewarded?: boolean
          stars: number
          user_id: string
        }
        Update: {
          created_at?: string
          feedback?: string | null
          id?: string
          rewarded?: boolean
          stars?: number
          user_id?: string
        }
        Relationships: []
      }
      arena_notifications: {
        Row: {
          created_at: string | null
          id: string
          match_id: string | null
          message: string
          read: boolean | null
          title: string
          type: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          match_id?: string | null
          message: string
          read?: boolean | null
          title: string
          type?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          match_id?: string | null
          message?: string
          read?: boolean | null
          title?: string
          type?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      arena_predictions: {
        Row: {
          created_at: string | null
          id: string
          match_id: string
          prediction: string
          season_id: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          match_id: string
          prediction: string
          season_id: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          match_id?: string
          prediction?: string
          season_id?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "arena_predictions_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "active_arena_season"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "arena_predictions_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "arena_seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      arena_rewards: {
        Row: {
          created_at: string | null
          id: string
          reward_type: string
          season_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          reward_type: string
          season_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          reward_type?: string
          season_id?: string
          user_id?: string
        }
        Relationships: []
      }
      arena_seasons: {
        Row: {
          created_at: string | null
          ends_at: string
          id: string
          season_key: string
          starts_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          ends_at: string
          id?: string
          season_key: string
          starts_at: string
        }
        Update: {
          created_at?: string | null
          ends_at?: string
          id?: string
          season_key?: string
          starts_at?: string
        }
        Relationships: []
      }
      arena_user_stats: {
        Row: {
          current_streak: number
          id: string
          losses: number
          points: number
          reward_granted: boolean
          season_id: string
          updated_at: string | null
          user_id: string
          wins: number
        }
        ComputedFields: never
        Insert: {
          current_streak?: number
          id?: string
          losses?: number
          points?: number
          reward_granted?: boolean
          season_id: string
          updated_at?: string | null
          user_id: string
          wins?: number
        }
        Update: {
          current_streak?: number
          id?: string
          losses?: number
          points?: number
          reward_granted?: boolean
          season_id?: string
          updated_at?: string | null
          user_id?: string
          wins?: number
        }
        Relationships: [
          {
            foreignKeyName: "arena_user_stats_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "active_arena_season"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "arena_user_stats_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "arena_seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      community_messages: {
        Row: {
          avatar_url: string | null
          content: string
          created_at: string
          display_name: string | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          content: string
          created_at?: string
          display_name?: string | null
          id?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          content?: string
          created_at?: string
          display_name?: string | null
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      cron_jobs_snapshot_pre_v7: {
        Row: {
          active: boolean | null
          captured_at: string | null
          command: string | null
          jobid: number | null
          jobname: string | null
          schedule: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          captured_at?: string | null
          command?: string | null
          jobid?: number | null
          jobname?: string | null
          schedule?: string | null
        }
        Update: {
          active?: boolean | null
          captured_at?: string | null
          command?: string | null
          jobid?: number | null
          jobname?: string | null
          schedule?: string | null
        }
        Relationships: []
      }
      daily_reward_claims: {
        Row: {
          claim_date: string
          created_at: string | null
          id: string
          points_earned: number
          streak_day: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          claim_date?: string
          created_at?: string | null
          id?: string
          points_earned?: number
          streak_day?: number
          user_id: string
        }
        Update: {
          claim_date?: string
          created_at?: string | null
          id?: string
          points_earned?: number
          streak_day?: number
          user_id?: string
        }
        Relationships: []
      }
      daily_ticket_unlocks: {
        Row: {
          created_at: string
          id: string
          product_id: string
          revenuecat_event_id: string | null
          source: string
          transaction_id: string | null
          unlock_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          revenuecat_event_id?: string | null
          source?: string
          transaction_id?: string | null
          unlock_date: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          revenuecat_event_id?: string | null
          source?: string
          transaction_id?: string | null
          unlock_date?: string
          user_id?: string
        }
        Relationships: []
      }
      email_ab_sends: {
        Row: {
          clicked_at: string | null
          created_at: string
          id: string
          message_id: string | null
          rating_id: string | null
          recipient_email: string | null
          user_id: string | null
          variant_id: string
        }
        ComputedFields: never
        Insert: {
          clicked_at?: string | null
          created_at?: string
          id?: string
          message_id?: string | null
          rating_id?: string | null
          recipient_email?: string | null
          user_id?: string | null
          variant_id: string
        }
        Update: {
          clicked_at?: string | null
          created_at?: string
          id?: string
          message_id?: string | null
          rating_id?: string | null
          recipient_email?: string | null
          user_id?: string | null
          variant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_ab_sends_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "email_ab_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      email_ab_variants: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          subject: string
          template_name: string
          variant_label: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          subject: string
          template_name?: string
          variant_label: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          subject?: string
          template_name?: string
          variant_label?: string
        }
        Relationships: []
      }
      favorites: {
        Row: {
          created_at: string
          id: string
          match_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          match_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          match_id?: string
          user_id?: string
        }
        Relationships: []
      }
      match_alert_events: {
        Row: {
          away_score: number
          created_at: string
          event_type: string
          home_score: number
          id: string
          match_id: string
          minute: number | null
        }
        ComputedFields: never
        Insert: {
          away_score?: number
          created_at?: string
          event_type: string
          home_score?: number
          id?: string
          match_id: string
          minute?: number | null
        }
        Update: {
          away_score?: number
          created_at?: string
          event_type?: string
          home_score?: number
          id?: string
          match_id?: string
          minute?: number | null
        }
        Relationships: []
      }
      match_alerts: {
        Row: {
          created_at: string
          id: string
          match_id: string
          notify_goals: boolean
          notify_red_cards: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          match_id: string
          notify_goals?: boolean
          notify_red_cards?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          match_id?: string
          notify_goals?: boolean
          notify_red_cards?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      match_comment_reports: {
        Row: {
          comment_id: string
          created_at: string
          id: string
          reason: string | null
          reporter_id: string
        }
        ComputedFields: never
        Insert: {
          comment_id: string
          created_at?: string
          id?: string
          reason?: string | null
          reporter_id: string
        }
        Update: {
          comment_id?: string
          created_at?: string
          id?: string
          reason?: string | null
          reporter_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "match_comment_reports_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "match_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      match_comments: {
        Row: {
          content: string
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          edited: boolean
          id: string
          match_id: string
          reported_count: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          edited?: boolean
          id?: string
          match_id: string
          reported_count?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          edited?: boolean
          id?: string
          match_id?: string
          reported_count?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      match_previews: {
        Row: {
          away_form: string | null
          away_team: string
          away_win_prob: number | null
          confidence_score: number
          created_at: string | null
          draw_prob: number | null
          h2h_summary: string | null
          home_form: string | null
          home_team: string
          home_win_prob: number | null
          id: string
          key_stats: Json | null
          league: string | null
          match_date: string | null
          match_id: string
          match_time: string | null
          predicted_score: string | null
          preview_analysis: string | null
          rank: number | null
          risk_rating: string | null
          tactical_notes: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          away_form?: string | null
          away_team: string
          away_win_prob?: number | null
          confidence_score?: number
          created_at?: string | null
          draw_prob?: number | null
          h2h_summary?: string | null
          home_form?: string | null
          home_team: string
          home_win_prob?: number | null
          id?: string
          key_stats?: Json | null
          league?: string | null
          match_date?: string | null
          match_id: string
          match_time?: string | null
          predicted_score?: string | null
          preview_analysis?: string | null
          rank?: number | null
          risk_rating?: string | null
          tactical_notes?: string | null
          updated_at?: string | null
        }
        Update: {
          away_form?: string | null
          away_team?: string
          away_win_prob?: number | null
          confidence_score?: number
          created_at?: string | null
          draw_prob?: number | null
          h2h_summary?: string | null
          home_form?: string | null
          home_team?: string
          home_win_prob?: number | null
          id?: string
          key_stats?: Json | null
          league?: string | null
          match_date?: string | null
          match_id?: string
          match_time?: string | null
          predicted_score?: string | null
          preview_analysis?: string | null
          rank?: number | null
          risk_rating?: string | null
          tactical_notes?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      match_scores_cache: {
        Row: {
          away_score: number | null
          home_score: number | null
          match_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          away_score?: number | null
          home_score?: number | null
          match_id: string
          updated_at?: string | null
        }
        Update: {
          away_score?: number | null
          home_score?: number | null
          match_id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string | null
          id: string
          message: string | null
          read: boolean | null
          title: string | null
          type: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          message?: string | null
          read?: boolean | null
          title?: string | null
          type?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          message?: string | null
          read?: boolean | null
          title?: string | null
          type?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      odds_snapshots: {
        Row: {
          bookmakers_count: number
          captured_at: string
          consensus_away: number | null
          consensus_draw: number | null
          consensus_home: number | null
          id: string
          implied_away: number | null
          implied_draw: number | null
          implied_home: number | null
          match_date: string | null
          match_id: string
          source: string | null
        }
        ComputedFields: never
        Insert: {
          bookmakers_count?: number
          captured_at?: string
          consensus_away?: number | null
          consensus_draw?: number | null
          consensus_home?: number | null
          id?: string
          implied_away?: number | null
          implied_draw?: number | null
          implied_home?: number | null
          match_date?: string | null
          match_id: string
          source?: string | null
        }
        Update: {
          bookmakers_count?: number
          captured_at?: string
          consensus_away?: number | null
          consensus_draw?: number | null
          consensus_home?: number | null
          id?: string
          implied_away?: number | null
          implied_draw?: number | null
          implied_home?: number | null
          match_date?: string | null
          match_id?: string
          source?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          last_marketing_push_at: string | null
          role: string | null
          updated_at: string
          user_id: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          last_marketing_push_at?: string | null
          role?: string | null
          updated_at?: string
          user_id: string
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          last_marketing_push_at?: string | null
          role?: string | null
          updated_at?: string
          user_id?: string
          username?: string | null
        }
        Relationships: []
      }
      push_preference_logs: {
        Row: {
          action: string
          created_at: string | null
          id: string
          push_state: string | null
          source: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string | null
          id?: string
          push_state?: string | null
          source?: string | null
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string | null
          id?: string
          push_state?: string | null
          source?: string | null
          user_id?: string
        }
        Relationships: []
      }
      support_messages: {
        Row: {
          content: string
          conversation_user_id: string
          created_at: string
          id: string
          read_by_admin: boolean
          read_by_user: boolean
          sender_id: string
          sender_role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_user_id: string
          created_at?: string
          id?: string
          read_by_admin?: boolean
          read_by_user?: boolean
          sender_id: string
          sender_role: string
        }
        Update: {
          content?: string
          conversation_user_id?: string
          created_at?: string
          id?: string
          read_by_admin?: boolean
          read_by_user?: boolean
          sender_id?: string
          sender_role?: string
        }
        Relationships: []
      }
      ticket_matches: {
        Row: {
          away_team: string | null
          created_at: string
          home_team: string | null
          id: string
          league: string | null
          match_date: string | null
          match_name: string
          odds: number
          prediction: string
          sort_order: number | null
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          away_team?: string | null
          created_at?: string
          home_team?: string | null
          id?: string
          league?: string | null
          match_date?: string | null
          match_name: string
          odds?: number
          prediction: string
          sort_order?: number | null
          ticket_id: string
        }
        Update: {
          away_team?: string | null
          created_at?: string
          home_team?: string | null
          id?: string
          league?: string | null
          match_date?: string | null
          match_name?: string
          odds?: number
          prediction?: string
          sort_order?: number | null
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_matches_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_matches_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets_public"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          ai_analysis: string | null
          category: string | null
          created_at_ts: string
          created_by: string | null
          description: string | null
          id: string
          push_sent_at: string | null
          result: Database["public"]["Enums"]["ticket_result"]
          status: Database["public"]["Enums"]["content_status"]
          ticket_date: string | null
          tier: Database["public"]["Enums"]["content_tier"]
          title: string
          total_odds: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_analysis?: string | null
          category?: string | null
          created_at_ts?: string
          created_by?: string | null
          description?: string | null
          id?: string
          push_sent_at?: string | null
          result?: Database["public"]["Enums"]["ticket_result"]
          status?: Database["public"]["Enums"]["content_status"]
          ticket_date?: string | null
          tier?: Database["public"]["Enums"]["content_tier"]
          title: string
          total_odds?: number | null
          updated_at?: string
        }
        Update: {
          ai_analysis?: string | null
          category?: string | null
          created_at_ts?: string
          created_by?: string | null
          description?: string | null
          id?: string
          push_sent_at?: string | null
          result?: Database["public"]["Enums"]["ticket_result"]
          status?: Database["public"]["Enums"]["content_status"]
          ticket_date?: string | null
          tier?: Database["public"]["Enums"]["content_tier"]
          title?: string
          total_odds?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      tips: {
        Row: {
          ai_prediction: string | null
          away_team: string
          category: string | null
          confidence: number | null
          created_at_ts: string
          created_by: string | null
          final_result: string | null
          home_team: string
          id: string
          league: string
          match_date: string | null
          match_id: string | null
          match_time: string | null
          odds: number
          prediction: string
          push_sent_at: string | null
          result: Database["public"]["Enums"]["ticket_result"] | null
          status: Database["public"]["Enums"]["content_status"]
          tier: Database["public"]["Enums"]["content_tier"]
          tip_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_prediction?: string | null
          away_team: string
          category?: string | null
          confidence?: number | null
          created_at_ts?: string
          created_by?: string | null
          final_result?: string | null
          home_team: string
          id?: string
          league: string
          match_date?: string | null
          match_id?: string | null
          match_time?: string | null
          odds?: number
          prediction: string
          push_sent_at?: string | null
          result?: Database["public"]["Enums"]["ticket_result"] | null
          status?: Database["public"]["Enums"]["content_status"]
          tier?: Database["public"]["Enums"]["content_tier"]
          tip_date?: string | null
          updated_at?: string
        }
        Update: {
          ai_prediction?: string | null
          away_team?: string
          category?: string | null
          confidence?: number | null
          created_at_ts?: string
          created_by?: string | null
          final_result?: string | null
          home_team?: string
          id?: string
          league?: string
          match_date?: string | null
          match_id?: string | null
          match_time?: string | null
          odds?: number
          prediction?: string
          push_sent_at?: string | null
          result?: Database["public"]["Enums"]["ticket_result"] | null
          status?: Database["public"]["Enums"]["content_status"]
          tier?: Database["public"]["Enums"]["content_tier"]
          tip_date?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      user_favorite_leagues: {
        Row: {
          created_at: string | null
          id: string
          league: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          league: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          league?: string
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
      user_subscriptions: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          plan: string
          purchase_email_sent_at: string | null
          status: string | null
          subscription_source: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          plan?: string
          purchase_email_sent_at?: string | null
          status?: string | null
          subscription_source?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          plan?: string
          purchase_email_sent_at?: string | null
          status?: string | null
          subscription_source?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_unlocks: {
        Row: {
          content_id: string
          content_type: string
          created_at: string
          id: string
          unlocked_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content_id: string
          content_type: string
          created_at?: string
          id?: string
          unlocked_date?: string
          user_id: string
        }
        Update: {
          content_id?: string
          content_type?: string
          created_at?: string
          id?: string
          unlocked_date?: string
          user_id?: string
        }
        Relationships: []
      }
      users_push_tokens: {
        Row: {
          created_at: string | null
          id: string
          onesignal_player_id: string
          platform: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          onesignal_player_id: string
          platform?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          onesignal_player_id?: string
          platform?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      active_arena_season: {
        Row: {
          created_at: string | null
          ends_at: string | null
          id: string | null
          season_key: string | null
          starts_at: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      ai_accuracy_by_league: {
        Row: {
          accuracy: number | null
          league: string | null
          resolved_count: number | null
          won_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      ai_accuracy_by_market: {
        Row: {
          accuracy: number | null
          market: string | null
          resolved_count: number | null
          won_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      ai_prediction_leagues: {
        Row: {
          league: string | null
          matches_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      ai_prediction_stats: {
        Row: {
          lost: number | null
          pending: number | null
          won: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      ai_predictions_public: {
        Row: {
          analysis: string | null
          away_team: string | null
          away_win: number | null
          confidence: number | null
          created_at: string | null
          draw: number | null
          home_team: string | null
          home_win: number | null
          id: string | null
          is_live: boolean | null
          is_locked: boolean | null
          is_premium: boolean | null
          key_factors: string[] | null
          last_away_goals: number | null
          last_home_goals: number | null
          league: string | null
          match_date: string | null
          match_day: string | null
          match_id: string | null
          match_time: string | null
          match_timestamp: string | null
          predicted_score: string | null
          prediction: string | null
          result_status: string | null
          risk_level: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          analysis?: never
          away_team?: string | null
          away_win?: number | null
          confidence?: never
          created_at?: string | null
          draw?: number | null
          home_team?: string | null
          home_win?: number | null
          id?: string | null
          is_live?: boolean | null
          is_locked?: boolean | null
          is_premium?: boolean | null
          key_factors?: never
          last_away_goals?: number | null
          last_home_goals?: number | null
          league?: string | null
          match_date?: string | null
          match_day?: string | null
          match_id?: string | null
          match_time?: string | null
          match_timestamp?: string | null
          predicted_score?: never
          prediction?: never
          result_status?: string | null
          risk_level?: string | null
          updated_at?: string | null
        }
        Update: {
          analysis?: never
          away_team?: string | null
          away_win?: number | null
          confidence?: never
          created_at?: string | null
          draw?: number | null
          home_team?: string | null
          home_win?: number | null
          id?: string | null
          is_live?: boolean | null
          is_locked?: boolean | null
          is_premium?: boolean | null
          key_factors?: never
          last_away_goals?: number | null
          last_home_goals?: number | null
          league?: string | null
          match_date?: string | null
          match_day?: string | null
          match_id?: string | null
          match_time?: string | null
          match_timestamp?: string | null
          predicted_score?: never
          prediction?: never
          result_status?: string | null
          risk_level?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      ai_predictions_yesterday: {
        Row: {
          analysis: string | null
          away_team: string | null
          away_win: number | null
          confidence: number | null
          created_at: string | null
          draw: number | null
          home_team: string | null
          home_win: number | null
          id: string | null
          is_live: boolean | null
          is_locked: boolean | null
          is_premium: boolean | null
          key_factors: string[] | null
          league: string | null
          match_date: string | null
          match_day: string | null
          match_id: string | null
          match_time: string | null
          match_timestamp: string | null
          predicted_score: string | null
          prediction: string | null
          result_status: string | null
          risk_level: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          analysis?: string | null
          away_team?: string | null
          away_win?: number | null
          confidence?: number | null
          created_at?: string | null
          draw?: number | null
          home_team?: string | null
          home_win?: number | null
          id?: string | null
          is_live?: boolean | null
          is_locked?: boolean | null
          is_premium?: boolean | null
          key_factors?: string[] | null
          league?: string | null
          match_date?: string | null
          match_day?: string | null
          match_id?: string | null
          match_time?: string | null
          match_timestamp?: string | null
          predicted_score?: string | null
          prediction?: string | null
          result_status?: string | null
          risk_level?: string | null
          updated_at?: string | null
        }
        Update: {
          analysis?: string | null
          away_team?: string | null
          away_win?: number | null
          confidence?: number | null
          created_at?: string | null
          draw?: number | null
          home_team?: string | null
          home_win?: number | null
          id?: string | null
          is_live?: boolean | null
          is_locked?: boolean | null
          is_premium?: boolean | null
          key_factors?: string[] | null
          league?: string | null
          match_date?: string | null
          match_day?: string | null
          match_id?: string | null
          match_time?: string | null
          match_timestamp?: string | null
          predicted_score?: string | null
          prediction?: string | null
          result_status?: string | null
          risk_level?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      dashboard_results: {
        Row: {
          created_at: string | null
          id: string | null
          result: Database["public"]["Enums"]["ticket_result"] | null
          source: string | null
          status: Database["public"]["Enums"]["content_status"] | null
          tier: Database["public"]["Enums"]["content_tier"] | null
        }
        ComputedFields: never
        Relationships: []
      }
      stats_by_tier: {
        Row: {
          accuracy: number | null
          tier: Database["public"]["Enums"]["content_tier"] | null
        }
        ComputedFields: never
        Relationships: []
      }
      stats_global: {
        Row: {
          win_rate: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      ticket_accuracy_by_tier: {
        Row: {
          accuracy: number | null
          tier: Database["public"]["Enums"]["content_tier"] | null
        }
        ComputedFields: never
        Relationships: []
      }
      tickets_public: {
        Row: {
          ai_analysis: string | null
          category: string | null
          created_at_ts: string | null
          created_by: string | null
          description: string | null
          id: string | null
          result: Database["public"]["Enums"]["ticket_result"] | null
          status: Database["public"]["Enums"]["content_status"] | null
          ticket_date: string | null
          tier: Database["public"]["Enums"]["content_tier"] | null
          title: string | null
          total_odds: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          ai_analysis?: never
          category?: string | null
          created_at_ts?: string | null
          created_by?: string | null
          description?: string | null
          id?: string | null
          result?: Database["public"]["Enums"]["ticket_result"] | null
          status?: Database["public"]["Enums"]["content_status"] | null
          ticket_date?: string | null
          tier?: Database["public"]["Enums"]["content_tier"] | null
          title?: string | null
          total_odds?: number | null
          updated_at?: string | null
        }
        Update: {
          ai_analysis?: never
          category?: string | null
          created_at_ts?: string | null
          created_by?: string | null
          description?: string | null
          id?: string | null
          result?: Database["public"]["Enums"]["ticket_result"] | null
          status?: Database["public"]["Enums"]["content_status"] | null
          ticket_date?: string | null
          tier?: Database["public"]["Enums"]["content_tier"] | null
          title?: string | null
          total_odds?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      tip_accuracy_by_tier: {
        Row: {
          accuracy: number | null
          tier: Database["public"]["Enums"]["content_tier"] | null
        }
        ComputedFields: never
        Relationships: []
      }
      tip_count_by_tier: {
        Row: {
          tier: Database["public"]["Enums"]["content_tier"] | null
          total: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      tips_public: {
        Row: {
          ai_prediction: string | null
          away_team: string | null
          category: string | null
          confidence: number | null
          created_at_ts: string | null
          created_by: string | null
          home_team: string | null
          id: string | null
          league: string | null
          odds: number | null
          prediction: string | null
          result: Database["public"]["Enums"]["ticket_result"] | null
          status: Database["public"]["Enums"]["content_status"] | null
          tier: Database["public"]["Enums"]["content_tier"] | null
          tip_date: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          ai_prediction?: never
          away_team?: string | null
          category?: string | null
          confidence?: never
          created_at_ts?: string | null
          created_by?: string | null
          home_team?: string | null
          id?: string | null
          league?: string | null
          odds?: number | null
          prediction?: never
          result?: Database["public"]["Enums"]["ticket_result"] | null
          status?: Database["public"]["Enums"]["content_status"] | null
          tier?: Database["public"]["Enums"]["content_tier"] | null
          tip_date?: string | null
          updated_at?: string | null
        }
        Update: {
          ai_prediction?: never
          away_team?: string | null
          category?: string | null
          confidence?: never
          created_at_ts?: string | null
          created_by?: string | null
          home_team?: string | null
          id?: string | null
          league?: string | null
          odds?: number | null
          prediction?: never
          result?: Database["public"]["Enums"]["ticket_result"] | null
          status?: Database["public"]["Enums"]["content_status"] | null
          tier?: Database["public"]["Enums"]["content_tier"] | null
          tip_date?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      claim_daily_reward: { Args: Record<PropertyKey, never>; Returns: Json }
      create_monthly_arena_season: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      ensure_arena_user_stats: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      get_daily_reward_status: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      insert_arena_prediction: {
        Args: { p_market_type: string; p_match_id: string; p_selection: string }
        Returns: undefined
      }
      resolve_arena_match: { Args: { p_match_id: string }; Returns: undefined }
      submit_app_rating: {
        Args: { p_feedback?: string; p_stars: number }
        Returns: Json
      }
      user_has_min_plan: { Args: { required_plan: string }; Returns: boolean }
      v7_verify_token: { Args: { p_token: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      content_status: "draft" | "published"
      content_tier: "free" | "daily" | "exclusive" | "premium"
      ticket_result: "pending" | "won" | "lost"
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
      app_role: ["admin", "moderator", "user"],
      content_status: ["draft", "published"],
      content_tier: ["free", "daily", "exclusive", "premium"],
      ticket_result: ["pending", "won", "lost"],
    },
  },
} as const
