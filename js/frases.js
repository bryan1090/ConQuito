const URL_FRASES = "https://api.quotable.io/random?maxLength=140";
const btnCargarFrase = document.getElementById("btnFrase");
const contenedorFrase = document.getElementById("frase-contenido");
const mensajeFrase = document.getElementById("mensaje-frase");
const widgetFrase = document.getElementById("frase-widget");

const frasesFallback = [
    {
        content: "Pequeños pasos diarios construyen grandes resultados.",
        author: "Mente tranquila"
    },
    {
        content: "Tu energía cambia cuando cambias tu enfoque.",
        author: "Inspiración diaria"
    },
    {
        content: "No necesitas tenerlo todo claro para empezar.",
        author: "Confianza interna"
    }
];

function mostrarMensajeFrase(texto) {
    if (mensajeFrase) {
        mensajeFrase.textContent = texto;
        mensajeFrase.classList.add("visible");
    }
}

function ocultarMensajeFrase() {
    if (mensajeFrase) {
        mensajeFrase.textContent = "";
        mensajeFrase.classList.remove("visible");
    }
}

function renderFrase(frase) {
    if (!contenedorFrase) return;

    contenedorFrase.innerHTML = `
        <div class="phrase-card">
            <p class="phrase-text">“${frase.content}”</p>
            <p class="phrase-author">— ${frase.author}</p>
        </div>
    `;
}

async function cargarFrase() {
    try {
        mostrarMensajeFrase("Cargando frase...");
        const respuesta = await fetch(URL_FRASES);

        if (!respuesta.ok) {
            throw new Error(`Error en la solicitud: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        const frase = {
            content: datos.content || datos.quote || frasesFallback[0].content,
            author: datos.author || "Inspiración"
        };

        renderFrase(frase);
        ocultarMensajeFrase();
    } catch (error) {
        const frase = frasesFallback[Math.floor(Math.random() * frasesFallback.length)];
        renderFrase(frase);
        ocultarMensajeFrase();
        console.error("Error al cargar la frase:", error);
    }
}

function bindRefreshButton() {
    if (!btnCargarFrase) return;

    btnCargarFrase.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        cargarFrase();
    });

    btnCargarFrase.addEventListener("pointerdown", (event) => {
        event.stopPropagation();
    });

    btnCargarFrase.addEventListener("pointerup", (event) => {
        event.stopPropagation();
    });
}

function inicializarArrastre() {
    if (!widgetFrase) return;

    const header = widgetFrase.querySelector(".phrase-header");
    if (!header) return;

    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let initialLeft = 0;
    let initialTop = 0;

    header.addEventListener("pointerdown", (event) => {
        isDragging = true;
        widgetFrase.classList.add("dragging");
        startX = event.clientX;
        startY = event.clientY;
        const rect = widgetFrase.getBoundingClientRect();
        initialLeft = rect.left;
        initialTop = rect.top;
        header.setPointerCapture(event.pointerId);
    });

    header.addEventListener("pointermove", (event) => {
        if (!isDragging) return;

        const deltaX = event.clientX - startX;
        const deltaY = event.clientY - startY;

        widgetFrase.style.left = `${Math.max(0, Math.min(window.innerWidth - widgetFrase.offsetWidth, initialLeft + deltaX))}px`;
        widgetFrase.style.top = `${Math.max(0, Math.min(window.innerHeight - widgetFrase.offsetHeight, initialTop + deltaY))}px`;
        widgetFrase.style.right = "auto";
    });

    header.addEventListener("pointerup", finalizarArrastre);
    header.addEventListener("pointercancel", finalizarArrastre);

    function finalizarArrastre() {
        isDragging = false;
        widgetFrase.classList.remove("dragging");
    }
}

bindRefreshButton();

if (contenedorFrase) {
    cargarFrase();
    inicializarArrastre();
}