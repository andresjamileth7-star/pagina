// ==========================================
// CONFIGURACIÓN DE INTEGRACIONES Y LÓGICA BASE
// ==========================================

// 1. CRONÓMETRO CON PERSISTENCIA (LOCALSTORAGE)
function initCountdown() {
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    // Tiempo inicial: 2 horas, 45 minutos y 30 segundos en total de segundos
    const initialTime = 2 * 3600 + 45 * 60 + 30;
    
    // Clave para guardar en el navegador
    const storageKey = 'landing_countdown_time';
    const storageTimestampKey = 'landing_countdown_timestamp';

    let totalSeconds;
    const now = Date.now();

    // Verificamos si ya existe un tiempo guardado en localStorage
    const savedTime = localStorage.getItem(storageKey);
    const savedTimestamp = localStorage.getItem(storageTimestampKey);

    if (savedTime && savedTimestamp) {
        // Calculamos cuánto tiempo ha pasado desde la última vez que se cargó la página
        const elapsedSeconds = Math.floor((now - parseInt(savedTimestamp)) / 1000);
        totalSeconds = parseInt(savedTime) - elapsedSeconds;

        // Si el tiempo se agotó, podemos reiniciar la oferta o dejarlo en 0
        if (totalSeconds <= 0) {
            totalSeconds = initialTime;
        }
    } else {
        // Si es la primera vez que entra, inicializamos
        totalSeconds = initialTime;
    }

    const timer = setInterval(() => {
        if (totalSeconds <= 0) {
            totalSeconds = 0;
            clearInterval(timer);
        }

        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        // Actualizamos los elementos visuales en el HTML
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');

        // Guardamos el estado actual y el timestamp actual en el almacenamiento local
        localStorage.setItem(storageKey, totalSeconds);
        localStorage.setItem(storageTimestampKey, Date.now());

        totalSeconds--;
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