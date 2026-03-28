/* Splash Screen */
function initSplashScreen() {
    const splashScreen = document.getElementById('splash-screen');
    
    if (splashScreen) {
        // Remove o splash screen após a animação completar (2.8s + 1s)
        setTimeout(() => {
            splashScreen.remove();
        }, 3800);
    }
}

const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

const DARK = 'dark-mode';
const LIGHT = 'light-mode';

function applyTheme(theme) {
    document.body.classList.remove(DARK, LIGHT);
    document.body.classList.add(theme);
    themeToggle.textContent = '';
    themeToggle.setAttribute('aria-label', theme === DARK ? 'Ativar modo claro' : 'Ativar modo escuro');
    themeToggle.classList.toggle('active', theme === DARK);
    localStorage.setItem('theme', theme);
}

function toggleTheme() {
    const current = document.body.classList.contains(DARK) ? DARK : LIGHT;
    const next = current === DARK ? LIGHT : DARK;
    applyTheme(next);
}

function initTheme() {
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === DARK || savedTheme === LIGHT) {
        applyTheme(savedTheme);
        return;
    }

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? DARK : LIGHT);
}

themeToggle.addEventListener('click', toggleTheme);
initTheme();
initSplashScreen();