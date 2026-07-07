function escapeHtml(str) {
  if (typeof str !== 'string') return str;
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function sanitize(obj, fields) {
  const out = {};
  for (const key of Object.keys(obj)) {
    if (fields.length === 0 || fields.includes(key)) {
      out[key] = typeof obj[key] === 'string' ? obj[key].trim() : obj[key];
    }
  }
  return out;
}

module.exports = { escapeHtml, sanitize };
