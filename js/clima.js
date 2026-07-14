const URL_CLIMA = "https://api.open-meteo.com/v1/forecast?latitude=-0.2298&longitude=-78.5258&current_weather=true&timezone=America/Guayaquil&precipitation_probability=1&temperature_unit=celsius&windspeed_unit=kmh&hourly=temperature_2m,precipitation_probability,rain";
const btnCargarClima = document.getElementById("btnClima");
const contenedorClima = document.getElementById("listaTareas");
const mensajeClima = document.getElementById("mensaje");

async function cargarClima() {
    try {
        mensajeClima.textContent = "Cargando clima...";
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

        mensajeClima.textContent = "";
        const tarjetaClima = document.createElement("div");
        tarjetaClima.className = "tarjeta-item";

        let estadoCielo = "";
        if (climaActual.weathercode == 0) {
            estadoCielo = "Despejado";
        } else if (climaActual.weathercode == 1) {
            estadoCielo = "Parcialmente nublado";
        }

        tarjetaClima.innerHTML = `
            <h4>Clima Actual</h4>
            <p>Temperatura: ${climaActual.temperature}°C</p>
            <p>Velocidad del viento: ${climaActual.windspeed} km/h</p>
            <p>Dirección del viento: ${climaActual.winddirection}°</p>
            <p>Hora: ${climaActual.time}</p>
            <p>Estado del cielo: ${estadoCielo}</p>
        `;

        contenedorClima.appendChild(tarjetaClima);
    } catch (error) {
        mensajeClima.textContent = "Error al cargar el clima.";
        console.error("Error al cargar el clima:", error);
    }
}

if (btnCargarClima) {
    btnCargarClima.addEventListener("click", cargarClima);
}