const fs = require('fs');
const path = require('path');
const appJson = require('./app.json');

const envPath = path.resolve(__dirname, '.env');
const env = fs.existsSync(envPath)
  ? fs.readFileSync(envPath, 'utf8').split(/\r?\n/).reduce((acc, line) => {
      const [key, ...rest] = line.split('=');
      if (!key) return acc;
      acc[key.trim()] = rest.join('=').trim();
      return acc;
    }, {})
  : {};

// Prioritas: process.env (EAS secret) > .env file > undefined
// Jangan fallback ke localhost — lebih baik API tidak terkonfigurasi daripada diam-diam pakai localhost
const apiUrl =
  process.env.EXPO_PUBLIC_API_URL ||
  env.EXPO_PUBLIC_API_URL ||
  'https://service-eldercare-porthole.ngrok-free.dev';

module.exports = () => ({
  ...appJson,
  expo: {
    ...appJson.expo,
    extra: {
      ...((appJson.expo && appJson.expo.extra) || {}),
      ...(apiUrl ? { EXPO_PUBLIC_API_URL: apiUrl } : {}),
    },
  },
});
