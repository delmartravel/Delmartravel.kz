// Shared page script entry point. Search functionality will be added later.
// OpenAI Ads WhatsApp Click Tracker
document.addEventListener('click', function (e) {
  const link = e.target.closest('a');
  if (link && link.href && (link.href.includes('wa.me') || link.href.includes('whatsapp.com'))) {
    if (typeof oaiq === 'function') {
      oaiq('measure', 'lead_created', { type: 'customer_action' });
    }
  }
});
