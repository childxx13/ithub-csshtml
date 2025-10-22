// БЭМ JavaScript - интерактивность для сайта

// Блок навигации
class Navigation {
    constructor() {
        this.init();
    }

    init() {
        this.setupSmoothScrolling();
        this.setupActiveLinks();
        this.setupMobileMenu();
    }

    // Плавная прокрутка к секциям
    setupSmoothScrolling() {
        const links = document.querySelectorAll('.header__link[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Подсветка активной ссылки при прокрутке
    setupActiveLinks() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.header__link[href^="#"]');
        
        window.addEventListener('scroll', () => {
            let current = '';
            const scrollPosition = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('header__link--active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('header__link--active');
                }
            });
        });
    }

    // Мобильное меню (для будущего расширения)
    setupMobileMenu() {
        // Здесь можно добавить функциональность мобильного меню
        console.log('Mobile menu setup ready');
    }
}

// Блок героя
class Hero {
    constructor() {
        this.init();
    }

    init() {
        this.setupButtonClick();
        this.setupAnimations();
    }

    setupButtonClick() {
        const button = document.querySelector('.hero__button');
        if (button) {
            button.addEventListener('click', () => {
                const aboutSection = document.getElementById('about');
                if (aboutSection) {
                    aboutSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }
    }

    setupAnimations() {
        // Анимация появления элементов при загрузке
        const heroContent = document.querySelector('.hero__content');
        if (heroContent) {
            heroContent.style.opacity = '0';
            heroContent.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                heroContent.style.transition = 'all 0.8s ease-out';
                heroContent.style.opacity = '1';
                heroContent.style.transform = 'translateY(0)';
            }, 100);
        }
    }
}

// Блок карточек услуг
class ServiceCards {
    constructor() {
        this.init();
    }

    init() {
        this.setupCardInteractions();
    }

