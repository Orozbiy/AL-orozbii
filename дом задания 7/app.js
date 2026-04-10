const btn = document.getElementById('buttons');
const container = document.getElementById('container');

btn.addEventListener('click', function() {
    const box = document.createElement('div');

    box.innerHTML = `
        <h3>iPhone 15</h3>
        <p>Эстутум: 256GB</p>
        <p>Түсү: Black</p>
    `;

    Object.assign(box.style, {
        width: '790px',
        height: '200px',
        backgroundColor: '#eaa7a7',
        border: '2px solid #000000',
        padding: '20px',
        marginTop: '20px',
        marginLeft: '100px',
        borderRadius: '10px',
        boxShadow: '12px 20px 19px rgba(1, 52, 58, 0.2)',
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column', 
        justifyContent: 'center',
        opacity: '0', 
        transition: 'all 0.5s ease',  
        transform: 'scale(0.8)'
    });

    container.innerHTML = ''; 
    container.appendChild(box);

    // МААНИЛҮҮ: Эффект иштеши үчүн бир аз убакыт беришибиз керек
    setTimeout(() => {
        box.style.opacity = '1';
        box.style.transform = 'scale(1)';
    }, 10); 
});