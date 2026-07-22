// ==========================================
// CONFIGURACIÓN DE INTEGRACIONES Y LÓGICA BASE
// ==========================================

// 1. SIMULACIÓN DEL TEMPORIZADOR ESTILO E-COMMERCE (CUENTA REGRESIVA ÚNICA)
function initCountdown() {
    let totalSeconds = 2 * 3600 + 45 * 60 + 30;

    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    const timer = setInterval(() => {
        if (totalSeconds <= 0) {
            clearInterval(timer);
            return;
        }

        totalSeconds--;

        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }, 1000);
}

// 2. SIMULACIÓN DE CONTADOR DE USUARIOS EN VIVO DINÁMICO
function initLiveCounter() {
    const viewerCountEl = document.getElementById('viewerCount');
    
    setInterval(() => {
        let currentCount = parseInt(viewerCountEl.textContent);
        let variation = Math.floor(Math.random() * 5) - 2; 
        let newCount = currentCount + variation;
        
        if (newCount < 35) newCount = 35;
        if (newCount > 75) newCount = 75;
        
        viewerCountEl.textContent = newCount;
    }, 4000);
}

// 3. CONFIGURACIÓN DEL FORMULARIO CON FORMSPREE
document.addEventListener('DOMContentLoaded', () => {
    initCountdown();
    initLiveCounter();

    const leadForm = document.getElementById('leadForm');
    const formMessage = document.getElementById('formMessage');
    const submitBtn = leadForm.querySelector('.submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const loaderSpinner = submitBtn.querySelector('.loader-spinner');

    leadForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        btnText.style.display = 'none';
        loaderSpinner.style.display = 'inline-block';
        submitBtn.disabled = true;

        const formData = new FormData(leadForm);

        try {
            const response = await fetch(leadForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                formMessage.style.color = '#27ae60';
                formMessage.textContent = '¡Registro exitoso! Nos pondremos en contacto contigo.';
                leadForm.reset();
            } else {
                formMessage.style.color = '#e74c3c';
                formMessage.textContent = 'Hubo un error al enviar tus datos. Inténtalo de nuevo.';
            }
        } catch (error) {
            formMessage.style.color = '#e74c3c';
            formMessage.textContent = 'Error de conexión. Verifica tu red.';
        } finally {
            btnText.style.display = 'inline-block';
            loaderSpinner.style.display = 'none';
            submitBtn.disabled = false;
        }
    });
});