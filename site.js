const root = document.documentElement;
const theme = document.querySelector('#theme');
const menu = document.querySelector('#menu');
const pages = document.querySelector('#pages');

function applyTheme(value) {
  root.dataset.theme = value;
  theme.textContent = value === 'dark' ? '☾' : '☼';
  theme.setAttribute('aria-pressed', String(value === 'dark'));
}

let preference;
try {
  preference = localStorage.getItem('theme');
} catch { /* Storage may be disabled. */ }
applyTheme(preference || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
theme.hidden = false;
theme.onclick = () => {
  applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch { /* Keep the selection for this page. */ }
};

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? '×' : '☰';
  pages.classList.toggle('open', open);
}

root.classList.add('interactive');
menu.hidden = false;
menu.onclick = () => {
  const open = !pages.classList.contains('open');
  setMenu(open);
  if (open) pages.querySelector('a').focus();
};
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && pages.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('header')) setMenu(false);
});
matchMedia('(max-width: 860px)').addEventListener('change', () => setMenu(false));
