// Fixed event names only. Never include contact details or form content.
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  const path = link.pathname.replace(/\.html$/, '');
  let goal;
  if (link.protocol === 'mailto:') goal = 'Email clicked';
  else if (path === '/contact') goal = link.search.includes('call=1') ? 'Consultation clicked' : 'Contact clicked';
  else if (path === '/bleckmann') goal = 'Case study clicked';
  else if (link.hostname.endsWith('serviflow.app')) goal = 'ServiFlow referral';
  else if (link.hostname.endsWith('sustentus.com')) goal = 'Sustentus referral';
  if (goal) window.plausible?.(goal);
});
const prices = document.getElementById('pricing');
if (prices && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      window.plausible?.('Pricing viewed');
    }
  }, {threshold: 0.25});
  observer.observe(prices);
}
