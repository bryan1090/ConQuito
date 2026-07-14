const URL_CLIMA = "https://api.open-meteo.com/v1/forecast?latitude=-0.2298&longitude=-78.5258&current_weather=true&timezone=America/Guayaquil&temperature_unit=celsius&windspeed_unit=kmh";
const btnCargarClima = document.getElementById("btnClima");
const contenedorClima = document.getElementById("clima-contenido") || document.getElementById("listaTareas");
const mensajeClima = document.getElementById("mensaje-clima");
const widgetClima = document.getElementById("clima-widget");

function mostrarMensajeClima(texto) {
    if (mensajeClima) {
        mensajeClima.textContent = texto;
        mensajeClima.classList.add("visible");
    }
}

function ocultarMensajeClima() {
    if (mensajeClima) {
        mensajeClima.textContent = "";
        mensajeClima.classList.remove("visible");
    }
}

async function cargarClima() {
    if (!contenedorClima) return;

    try {
        mostrarMensajeClima("Cargando clima...");
        contenedorClima.innerHTML = "";

        const respuesta = await fetch(URL_CLIMA);
        if (!respuesta.ok) {
            throw new Error(`Error en la solicitud: ${respuesta.status}`);
        }

        const datosConvertidos = await respuesta.json();
        const climaActual = datosConvertidos.current_weather;

        if (!climaActual) {
            throw new Error("No se recibieron datos de clima.");
        }

        const tarjetaClima = document.createElement("div");
        tarjetaClima.className = "weather-card";

        let estadoCielo = "";
        if (climaActual.weathercode == 0) {
            estadoCielo = "Despejado";
        } else if (climaActual.weathercode == 1) {
            estadoCielo = "Parcialmente nublado";
        } else if (climaActual.weathercode == 2) {
            estadoCielo = "Parcialmente nublado";
        } else {
            estadoCielo = "Nublado";
        }

        tarjetaClima.innerHTML = `
            <div class="weather-main">
                <span class="weather-temp">${climaActual.temperature}</span>
                <span class="weather-unit">°C</span>
            </div>
            <div class="weather-meta">
                <p>${estadoCielo}</p>
                <p>Viento: ${climaActual.windspeed} km/h</p>
                <p>Hora: ${climaActual.time}</p>
            </div>
        `;

        contenedorClima.appendChild(tarjetaClima);
        ocultarMensajeClima();
    } catch (error) {
        mostrarMensajeClima("Error al cargar el clima.");
        console.error("Error al cargar el clima:", error);
    }
}

function bindRefreshButton() {
    if (!btnCargarClima) return;

    btnCargarClima.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        cargarClima();
    });

    btnCargarClima.addEventListener("pointerdown", (event) => {
        event.stopPropagation();
    });

    btnCargarClima.addEventListener("pointerup", (event) => {
        event.stopPropagation();
    });
}

function inicializarArrastre() {
    if (!widgetClima) return;

    const header = widgetClima.querySelector(".weather-header");
    if (!header) return;

    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let initialLeft = 0;
    let initialTop = 0;

    header.addEventListener("pointerdown", (event) => {
        isDragging = true;
        widgetClima.classList.add("dragging");
        startX = event.clientX;
        startY = event.clientY;
        const rect = widgetClima.getBoundingClientRect();
        initialLeft = rect.left;
        initialTop = rect.top;
        header.setPointerCapture(event.pointerId);
    });

    header.addEventListener("pointermove", (event) => {
        if (!isDragging) return;
        const deltaX = event.clientX - startX;
        const deltaY = event.clientY - startY;
        widgetClima.style.left = `${Math.max(0, Math.min(window.innerWidth - widgetClima.offsetWidth, initialLeft + deltaX))}px`;
        widgetClima.style.top = `${Math.max(0, Math.min(window.innerHeight - widgetClima.offsetHeight, initialTop + deltaY))}px`;
        widgetClima.style.right = "auto";
    });

    header.addEventListener("pointerup", finalizarArrastre);
    header.addEventListener("pointercancel", finalizarArrastre);

    function finalizarArrastre() {
        isDragging = false;
        widgetClima.classList.remove("dragging");
    }
}

bindRefreshButton();

if (contenedorClima) {
    cargarClima();
    inicializarArrastre();
}