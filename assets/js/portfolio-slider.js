        // Инициализация Splide. Гораздо проще и надежнее.
        document.addEventListener('DOMContentLoaded', function () {
            new Splide('.portfolio-slider', {
                type: 'loop',     // Бесконечная прокрутка
                perPage: 3,       // По 3 слайда на экране
                perMove: 1,       // Прокручивать по одному
                focus: 'center',  // Центрировать активный слайд
                gap: '30px',      // Расстояние между слайдами
                

                autoplay: true, // Включаем автопрокрутку
                interval: 3000, // Интервал в миллисекундах (3 секунды)
                pauseOnHover: true, // Останавливать при наведении мыши
                pauseOnFocus: true, // Останавливать при фокусе (например, через Tab)
                resetProgress: false,

                // Адаптивность
                breakpoints: {
                    900: {
                        perPage: 2, // 2 слайда на планшетах
                    },
                    600: {
                        perPage: 1, // 1 слайд на телефонах
                        gap: '15px',
                    }
                }
            }).mount();
        });