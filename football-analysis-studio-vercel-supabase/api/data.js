const { createClient } = require('@supabase/supabase-js');

const EMPTY_DATA = { projects: [], players: [], clips: [], cards: [] };

function database() {
  const url = process.env.https://aawhyedjmyebspozreub.supabase.co;
  const serviceRoleKey = process.env.sb_secret_AH3B5Hc820teI09MJShyhA_h_vwJoXz;
  if (!url || !serviceRoleKey) throw new Error('As variáveis SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY precisam estar configuradas.');
  return createClient(url, serviceRoleKey, { auth: { persistSession: false, autoRefreshToken: false } });
}

function sanitize(data = {}) {
  return {
    projects: Array.isArray(data.projects) ? data.projects : [],
    players: Array.isArray(data.players) ? data.players : [],
    clips: Array.isArray(data.clips) ? data.clips : [],
    cards: Array.isArray(data.cards) ? data.cards : []
  };
}

module.exports = async (request, response) => {
  response.setHeader('Cache-Control', 'no-store');
  try {
    const supabase = database();

    if (request.method === 'GET') {
      const { data, error } = await supabase.from('app_state').select('data').eq('id', 'default').maybeSingle();
      if (error) throw error;
      return response.status(200).json(sanitize(data?.data || EMPTY_DATA));
    }

    if (request.method === 'PUT') {
      const payload = sanitize(request.body);
      const { error } = await supabase.from('app_state').upsert(
        { id: 'default', data: payload, updated_at: new Date().toISOString() },
        { onConflict: 'id' }
      );
      if (error) throw error;
      return response.status(200).json({ ok: true, updatedAt: new Date().toISOString() });
    }

    response.setHeader('Allow', 'GET, PUT');
    return response.status(405).json({ error: 'Método não permitido' });
  } catch (error) {
    console.error('Supabase API error:', error.message);
    return response.status(500).json({ error: 'Não foi possível acessar o banco de dados.' });
  }
};
