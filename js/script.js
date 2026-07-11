const formulario = document.getElementById('tarea-form');
const lista = document.getElementById('tarea-list');
const mensaje = document.getElementById('mensaje');
const totalTareas = document.getElementById('total-tareas');
const pendientes = document.getElementById('pendientes');
const completadas = document.getElementById('completadas');
let tareas = [];

function mostrarMensaje(texto) {
    mensaje.textContent = texto;
    mensaje.classList.add('visible');
}

function ocultarMensaje() {
    mensaje.textContent = '';
    mensaje.classList.remove('visible');
}

formulario.addEventListener('submit', function(event) {
    event.preventDefault();
    const nombre = document.getElementById('tarea-input').value.trim();
    const prioridad = document.getElementById('prioridad').value;
    const fecha = document.getElementById('fecha').value;

    if (nombre === '') {
        mostrarMensaje('Por favor, ingrese un nombre para la tarea.');
        return;
    }

    if (fecha === '') {
        mostrarMensaje('Por favor, ingrese una fecha para la tarea.');
        return;
    }

    if (prioridad === '') {
        mostrarMensaje('Por favor, seleccione una prioridad para la tarea.');
        return;
    }

    ocultarMensaje();

    const nuevaTarea = {
        nombre: nombre,
        prioridad: prioridad,
        fecha: fecha,
        completada: false
    };

    tareas.push(nuevaTarea);
    formulario.reset();
    actualizarListaTareas();
});

function actualizarListaTareas() {
    lista.innerHTML = '';

    tareas.forEach(tarea => {
        const li = document.createElement('li');
        if(tarea.completada) {
            li.classList.add('completada');
        }
        
        li.innerHTML = `
            <span>${tarea.nombre}</span>
            <span class="prioridad ${tarea.prioridad}">${tarea.prioridad}</span>
            <span>${tarea.fecha}</span>
        `;
        li.addEventListener('dblclick', function() {
            tarea.completada = !tarea.completada;
            actualizarListaTareas();
        });
        lista.appendChild(li);
    });

    if (totalTareas) {
        totalTareas.textContent = tareas.length;
    }

    if (pendientes) {
        pendientes.textContent = tareas.filter(tarea => !tarea.completada).length;
    }

    if (completadas) {
        completadas.textContent = tareas.filter(tarea => tarea.completada).length;
    }
}

// actualizarListaTareas();