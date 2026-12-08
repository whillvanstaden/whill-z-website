(() => {
  const buttons = [...document.querySelectorAll('.awareness-toggle')];
  const versions = new WeakMap();
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function set(button, open) {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const version = (versions.get(panel) || 0) + 1;
    versions.set(panel, version);
    const height = panel.hidden ? 0 : panel.getBoundingClientRect().height;
    panel.getAnimations().forEach(animation => animation.cancel());
    button.setAttribute('aria-expanded', String(open));
    button.querySelector('span').textContent = open ? '−' : '+';
    panel.hidden = false;
    const target = open ? panel.scrollHeight : 0;
    if (reduced()) { panel.hidden = !open; return; }
    const animation = panel.animate([{ height: height + 'px', opacity: height ? 1 : 0 }, { height: target + 'px', opacity: open ? 1 : 0 }], { duration: 180, easing: 'ease-out' });
    animation.finished.then(() => { if (versions.get(panel) === version) panel.hidden = !open; }).catch(() => {});
  }
  function open(button) {
    buttons.forEach(other => { if (other !== button && other.getAttribute('aria-expanded') === 'true') set(other, false); });
    set(button, true);
  }
  buttons.forEach(button => button.addEventListener('click', () => button.getAttribute('aria-expanded') === 'true' ? set(button, false) : open(button)));
  document.querySelectorAll('[data-open-directory]').forEach(link => link.addEventListener('click', () => {
    const button = document.getElementById('awareness-toggle-7');
    open(button); button.focus();
  }));
  if (location.hash === '#recovery-directory') open(document.getElementById('awareness-toggle-7'));
})();
