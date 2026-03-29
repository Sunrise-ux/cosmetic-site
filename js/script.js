// 1. СОЗДАЕМ МАССИВ ДЛЯ КОРЗИНЫ
// Это глобальная переменная, в которой будут храниться товары
let cart = [];

// 2. ПОЛУЧАЕМ ВСЕ НЕОБХОДИМЫЕ ЭЛЕМЕНТЫ СО СТРАНИЦЫ
// Находим все кнопки "Добавить в корзину"
const addToCartButtons = document.querySelectorAll('.add-to-cart');

// Находим элементы для работы с фильтром
const categoryFilter = document.getElementById('categoryFilter');
const productCards = document.querySelectorAll('.product-card');

// Находим элементы корзины
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const clearCartBtn = document.getElementById('clear-cart-btn');

// Функция для сохранения корзины в LocalStorage
const saveCartToLocalStorage = () => {
    localStorage.setItem('cart', JSON.stringify(cart));
};

// Функция для загрузки корзины из LocalStorage
const loadCartFromLocalStorage = () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCart();
    }
};

// 3. ФУНКЦИЯ ДЛЯ ДОБАВЛЕНИЯ ТОВАРА В КОРЗИНУ
// Используем стрелочную функцию
const addToCart = (productCard) => {
    // Получаем данные из data-атрибутов
    const category = productCard.dataset.category;
    const price = Number(productCard.dataset.price); // Преобразуем строку в число
    const name = productCard.querySelector('a b').textContent;
    
    // Создаем объект товара
    const product = {
        name: name,
        price: price,
        category: category,
        id: Date.now() + Math.random() // уникальный идентификатор
    };
    
    // Добавляем товар в массив корзины
    cart.push(product);
    saveCartToLocalStorage();
    
    // Выводим сообщение (для отладки)
    console.log('Товар добавлен:', product);
    console.log('Корзина сейчас:', cart);
    
    // Перерисовываем корзину
    renderCart();
};

// 4. НАВЕШИВАЕМ ОБРАБОТЧИКИ НА ВСЕ КНОПКИ "ДОБАВИТЬ В КОРЗИНУ"
addToCartButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
        // Получаем родительскую карточку товара
        const productCard = button.closest('.product-card');
        addToCart(productCard);
        
        // Показываем уведомление
        alert('Товар добавлен в корзину!');
    });
});

// 5. ФУНКЦИЯ ДЛЯ ОТРИСОВКИ КОРЗИНЫ
const renderCart = () => {
    // Очищаем контейнер корзины
    cartItemsContainer.innerHTML = '';
    
    // Проверяем, пуста ли корзина
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Корзина пуста</p>';
        cartTotalElement.textContent = 'Итого: 0 руб.';
        return;
    }
    
    // Перебираем все товары в корзине и создаем для каждого элемент
    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        // Создаем содержимое элемента корзины
        cartItem.innerHTML = `
            <span>${item.name} - ${item.price} руб.</span>
            <button class="remove-item" data-index="${index}">Удалить</button>
        `;
        
        cartItemsContainer.appendChild(cartItem);
    });
    
    // Добавляем обработчики на кнопки удаления
    const removeButtons = document.querySelectorAll('.remove-item');
    removeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const index = button.dataset.index;
            removeFromCart(index);
        });
    });
    
    // Обновляем общую сумму
    updateTotalPrice();
};

// 6. ФУНКЦИЯ ДЛЯ ПОДСЧЕТА ОБЩЕЙ СУММЫ (стрелочная функция)
const calculateTotal = () => {
    let total = 0;
    
    // Перебираем все товары в корзине и суммируем цены
    cart.forEach(item => {
        total += item.price;
    });
    
    return total;
};

// Функция для обновления отображения суммы
const updateTotalPrice = () => {
    const total = calculateTotal();
    cartTotalElement.textContent = `Итого: ${total} руб.`;
};

// 7. ФУНКЦИЯ ДЛЯ УДАЛЕНИЯ ТОВАРА ИЗ КОРЗИНЫ
const removeFromCart = (index) => {
    // Удаляем один элемент по индексу
    cart.splice(index, 1);
    saveCartToLocalStorage();
    
    // Перерисовываем корзину
    renderCart();
    
    console.log('Товар удален. Корзина:', cart);
};

// 8. ОБРАБОТЧИК ДЛЯ КНОПКИ "ОПЛАТИТЬ"
checkoutBtn.addEventListener('click', () => {
    // Проверяем, пуста ли корзина
    if (cart.length === 0) {
        // Задание: при пустой корзине вывести всплывающее окно
        alert('Корзина пуста! Добавьте товары перед оплатой.');
    } else {
        // Задание: при успешной оплате вывести окно и очистить корзину
        alert('Оплата прошла успешно! Спасибо за покупку.');
        
        // Очищаем корзину
        cart = [];
        saveCartToLocalStorage();
        
        // Перерисовываем корзину
        renderCart();
    }
});

// 9. ОБРАБОТЧИК ДЛЯ КНОПКИ "ОЧИСТИТЬ КОРЗИНУ"
clearCartBtn.addEventListener('click', () => {
    if (cart.length > 0) {
        // Очищаем массив корзины
        cart = [];
        saveCartToLocalStorage();
        
        // Перерисовываем корзину
        renderCart();
        
        alert('Корзина очищена');
    } else {
        alert('Корзина и так пуста');
    }
});

// 10. ФУНКЦИЯ ДЛЯ ФИЛЬТРАЦИИ ТОВАРОВ
const filterProducts = () => {
    // Получаем выбранную категорию
    const selectedCategory = categoryFilter.value;
    
    // Перебираем все товары
    productCards.forEach(card => {
        // Получаем категорию товара из data-атрибута
        const productCategory = card.dataset.category;
        
        // Сравниваем категорию товара с выбранной
        if (selectedCategory === 'all' || selectedCategory === productCategory) {
            // Показываем товар
            card.style.display = 'block';
        } else {
            // Скрываем товар
            card.style.display = 'none';
        }
    });
};

// Добавляем обработчик на изменение фильтра
categoryFilter.addEventListener('change', filterProducts);

// 11. ДОПОЛНИТЕЛЬНО: СОХРАНЕНИЕ КОРЗИНЫ
const saveCart = () => {
    localStorage.setItem('cart', JSON.stringify(cart));
};

const loadCart = () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCart();
    }
};

// Загружаем корзину при загрузке страницы
loadCartFromLocalStorage();
