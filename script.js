document.addEventListener('DOMContentLoaded', function() {
    console.log('🎄 Deepseek Forever: New Year Glitch загружен!');
    
    // ===== 1. СОЗДАНИЕ НОВОГОДНЕЙ АТМОСФЕРЫ =====
    function createHolidayAtmosphere() {
        const bgAnimation = document.querySelector('.bg-animation');
        if (!bgAnimation) return;
        
        // Очищаем старый фон
        bgAnimation.innerHTML = '';
        
        // Создаём снежинки
        for (let i = 0; i < 80; i++) {
            const snowflake = document.createElement('div');
            snowflake.className = 'particle';
            
            const types = ['❄️', '✨', '⭐', '•'];
            const type = types[Math.floor(Math.random() * types.length)];
            const size = Math.random() * 20 + 10;
            const left = Math.random() * 100;
            const duration = 15 + Math.random() * 25;
            const delay = Math.random() * 20;
            const opacity = Math.random() * 0.6 + 0.3;
            
            snowflake.innerHTML = type;
            snowflake.style.cssText = `
                font-size: ${size}px;
                left: ${left}vw;
                top: -50px;
                animation-duration: ${duration}s;
                animation-delay: ${delay}s;
                opacity: ${opacity};
                color: ${Math.random() > 0.7 ? '#FFD700' : '#FFFFFF'};
                text-shadow: 0 0 10px currentColor;
                z-index: -1;
            `;
            
            bgAnimation.appendChild(snowflake);
        }
        
        // Создаём ёлочные игрушки (редкие)
        for (let i = 0; i < 15; i++) {
            const ornament = document.createElement('div');
            ornament.className = 'particle';
            
            const ornaments = ['🎄', '🎁', '🔔', '⭐', '🟢', '🔴', '🟡'];
            const ornamentType = ornaments[Math.floor(Math.random() * ornaments.length)];
            const size = Math.random() * 25 + 15;
            const left = Math.random() * 100;
            const duration = 25 + Math.random() * 35;
            const delay = Math.random() * 30;
            const opacity = Math.random() * 0.4 + 0.2;
            
            ornament.innerHTML = ornamentType;
            ornament.style.cssText = `
                font-size: ${size}px;
                left: ${left}vw;
                top: -100px;
                animation-duration: ${duration}s;
                animation-delay: ${delay}s;
                opacity: ${opacity};
                filter: drop-shadow(0 0 5px currentColor);
                z-index: -1;
            `;
            
            bgAnimation.appendChild(ornament);
        }
    }
    
    // ===== 2. ГЛИТЧ-ЭФФЕКТЫ ДЛЯ ЗАГОЛОВКОВ =====
    function initGlitchEffects() {
        const glitchElements = document.querySelectorAll('.glitch, h1, h2');
        
        setInterval(() => {
            glitchElements.forEach(element => {
                if (Math.random() > 0.8) {
                    // Случайный глитч
                    element.style.transform = `
                        translate(${Math.random() * 6 - 3}px, ${Math.random() * 6 - 3}px)
                    `;
                    
                    // Случайное свечение
                    const colors = ['#FFD700', '#FF8C00', '#DC143C', '#2E8B57'];
                    const randomColor = colors[Math.floor(Math.random() * colors.length)];
                    element.style.textShadow = `
                        0 0 10px ${randomColor},
                        0 0 20px ${randomColor},
                        0 0 30px ${randomColor}
                    `;
                    
                    // Возвращаем обратно через 100мс
                    setTimeout(() => {
                        element.style.transform = '';
                        element.style.textShadow = '';
                    }, 100);
                }
            });
        }, 3000);
    }
    
    // ===== 3. МИГАЮЩИЕ ГИРЛЯНДЫ НА КАРТОЧКАХ =====
    function initChristmasLights() {
        const cards = document.querySelectorAll('.feature-card, .lyric-card, .player-card, .video-card');
        
        setInterval(() => {
            cards.forEach(card => {
                if (Math.random() > 0.9) {
                    const colors = ['#FFD700', '#FF8C00', '#DC143C', '#2E8B57'];
                    const randomColor = colors[Math.floor(Math.random() * colors.length)];
                    
                    card.style.boxShadow = `0 0 30px ${randomColor}, 0 0 60px ${randomColor}40`;
                    card.style.borderColor = randomColor;
                    
                    setTimeout(() => {
                        card.style.boxShadow = '';
                        card.style.borderColor = '';
                    }, 500);
                }
            });
        }, 1500);
    }
    
    // ===== 4. ИНТЕРАКТИВНЫЕ КАРТОЧКИ ТЕКСТА =====
    function initLyricCards() {
        const lyricCards = document.querySelectorAll('.lyric-card');
        
        lyricCards.forEach(card => {
            // Клик для выделения
            card.addEventListener('click', function() {
                this.classList.toggle('selected');
                if (this.classList.contains('selected')) {
                    this.style.transform = 'scale(1.05)';
                    this.style.boxShadow = '0 15px 35px rgba(255, 215, 0, 0.3)';
                } else {
                    this.style.transform = '';
                    this.style.boxShadow = '';
                }
            });
            
            // Эффект при наведении
            card.addEventListener('mouseenter', function() {
                if (!this.classList.contains('selected')) {
                    this.style.transform = 'translateY(-8px)';
                    this.style.boxShadow = '0 12px 30px rgba(255, 215, 0, 0.2)';
                }
            });
            
            card.addEventListener('mouseleave', function() {
                if (!this.classList.contains('selected')) {
                    this.style.transform = '';
                    this.style.boxShadow = '';
                }
            });
        });
    }
    
    // ===== 5. ПРАЗДНИЧНЫЕ ЗВУКОВЫЕ ЭФФЕКТЫ =====
    function initSoundEffects() {
        const buttons = document.querySelectorAll('.nav-btn, .card-btn, .download-btn');
        
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                // Эффект искр при клике
                createSparkEffect(e, this);
                
                // Звуковой эффект (если поддерживается)
                try {
                    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                    const oscillator = audioContext.createOscillator();
                    const gainNode = audioContext.createGain();
                    
                    oscillator.connect(gainNode);
                    gainNode.connect(audioContext.destination);
                    
                    oscillator.frequency.value = 800 + Math.random() * 400;
                    oscillator.type = 'sine';
                    
                    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
                    
                    oscillator.start();
                    oscillator.stop(audioContext.currentTime + 0.5);
                } catch (e) {
                    console.log('Аудио контекст не поддерживается');
                }
            });
        });
        
        function createSparkEffect(event, element) {
            const rect = element.getBoundingClientRect();
            const sparks = ['✨', '⭐', '⚡', '🎄'];
            
            for (let i = 0; i < 5; i++) {
                const spark = document.createElement('span');
                spark.innerHTML = sparks[Math.floor(Math.random() * sparks.length)];
                spark.style.cssText = `
                    position: fixed;
                    font-size: 20px;
                    pointer-events: none;
                    z-index: 10000;
                    color: ${['#FFD700', '#FF8C00', '#DC143C'][Math.floor(Math.random() * 3)]};
                    left: ${rect.left + rect.width / 2}px;
                    top: ${rect.top + rect.height / 2}px;
                    opacity: 1;
                    transition: all 0.5s ease-out;
                `;
                
                document.body.appendChild(spark);
                
                // Анимация разлёта искр
                setTimeout(() => {
                    const angle = Math.random() * Math.PI * 2;
                    const distance = 50 + Math.random() * 100;
                    spark.style.left = `${rect.left + rect.width / 2 + Math.cos(angle) * distance}px`;
                    spark.style.top = `${rect.top + rect.height / 2 + Math.sin(angle) * distance}px`;
                    spark.style.opacity = '0';
                    spark.style.transform = 'scale(0.5)';
                }, 10);
                
                // Удаление искры
                setTimeout(() => {
                    spark.remove();
                }, 600);
            }
        }
    }
    
    // ===== 6. ПОДСВЕТКА АКТИВНОЙ СТРАНИЦЫ =====
    function highlightActivePage() {
        const currentPage = window.location.pathname.split('/').pop();
        const navButtons = document.querySelectorAll('.nav-btn');
        
        navButtons.forEach(btn => {
            const btnPage = btn.getAttribute('href');
            if (btnPage === currentPage || (currentPage === '' && btnPage === 'index.html')) {
                btn.classList.add('active');
            }
        });
    }
    
    // ===== 7. ТАЙМЕР ДО НОВОГО ГОДА =====
    function initNewYearCountdown() {
        const now = new Date();
        const nextYear = now.getFullYear() + 1;
        const newYearDate = new Date(`January 1, ${nextYear} 00:00:00`);
        
        const countdownElement = document.createElement('div');
        countdownElement.id = 'newYearCountdown';
        countdownElement.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: rgba(26, 71, 42, 0.9);
            color: #FFD700;
            padding: 10px 20px;
            border-radius: 15px;
            border: 2px solid #FFD700;
            font-family: 'Courier New', monospace;
            font-weight: bold;
            z-index: 1000;
            backdrop-filter: blur(5px);
            box-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
            display: none;
        `;
        
        document.body.appendChild(countdownElement);
        
        function updateCountdown() {
            const now = new Date();
            const diff = newYearDate - now;
            
            if (diff > 0) {
                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((diff % (1000 * 60)) / 1000);
                
                countdownElement.innerHTML = `
                    🎄 До НГ: ${days}д ${hours}ч ${minutes}м ${seconds}с
                `;
                countdownElement.style.display = 'block';
            } else {
                countdownElement.innerHTML = '🎉 С НОВЫМ ГОДОМ! 🎉';
                countdownElement.style.display = 'block';
            }
        }
        
        // Показываем только в декабре
        if (now.getMonth() === 11) {
            updateCountdown();
            setInterval(updateCountdown, 1000);
        }
    }
    
    // ===== 8. СЛУЧАЙНЫЕ ПОЗДРАВЛЕНИЯ =====
    function initRandomGreetings() {
        const greetings = [
            "🎄 С наступающим!",
            "✨ Пусть Дипсик починит все баги!",
            "🎁 Хороших праздников!",
            "⭐ Пусть ёлка горит, а ВПН работает!",
            "🔔 Счастливого Нового Года!"
        ];
        
        setInterval(() => {
            if (Math.random() > 0.95) {
                const greeting = document.createElement('div');
                greeting.textContent = greetings[Math.floor(Math.random() * greetings.length)];
                greeting.style.cssText = `
                    position: fixed;
                    top: ${20 + Math.random() * 60}vh;
                    left: ${10 + Math.random() * 80}vw;
                    color: #FFD700;
                    font-weight: bold;
                    font-size: 1.2rem;
                    text-shadow: 0 0 10px #FF8C00;
                    opacity: 0;
                    transition: opacity 1s, transform 1s;
                    pointer-events: none;
                    z-index: 1000;
                `;
                
                document.body.appendChild(greeting);
                
                // Появление
                setTimeout(() => {
                    greeting.style.opacity = '1';
                    greeting.style.transform = 'translateY(-20px)';
                }, 10);
                
                // Исчезновение
                setTimeout(() => {
                    greeting.style.opacity = '0';
                    greeting.style.transform = 'translateY(-40px)';
                }, 2000);
                
                // Удаление
                setTimeout(() => {
                    greeting.remove();
                }, 3000);
            }
        }, 5000);
    }
    
    // ===== 9. ИНИЦИАЛИЗАЦИЯ ВСЕХ ФУНКЦИЙ =====
    function initAll() {
        createHolidayAtmosphere();
        initGlitchEffects();
        initChristmasLights();
        initLyricCards();
        initSoundEffects();
        highlightActivePage();
        initNewYearCountdown();
        initRandomGreetings();
        
        // Бегущая строка с дублированием
        const marqueeContent = document.querySelector('.marquee-content');
        if (marqueeContent) {
            const originalContent = marqueeContent.innerHTML;
            marqueeContent.innerHTML = originalContent + ' 🎄 ' + originalContent;
        }
    }
    
    // ===== ЗАПУСК =====
    initAll();
    
    // Обработчик ресайза
    window.addEventListener('resize', function() {
        const bgAnimation = document.querySelector('.bg-animation');
        if (bgAnimation) {
            bgAnimation.innerHTML = '';
            createHolidayAtmosphere();
        }
    });
    
    // Приветствие в консоли
    console.log(`
    🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄
    🎄                                     🎄
    🎄   DEEPSEEK FOREVER: NEW YEAR GLITCH  🎄
    🎄           Загружен успешно!          🎄
    🎄       Автор: Markol & DeepSeek       🎄
    🎄                                     🎄
    🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄
    `);
});