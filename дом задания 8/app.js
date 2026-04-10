const burger = document.getElementById('burger-btn');
const pizza = document.getElementById('pizza-btn');
const cola = document.getElementById('cola-btn');
const container = document.getElementById('menu-container');

burger.addEventListener('click', function () {
    const block = document.createElement('div');
    
    // Ичине "X" баскычын жана текстти жазабыз
    block.innerHTML = `
        <span id="close-btn" style="position: absolute; top: 10px; right: 15px; cursor: pointer; font-weight: bold;">X</span>
        <h3>🍔 Чоң Бургер</h3>
        <p>Баасы: 250 сом</p>
    `;

    Object.assign(block.style, {
        // Позициялоо (Экрандын ортосуна чыгаруу)
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%) scale(0.8)',
        
        width: '300px',
        backgroundColor: '#eaa7a7',
        border: '2px solid black',
        padding: '30px',
        borderRadius: '15px',
        textAlign: 'center',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        zIndex: '1000', // Баардык нерсенин үстүндө болушу үчүн
        opacity: '0',
        transition: 'all 0.4s ease'
    });

    container.innerHTML = '';
    container.appendChild(block);

    // Анимацияны иштетүү
    setTimeout(() => {
        block.style.opacity = '1';
        block.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 10);

    // --- ЖАБУУ ЛОГИКАСЫ ---
    const closeBtn = block.querySelector('#close-btn');
    closeBtn.addEventListener('click', function() {
        block.style.opacity = '0';
        block.style.transform = 'translate(-50%, -50%) scale(0.8)';
        
        // Анимация бүткөндөн кийин элементти өчүрөбүз
        setTimeout(() => {
            block.remove();
        }, 400);
    });
});




// 2. ПИЦЦА БАСКЫЧЫ
pizza.addEventListener('click', function () {
    const block = document.createElement('div');
    block.innerHTML = `<span id="close-btn" style="position: absolute; top: 10px; right: 15px; cursor: pointer; font-weight: bold;">X</span><h3>🍕 Пепперони Пицца</h3><p>Баасы: 550 сом</p>`;

    Object.assign(block.style, {



        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%) scale(1.0)',


        width: '300px',
        backgroundColor: '#f1c40f', // Сары
        border: '2px solid black',
        padding: '20px',
        marginTop: '20px',
        borderRadius: '15px',
        textAlign: 'center',
        opacity: '0', 
        transition: 'all 0.5s ease',  
        transform: 'scale(0.5)' // Кичинекейден чоңойгон эффект
    });

        container.innerHTML = '';
    container.appendChild(block);

    // Анимацияны иштетүү
    setTimeout(() => {
        block.style.opacity = '1';
        block.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 10);

    // --- ЖАБУУ ЛОГИКАСЫ ---
    const closeBtn = block.querySelector('#close-btn');
    closeBtn.addEventListener('click', function() {
        block.style.opacity = '0';
        block.style.transform = 'translate(-50%, -50%) scale(0.8)';
        
        // Анимация бүткөндөн кийин элементти өчүрөбүз
        setTimeout(() => {
            block.remove();
        }, 400);
    });
});

// 3. КОЛА БАСКЫЧЫ
cola.addEventListener('click', function () {
    const block = document.createElement('div');
    block.innerHTML = `<span id="close-btn" style="position: absolute; top: 10px; right: 15px; cursor: pointer; font-weight: bold;">X</span><h3>🥤 Муздак Кола</h3><p>Баасы: 80 сом</p>`;

    Object.assign(block.style, {
        
          position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%) scale(0.8)',

        
        width: '300px',
        backgroundColor: '#2c3e50', // Кочкул көк (карага жакын)
        color: 'white',             // Текст ак болсун
        border: '2px solid black',
        padding: '20px',
        marginTop: '20px',
        borderRadius: '15px',
        textAlign: 'center',
        opacity: '0', 
        transition: 'all 0.5s ease',  
        transform: 'translateX(-50px)' // Капталдан жылып келген эффект
    });

        container.innerHTML = '';
    container.appendChild(block);

    // Анимацияны иштетүү
    setTimeout(() => {
        block.style.opacity = '1';
        block.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 10);

    // --- ЖАБУУ ЛОГИКАСЫ ---
    const closeBtn = block.querySelector('#close-btn');
    closeBtn.addEventListener('click', function() {
        block.style.opacity = '0';
        block.style.transform = 'translate(-50%, -50%) scale(0.8)';
        
        // Анимация бүткөндөн кийин элементти өчүрөбүз
        setTimeout(() => {
            block.remove();
        }, 400);
    });
});