import { formulario } from "./selectores.js";
import { ui, apiUrl } from "./variables.js";

export default class AdminCliente {
    async nuevoCliente(cliente) {
        try {
            await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(cliente)
            });
            formulario.reset();
            window.location.href = '../index.html'
        } catch (error) {
            ui.mostrarAlerta('Error al Agregar Cliente', 'error');
            console.log(error);
        }
    }

    async editarCliente(idCliente, clienteActualizado) {
        try {
            await fetch(`${apiUrl}/${idCliente}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(clienteActualizado)
            })
            window.location.href = '../index.html';
        } catch (error) {
            ui.mostrarAlerta('Error al actualizar los datos del Cliente', 'error');
            console.log(error);
        }
    }

    async eliminarCliente(idCliente, obtenerClientes) {
        try {
            await fetch(`${apiUrl}/${idCliente}`, {
                method: 'DELETE'
            });
            obtenerClientes();
        } catch (error) {
            console.log(error);
        }
    }
}