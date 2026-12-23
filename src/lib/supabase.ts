import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { CharanState, SupabaseConfig } from '../types';

export function buildSupabaseClient(config: SupabaseConfig): SupabaseClient | null {
  if (!config.url.trim() || !config.anonKey.trim()) return null;
  try {
    return createClient(config.url.trim(), config.anonKey.trim(), {
      auth: { persistSession: false },
    });
  } catch {
    return null;
  }
}

export async function pushStateToSupabase(
  state: CharanState
): Promise<{ ok: boolean; error?: string; syncedAt?: string }> {
  const client = buildSupabaseClient(state.supabase);
  if (!client) return { ok: false, error: 'Missing Supabase URL or Anon Key.' };

  const syncedAt = new Date().toISOString();
  const payload = {
    ...state,
    supabase: { ...state.supabase, lastSyncedAt: syncedAt },
  };

  const { error } = await client.from('charan_os_state').upsert({
    id: 'default',
    user_name: state.userName,
    payload,
    updated_at: syncedAt,
  });

  if (error) return { ok: false, error: error.message };
  return { ok: true, syncedAt };
}

export async function pullStateFromSupabase(
  config: SupabaseConfig
): Promise<{ ok: boolean; data?: CharanState; error?: string }> {
  const client = buildSupabaseClient(config);
  if (!client) return { ok: false, error: 'Missing Supabase URL or Anon Key.' };

  const { data, error } = await client
    .from('charan_os_state')
    .select('payload, updated_at')
    .eq('id', 'default')
    .maybeSingle();

  if (error) return { ok: false, error: error.message };
  if (!data?.payload) return { ok: false, error: 'No cloud snapshot found yet. Push first.' };

  return {
    ok: true,
    data: {
      ...(data.payload as CharanState),
      supabase: {
        ...config,
        enabled: true,
        lastSyncedAt: data.updated_at || new Date().toISOString(),
      },
    },
  };
}
