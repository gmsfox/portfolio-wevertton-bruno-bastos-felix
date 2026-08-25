// Funcionalidades compartilhadas: tema, menu responsivo e formulário.
document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const themeToggle = document.querySelector('.theme-toggle');
    const menuToggle = document.querySelector('.menu-toggle');
    const mainMenu = document.querySelector('.main-nav');

    // Recupera a preferência visual enquanto o visitante navega entre páginas.
    if (localStorage.getItem('portfolio-theme') === 'dark') body.classList.add('dark-theme');
    const updateThemeButton = () => {
        if (!themeToggle) return;
        const darkMode = body.classList.contains('dark-theme');
        themeToggle.textContent = darkMode ? '☾' : '☼';
        themeToggle.setAttribute('aria-label', darkMode ? 'Ativar tema claro' : 'Ativar tema escuro');
    };
    updateThemeButton();
    themeToggle?.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        localStorage.setItem('portfolio-theme', body.classList.contains('dark-theme') ? 'dark' : 'light');
        updateThemeButton();
    });

    // Abre e fecha a navegação em telas pequenas.
    menuToggle?.addEventListener('click', () => {
        const isOpen = mainMenu.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    mainMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
        mainMenu.classList.remove('open');
        menuToggle?.setAttribute('aria-expanded', 'false');
    }));

    // Identifica a página atual para destacar o link correspondente.
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach((link) => {
        if (link.getAttribute('href') === currentPage) link.classList.add('active');
    });

    const contactForm = document.querySelector('#contact-form');
    if (!contactForm) return;
    const fields = {
        name: { input: document.querySelector('#name'), error: document.querySelector('#name-error'), message: 'Por favor, informe seu nome.' },
        email: { input: document.querySelector('#email'), error: document.querySelector('#email-error') },
        message: { input: document.querySelector('#message'), error: document.querySelector('#message-error'), message: 'Por favor, escreva uma mensagem.' }
    };
    const clearFieldErrors = () => Object.values(fields).forEach((field) => { field.error.textContent = ''; field.input.closest('.field').classList.remove('invalid'); });
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        clearFieldErrors();
        let valid = true;
        if (!fields.name.input.value.trim()) { fields.name.error.textContent = fields.name.message; fields.name.input.closest('.field').classList.add('invalid'); valid = false; }
        if (!fields.email.input.value.trim()) { fields.email.error.textContent = 'Por favor, informe seu e-mail.'; fields.email.input.closest('.field').classList.add('invalid'); valid = false; }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.input.value.trim())) { fields.email.error.textContent = 'Informe um e-mail válido.'; fields.email.input.closest('.field').classList.add('invalid'); valid = false; }
        if (!fields.message.input.value.trim()) { fields.message.error.textContent = fields.message.message; fields.message.input.closest('.field').classList.add('invalid'); valid = false; }
        const feedback = document.querySelector('#form-feedback');
        if (!valid) { feedback.textContent = ''; return; }
        feedback.textContent = 'Mensagem enviada com sucesso!';
        contactForm.reset();
    });
});
