import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Return null client if not configured (use local data instead)
export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

// Admin auth helpers
export const signInAdmin = async (email, password) => {
  if (!supabase) return { error: { message: 'Supabase not configured' } }
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) return { error }
  // Check admin role in user metadata
  const role = data.user?.user_metadata?.role
  if (role !== 'admin') {
    await supabase.auth.signOut()
    return { error: { message: 'Access denied. Admin role required.' } }
  }
  return { data }
}

export const signOutAdmin = async () => {
  if (!supabase) return
  await supabase.auth.signOut()
}

export const getAdminSession = async () => {
  if (!supabase) return null
  const { data } = await supabase.auth.getSession()
  const user = data?.session?.user
  if (!user) return null
  if (user.user_metadata?.role !== 'admin') return null
  return data.session
}

// Score submission - validated on insert
export const submitScore = async (payload) => {
  if (!supabase) {
    // Local mode - return mock success
    return { data: { id: Date.now(), ...payload }, error: null }
  }
  // Validate score ranges before submission
  const { quiz_score, game_score } = payload
  if (quiz_score < 0 || quiz_score > 100 || game_score < 0 || game_score > 100) {
    return { error: { message: 'Invalid score range' } }
  }
  const total_score = quiz_score + game_score
  return supabase.from('leaderboard').insert([{ ...payload, total_score }]).select().single()
}

// Fetch leaderboard
export const fetchLeaderboard = async (filters = {}) => {
  if (!supabase) return { data: null, error: null }
  let query = supabase
    .from('leaderboard')
    .select('*')
    .order('total_score', { ascending: false })
    .limit(50)
  if (filters.grade_id) query = query.eq('grade_id', filters.grade_id)
  if (filters.subject_id) query = query.eq('subject_id', filters.subject_id)
  if (filters.topic_id) query = query.eq('topic_id', filters.topic_id)
  return query
}
