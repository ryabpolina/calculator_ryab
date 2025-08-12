export class ThemeHandler {
    constructor() {
        this.themeToggle = document.querySelector('.theme-toggle');
        this.currentTheme = 'light';
        
        // Загрузка сохраненной темы
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            document.documentElement.setAttribute('data-theme', savedTheme);
            this.currentTheme = savedTheme;
            this.updateThemeButton();
        }
        
        // Обработчик переключения темы
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
    }
    
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        localStorage.setItem('theme', this.currentTheme);
        this.updateThemeButton();
    }
    
    updateThemeButton() {
        this.themeToggle.textContent = this.currentTheme === 'light' ? '🌞' : '🌙';
    }
}