document.addEventListener('DOMContentLoaded', () => {
    const tabsContainer = document.querySelector('.tabs-nav');
    
    // Проверяем, существует ли навигация по табам на странице
    if (!tabsContainer) {
        return;
    }

    const tabButtons = tabsContainer.querySelectorAll('.tab-nav-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabsContainer.addEventListener('click', (e) => {
        const clickedButton = e.target.closest('.tab-nav-btn');
        
        // Если клик был не по кнопке, ничего не делаем
        if (!clickedButton) {
            return;
        }

        // Убираем класс 'active' у всех кнопок
        tabButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        // Добавляем класс 'active' нажатой кнопке
        clickedButton.classList.add('active');

        // Получаем ID нужной панели из data-атрибута
        const tabId = clickedButton.dataset.tab;
        const targetPane = document.getElementById(tabId);

        // Скрываем все панели
        tabPanes.forEach(pane => {
            pane.classList.remove('active');
        });

        // Показываем нужную панель
        if (targetPane) {
            targetPane.classList.add('active');
        }
    });
});