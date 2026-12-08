// ==========================================
// BHAVA FASHION - SUPABASE CONFIGURATION
// ==========================================

window.BHAVA_SUPABASE_URL =
  "https://ndqswifjbxirhzcdxubg.supabase.co";

window.BHAVA_SUPABASE_ANON_KEY =
  "sb_publishable_Qg7OzaBUp1kceBCfIucVHw_aVgG_c3l";

// Configuration validation
window.BHAVA_SUPABASE_CONFIG_READY = Boolean(
  window.BHAVA_SUPABASE_URL &&
  window.BHAVA_SUPABASE_ANON_KEY &&
  window.BHAVA_SUPABASE_URL.startsWith("https://") &&
  window.BHAVA_SUPABASE_ANON_KEY.startsWith("sb_publishable_")
);

console.log(
  window.BHAVA_SUPABASE_CONFIG_READY
    ? "BHAVA FASHION: Supabase configuration loaded."
    : "BHAVA FASHION: Supabase configuration error."
);

