import { supabase } from './supabase';
import type { Database } from './database.types';

type Skill = Database['public']['Tables']['skills']['Row'];
type SkillInsert = Database['public']['Tables']['skills']['Insert'];
type SkillRequest = Database['public']['Tables']['skill_requests']['Row'];
type SkillRequestInsert = Database['public']['Tables']['skill_requests']['Insert'];
type SkillRequestUpdate = Database['public']['Tables']['skill_requests']['Update'];

export const skillService = {
  async getAllSkills(): Promise<Skill[]> {
    const { data, error } = await supabase
      .from('skills')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async addSkill(skill: SkillInsert): Promise<Skill> {
    const { data, error } = await supabase
      .from('skills')
      .insert(skill)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getSkillRequests(skillId: string): Promise<SkillRequest[]> {
    const { data, error } = await supabase
      .from('skill_requests')
      .select('*')
      .eq('skill_id', skillId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getAllRequests(): Promise<SkillRequest[]> {
    const { data, error } = await supabase
      .from('skill_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async createRequest(request: SkillRequestInsert): Promise<SkillRequest> {
    const { data, error } = await supabase
      .from('skill_requests')
      .insert(request)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateRequestStatus(
    requestId: string,
    status: 'pending' | 'accepted' | 'declined'
  ): Promise<SkillRequest> {
    const update: SkillRequestUpdate = {
      status,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from('skill_requests')
      .update(update)
      .eq('id', requestId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};
