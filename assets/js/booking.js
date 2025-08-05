document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('booking-form');
    
    // Проверяем, существует ли форма на странице
    if (!bookingForm) {
        return;
    }
    
    // ВАЖНО: Замените этот номер на ваш реальный номер в WhatsApp
    const whatsAppNumber = '79999999999'; // Номер в формате 7ХХХХХХХХХХ, без +

    // Устанавливаем минимальную дату для поля выбора времени (сегодняшний день)
    const now = new Date();
    const timeZoneOffset = now.getTimezoneOffset() * 60000;
    const localDateTime = new Date(now - timeZoneOffset).toISOString().slice(0, 16);
    document.getElementById('booking-time').min = localDateTime;
    
    
    bookingForm.addEventListener('submit', function(e) {
        // 1. Отменяем стандартное поведение формы (перезагрузку страницы)
        e.preventDefault();

        // 2. Собираем данные из полей формы
        const firstName = document.getElementById('first-name').value;
        const lastName = document.getElementById('last-name').value;
        const phone = document.getElementById('phone').value;
        const bookingTimeValue = document.getElementById('booking-time').value;

        // 3. Форматируем дату и время для читаемого вида
        const bookingDate = new Date(bookingTimeValue);
        const formattedDate = bookingDate.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
        const formattedTime = bookingDate.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

        // 4. Создаем текст сообщения
        // Используем \n для переноса строки
        let message = `Здравствуйте! Хочу записаться на приём.\n\n`;
        message += `Имя: ${firstName} ${lastName}\n`;
        message += `Телефон: ${phone}\n`;
        message += `Желаемое время: ${formattedDate} в ${formattedTime}`;

        // 5. Кодируем сообщение для URL, чтобы пробелы и символы работали корректно
        const encodedMessage = encodeURIComponent(message);
        
        // 6. Формируем финальную ссылку для WhatsApp
        const whatsappUrl = `https://wa.me/${whatsAppNumber}?text=${encodedMessage}`;

        // 7. Открываем WhatsApp в новой вкладке
        window.open(whatsappUrl, '_blank');
    });
});