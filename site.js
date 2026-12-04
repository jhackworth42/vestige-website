const SITE_CONFIG = Object.freeze({
  supportEmail: 'jop.hackworth@gmail.com',
});

document.querySelectorAll('[data-support-email]').forEach((placeholder) => {
  const link = document.createElement('a');
  link.href = 'mailto:' + SITE_CONFIG.supportEmail;
  link.textContent = SITE_CONFIG.supportEmail;
  placeholder.replaceWith(link);
});
