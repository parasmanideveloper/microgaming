'use strict';

document.documentElement.classList.add('js');
const hindi = document.documentElement.lang === 'hi';

// Keep the extracted ZIP navigable even when opened without a web server.
if (location.protocol === 'file:') {
  document.querySelectorAll('a').forEach(link => {
    const url = new URL(link.href);
    if (url.protocol === 'file:' && url.pathname.endsWith('/')) {
      url.pathname += 'index.html';
      link.href = url.href;
    }
  });
}

const burger = document.querySelector('.burger');
const navigation = document.querySelector('#navigation');
function setMenu(open) {
  burger.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
}
burger.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
document.addEventListener('click', event => {
  if (!burger.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    burger.focus();
  }
});
window.matchMedia('(max-width: 980px)').addEventListener('change', () => setMenu(false));

const steps = [...document.querySelectorAll('.step button')];
const demo = document.getElementById('demo');
function preview(active) {
  for (const step of steps) {
    step.setAttribute('aria-expanded', String(step === active));
    document.getElementById(step.getAttribute('aria-controls')).hidden = step !== active;
  }
  demo.src = active.dataset.image;
  demo.alt = active.querySelector('.step-label').textContent;
}
if (steps.length) {
  preview(steps[0]);
  steps.forEach(step => step.addEventListener('click', () => preview(step)));
}

for (const button of document.querySelectorAll('.mode-cover')) {
  const dialog = document.getElementById(button.getAttribute('aria-controls'));
  button.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right ||
        event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
}

const contents = [...document.querySelectorAll('aside nav a')];
if (contents.length) {
  const targets = contents.map(link => document.querySelector(link.hash));
  function updateContents() {
    const bottom = Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight;
    let active = 0;
    targets.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= window.innerHeight * .32 || bottom) active = index;
    });
    contents.forEach((link, index) => {
      if (active === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  updateContents();
  window.addEventListener('scroll', updateContents, {passive: true});
  window.addEventListener('resize', updateContents);
}

const copy = document.querySelector('[data-copy]');
if (copy) {
  const status = document.querySelector('.copy-status');
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      status.textContent = hindi ? 'ईमेल पता कॉपी हो गया' : 'Email address copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector('.contact .email'));
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = hindi ? 'चुना हुआ ईमेल पता कॉपी करें' : 'Copy the selected email address';
    }
  });
}
