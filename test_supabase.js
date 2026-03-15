const SUPABASE_URL = 'https://mbxfwoboodmyrfslndri.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ieGZ3b2Jvb2RteXJmc2xuZHJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM1NjU4MTgsImV4cCI6MjA4OTE0MTgxOH0.P6KbrNFQWuJNebES-LaVv_V-P2SB_boSgBHeZeKBUGk';

async function test() {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/users`, {
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`
      }
    });
    const data = await response.json();
    console.log('Supabase test:', data.length === 0 ? '✅ Tables exist (empty)' : '❌ Unexpected data');
  } catch (error) {
    console.error('Supabase error:', error.message);
  }
}

test();