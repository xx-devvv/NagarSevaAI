// ============================================
// NagarSeva - Configuration
// ============================================

export const config = {
  // API
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || '/api',

  // Firebase (optional)
  FIREBASE: {
    API_KEY: import.meta.env.VITE_FIREBASE_API_KEY || '',
    AUTH_DOMAIN: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
    PROJECT_ID: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
    STORAGE_BUCKET: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
    MESSAGING_SENDER_ID: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
    APP_ID: import.meta.env.VITE_FIREBASE_APP_ID || '',
  },

  // Gemini (optional)
  GEMINI_API_KEY: import.meta.env.VITE_GEMINI_API_KEY || '',

  // Google Maps (optional)
  GOOGLE_MAPS_API_KEY: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',

  // Features
  IS_DEMO: !import.meta.env.VITE_FIREBASE_API_KEY,
  USE_FIREBASE: !!import.meta.env.VITE_FIREBASE_API_KEY,

  // App
  APP_NAME: 'NagarSeva AI',
  APP_TAGLINE: 'Making Every Street Safer',
};