    setupCardInteractions() {
        const cards = document.querySelectorAll('.service-card');
        
        cards.forEach(card => {
            const button = card.querySelector('.service-card__button');
            
            if (button) {
                button.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showCardDetails(card);
                });
            }
        });
    }

    showCardDetails(card) {
        const title = card.querySelector('.service-card__title').textContent;
        const text = card.querySelector('.service-card__text').textContent;
        
        // Создаем модальное окно
        const modal = this.createModal(title, text);
        document.body.appendChild(modal);
        
        // Анимация появления
        setTimeout(() => {
            modal.classList.add('modal--show');
        }, 10);
    }

    createModal(title, text) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal__overlay"></div>
            <div class="modal__content">
                <div class="modal__header">
                    <h3 class="modal__title">${title}</h3>
                    <button class="modal__close">&times;</button>
                </div>
                <div class="modal__body">
                    <p class="modal__text">${text}</p>
                    <p class="modal__additional">Для получения более подробной информации свяжитесь с нами через форму обратной связи.</p>
                </div>
                <div class="modal__footer">
                    <button class="modal__button modal__button--primary">Связаться с нами</button>
                    <button class="modal__button modal__button--secondary">Закрыть</button>
                </div>
            </div>
        `;
        
        // Добавляем стили для модального окна
        this.addModalStyles();
        
        // Обработчики событий
        const closeBtn = modal.querySelector('.modal__close');
        const secondaryBtn = modal.querySelector('.modal__button--secondary');
        const overlay = modal.querySelector('.modal__overlay');
        
        const closeModal = () => {
            modal.classList.remove('modal--show');
            setTimeout(() => {
                document.body.removeChild(modal);
            }, 300);
        };
        
        closeBtn.addEventListener('click', closeModal);
        secondaryBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', closeModal);
        
        const primaryBtn = modal.querySelector('.modal__button--primary');
        primaryBtn.addEventListener('click', () => {
            closeModal();
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
        
        return modal;
    }

    addModalStyles() {
        if (document.getElementById('modal-styles')) return;
        
        const styles = document.createElement('style');
        styles.id = 'modal-styles';
        styles.textContent = `
            .modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }
            
            .modal--show {
                opacity: 1;
                visibility: visible;
            }
            
            .modal__overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.5);
            }
            
            .modal__content {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background-color: white;
                border-radius: 10px;
                max-width: 500px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            }
            
            .modal__header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem;
                border-bottom: 1px solid #eee;
            }
            
            .modal__title {
                margin: 0;
                color: #2c3e50;
            }
            
            .modal__close {
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: #999;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .modal__close:hover {
                color: #333;
            }
            
            .modal__body {
                padding: 1.5rem;
            }
            
            .modal__text {
                margin-bottom: 1rem;
                line-height: 1.6;
            }
            
            .modal__additional {
                color: #666;
                font-style: italic;
            }
            
            .modal__footer {
                display: flex;
                gap: 1rem;
                padding: 1.5rem;
                border-top: 1px solid #eee;
                justify-content: flex-end;
            }
            
            .modal__button {
                padding: 0.8rem 1.5rem;
                border: none;
                border-radius: 5px;
                cursor: pointer;
                font-size: 1rem;
                transition: background-color 0.3s ease;
            }
            
            .modal__button--primary {
                background-color: #3498db;
                color: white;
            }
            
            .modal__button--primary:hover {
                background-color: #2980b9;
            }
            
            .modal__button--secondary {
                background-color: #95a5a6;
                color: white;
            }
            
            .modal__button--secondary:hover {
                background-color: #7f8c8d;
            }
        `;
        
        document.head.appendChild(styles);
    }
}

// Блок контактной формы
class ContactForm {
    constructor() {
        this.init();
    }

    init() {
        this.setupFormSubmission();
        this.setupFormValidation();
    }

    setupFormSubmission() {
        const form = document.querySelector('.contact__form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmission(form);
            });
        }
    }

    setupFormValidation() {
        const inputs = document.querySelectorAll('.contact__input, .contact__textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
            
            input.addEventListener('input', () => {
                this.clearFieldError(input);
            });
        });
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.getAttribute('name');
        let isValid = true;
        let errorMessage = '';

        // Очищаем предыдущие ошибки
        this.clearFieldError(field);

        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'Это поле обязательно для заполнения';
        } else if (fieldName === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Введите корректный email адрес';
            }
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    showFieldError(field, message) {
        field.classList.add('contact__input--error');
        
        const errorElement = document.createElement('div');
        errorElement.className = 'contact__error';
        errorElement.textContent = message;
        errorElement.style.color = '#e74c3c';
        errorElement.style.fontSize = '0.9rem';
        errorElement.style.marginTop = '0.25rem';
        
        field.parentNode.appendChild(errorElement);
    }

    clearFieldError(field) {
        field.classList.remove('contact__input--error');
        const errorElement = field.parentNode.querySelector('.contact__error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    handleFormSubmission(form) {
        const formData = new FormData(form);
        const inputs = form.querySelectorAll('.contact__input, .contact__textarea');
        let isFormValid = true;

        // Валидация всех полей
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            this.showSuccessMessage();
            form.reset();
        } else {
            this.showErrorMessage();
        }
    }

    showSuccessMessage() {
        this.showNotification('Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.', 'success');
    }

    showErrorMessage() {
        this.showNotification('Пожалуйста, исправьте ошибки в форме.', 'error');
    }

    showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.textContent = message;
        
        // Стили для уведомления
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '1rem 1.5rem',
            borderRadius: '5px',
            color: 'white',
            fontWeight: 'bold',
            zIndex: '10001',
            maxWidth: '400px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease'
        });

        if (type === 'success') {
            notification.style.backgroundColor = '#27ae60';
        } else {
            notification.style.backgroundColor = '#e74c3c';
        }

        document.body.appendChild(notification);

        // Анимация появления
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);

        // Автоматическое скрытие
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }
}

// Блок анимаций при прокрутке
class ScrollAnimations {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollObserver();
    }

    setupScrollObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Наблюдаем за элементами для анимации
        const animatedElements = document.querySelectorAll('.about__feature, .service-card, .contact__info, .contact__form');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease-out';
            observer.observe(el);
        });

        // Добавляем CSS для анимации
        const style = document.createElement('style');
        style.textContent = `
            .animate-in {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
            
            .contact__input--error {
                border-color: #e74c3c !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Инициализация всех блоков при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new Navigation();
    new Hero();
    new ServiceCards();
    new ContactForm();
    new ScrollAnimations();
    
    console.log('БЭМ сайт успешно инициализирован!');
});

// Обработка ошибок
window.addEventListener('error', (e) => {
    console.error('Ошибка на странице:', e.error);
});

// Экспорт для возможного использования в других модулях
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Navigation, Hero, ServiceCards, ContactForm, ScrollAnimations };
}
