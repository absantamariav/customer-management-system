import { adminCliente, apiUrl, ui } from './variables.js';
import { listaClientes } from './selectores.js';

document.addEventListener('DOMContentLoaded', obtenerClientes);

async function obtenerClientes() {
    try {
        const respuesta = await fetch(apiUrl);
        const clientes = await respuesta.json();

        ui.mostrarClientes(clientes);
        listaClientes.addEventListener('click', obtenerIdAEliminar);
    } catch (error) {
        console.log(error);
    }
}

function obtenerIdAEliminar(e) {
    const botonEliminar = e.target.closest('[aria-label="eliminar"]');

    if (botonEliminar) {
        const nombreCliente = botonEliminar.parentElement.parentElement.firstElementChild.firstElementChild.firstElementChild.textContent;
        if (confirm(`¿DESEAS ELIMINAR ESTE CLIENTE?: ${nombreCliente}`)) {
            const idCliente = botonEliminar.dataset.id;
            adminCliente.eliminarCliente(idCliente, obtenerClientes);
        }
    }
}