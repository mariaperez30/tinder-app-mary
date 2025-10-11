import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  private supabase: SupabaseClient;
  private bucket = 'profile-media'; //  bucket

  constructor() {
    this.supabase = createClient(
      'https://uyyddsjufsfeanobxnqb.supabase.co',
     'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV5eWRkc2p1ZnNmZWFub2J4bnFiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAxMjcxNTgsImV4cCI6MjA3NTcwMzE1OH0.dAqDkV0h2PqoqeWz56qVm8umCKRj0pwcKnqb9sjDqr0'
    );
  }

  async uploadImage(file: File, userId: string): Promise<string> {
  const filePath = `${userId}/${Date.now()}_${file.name}`;
  const { data, error } = await this.supabase.storage
    .from(this.bucket)
    .upload(filePath, file);

  if (error) throw error;

  
  const { data: publicUrlData } = this.supabase.storage.from(this.bucket).getPublicUrl(filePath);
  return publicUrlData.publicUrl;
}
}
