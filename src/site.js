{
  const kok = document.documentElement;
  const dugme = document.getElementById('tema');
  const renk = document.querySelector('meta[name=theme-color]');
  const uygula = () => {
    const gece = kok.dataset.tema === 'gece';
    dugme.setAttribute('aria-pressed', gece);
    dugme.title = gece ? 'Gündüz yap' : 'Gece yap';
    renk.content = gece ? '#1a2350' : '#9bd8ea';
  };
  dugme.addEventListener('click', () => {
    kok.dataset.tema = kok.dataset.tema === 'gece' ? 'gunduz' : 'gece';
    try { localStorage.setItem('tema', kok.dataset.tema); } catch {}
    uygula();
  });
  uygula();

  // Bir video başlayınca diğerleri dursun.
  const videolar = document.querySelectorAll('video');
  for (const v of videolar) v.addEventListener('play', () => { for (const d of videolar) if (d !== v) d.pause(); });
}
