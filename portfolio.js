// БЭМ JavaScript для портфолио страницы

// Блок фильтрации портфолио
class PortfolioFilter {
    constructor() {
        this.init();
    }

    init() {
        this.setupFilterButtons();
        this.setupPortfolioItems();
    }

    setupFilterButtons() {
        const filterButtons = document.querySelectorAll('.portfolio-filter__button');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Убираем активный класс со всех кнопок
                filterButtons.forEach(btn => btn.classList.remove('portfolio-filter__button--active'));
                // Добавляем активный класс к нажатой кнопке
                button.classList.add('portfolio-filter__button--active');
                
                // Получаем категорию для фильтрации
                const filter = button.getAttribute('data-filter');
                this.filterPortfolioItems(filter);
            });
        });
    }

    setupPortfolioItems() {
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        
        portfolioItems.forEach(item => {
            const button = item.querySelector('.portfolio-item__button');
            if (button) {
                button.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showProjectDetails(item);
                });
            }
        });
    }

    filterPortfolioItems(filter) {
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        
        portfolioItems.forEach(item => {
            const category = item.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                item.style.display = 'block';
                item.style.animation = 'fadeInUp 0.5s ease-out';
            } else {
                item.style.display = 'none';
            }
        });
    }

    showProjectDetails(item) {
        const title = item.querySelector('.portfolio-item__title').textContent;
        const description = item.querySelector('.portfolio-item__description').textContent;
        const tags = Array.from(item.querySelectorAll('.portfolio-item__tag')).map(tag => tag.textContent);
        
        // Создаем модальное окно с деталями проекта
        const modal = this.createProjectModal(title, description, tags);
        document.body.appendChild(modal);
        
        // Анимация появления
        setTimeout(() => {
            modal.classList.add('modal--show');
        }, 10);
    }

    createProjectModal(title, description, tags) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal__overlay"></div>
            <div class="modal__content modal__content--large">
                <div class="modal__header">
                    <h3 class="modal__title">${title}</h3>
                    <button class="modal__close">&times;</button>
                </div>
                <div class="modal__body">
                    <div class="project-details">
                        <div class="project-details__image">
                            <div class="project-details__placeholder">Изображение проекта</div>
                        </div>
                        <div class="project-details__content">
                            <p class="project-details__description">${description}</p>
                            <div class="project-details__tags">
                                <h4 class="project-details__tags-title">Технологии:</h4>
                                <div class="project-details__tags-list">
                                    ${tags.map(tag => `<span class="project-details__tag">${tag}</span>`).join('')}
                                </div>
                            </div>
                            <div class="project-details__features">
                                <h4 class="project-details__features-title">Особенности проекта:</h4>
                                <ul class="project-details__features-list">
                                    <li>Адаптивный дизайн</li>
                                    <li>Оптимизация производительности</li>
                                    <li>SEO-оптимизация</li>
                                    <li>Кроссбраузерная совместимость</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal__footer">
                    <button class="modal__button modal__button--primary">Посмотреть проект</button>
                    <button class="modal__button modal__button--secondary">Закрыть</button>
                </div>
            </div>
        `;
        
        // Добавляем стили для модального окна проекта
        this.addProjectModalStyles();
        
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
            // Здесь можно добавить переход к проекту
            console.log('Переход к проекту:', title);
        });
        
        return modal;
    }

    addProjectModalStyles() {
        if (document.getElementById('project-modal-styles')) return;
        
        const styles = document.createElement('style');
        styles.id = 'project-modal-styles';
        styles.textContent = `
            .modal__content--large {
                max-width: 800px;
            }
            
            .project-details {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 2rem;
            }
            
            .project-details__image {
                background-color: #f8f9fa;
                border-radius: 8px;
                height: 200px;
                display: flex;
                align-items: center;
                justify-content: center;
                border: 2px dashed #ddd;
            }
            
            .project-details__placeholder {
                color: #666;
                font-size: 1.1rem;
            }
            
            .project-details__description {
                margin-bottom: 1.5rem;
                line-height: 1.6;
            }
            
            .project-details__tags-title,
            .project-details__features-title {
                font-size: 1rem;
                margin-bottom: 0.5rem;
                color: #2c3e50;
            }
            
            .project-details__tags-list {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                margin-bottom: 1.5rem;
            }
            
            .project-details__tag {
                background-color: #3498db;
                color: white;
                padding: 0.25rem 0.75rem;
                border-radius: 15px;
                font-size: 0.9rem;
            }
            
            .project-details__features-list {
                list-style: none;
                padding: 0;
            }
            
            .project-details__features-list li {
                padding: 0.25rem 0;
                position: relative;
                padding-left: 1.5rem;
            }
            
            .project-details__features-list li:before {
                content: "✓";
                position: absolute;
                left: 0;
                color: #27ae60;
                font-weight: bold;
            }
            
            @media (max-width: 768px) {
                .project-details {
                    grid-template-columns: 1fr;
                }
            }
        `;
        
        document.head.appendChild(styles);
    }
}

// Блок анимаций для портфолио
class PortfolioAnimations {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupHoverEffects();
    }

    setupScrollAnimations() {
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

        // Наблюдаем за элементами портфолио
        const animatedElements = document.querySelectorAll('.portfolio-item, .statistic-item, .testimonial');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease-out';
            observer.observe(el);
        });
    }

    setupHoverEffects() {
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        
        portfolioItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'translateY(-5px)';
                item.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
            });
            
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'translateY(0)';
                item.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            });
        });
    }
}

// Блок счетчиков статистики
class StatisticsCounter {
    constructor() {
        this.init();
    }

    init() {
        this.setupCounters();
    }

    setupCounters() {
        const counters = document.querySelectorAll('.statistic-item__number');
        
        const observerOptions = {
            threshold: 0.5
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        counters.forEach(counter => {
            observer.observe(counter);
        });
    }

    animateCounter(element) {
        const target = parseInt(element.textContent.replace(/\D/g, ''));
        const suffix = element.textContent.replace(/\d/g, '');
        let current = 0;
        const increment = target / 50;
        const duration = 2000;
        const stepTime = duration / 50;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + suffix;
        }, stepTime);
    }
}

// Инициализация всех блоков при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioFilter();
    new PortfolioAnimations();
    new StatisticsCounter();
    
    console.log('Портфолио страница успешно инициализирована!');
});
