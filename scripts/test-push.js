// scripts/test-push.js
// node scripts/test-push.js
require('dotenv').config({ path: '.env' });
const webpush = require('web-push');

webpush.setVapidDetails(
  process.env.VAPID_CONTACT_EMAIL ?? 'mailto:contact@example.fr',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY,
);

// Abonnement à tester : copie-le depuis Supabase dans .env.test-push.json (ignoré par git)
// format : { "endpoint": "...", "keys": { "p256dh": "...", "auth": "..." } }
const subscription = JSON.parse(require('fs').readFileSync('.env.test-push.json', 'utf8'));

const payload = JSON.stringify({
  title: "Test Sauve Mie",
  body: "Notification de test",
  url: "/boulanger"
});

webpush.sendNotification(subscription, payload)
  .then(res => console.log('✅ Envoyé:', res.statusCode))
  .catch(err => console.error('❌ Erreur:', err.statusCode, err.body));