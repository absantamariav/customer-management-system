import { ui, adminCliente, apiUrl } from "./variables.js";
import { nombreInput, emailInput, telefonoInput, empresaInput, formulario } from "./selectores.js";

document.addEventListener('DOMContentLoaded', async () => {
    const parametroURL = new URLSearchParams(window.location.search);
    const idCliente = parametroURL.get('id');

    if (idCliente) {
        try {
            const respuesta = await fetch(`${apiUrl}/${idCliente}`);
            const cliente = await respuesta.json();

            ui.cargarDatosCliente(cliente);

            formulario.addEventListener('submit', (e) => {
                validarInputs(e, idCliente);
            });
        } catch (error) {
            console.log('Error al obtener datos del cliente');

        }
    } else {
        window.alert('Ningun Cliente Seleccionado')
        window.location.href = '../index.html';
    }
})

async function validarInputs(e, idCliente) {
    e.preventDefault();
    if (
        nombreInput.value === '' ||
        emailInput.value === '' ||
        telefonoInput.value === '' ||
        empresaInput.value === ''
    ) {
        ui.mostrarAlerta('Todos los campos son obligatorios', 'error');
        return
    }
    const clienteActualizado = {
        nombre: nombreInput.value.toUpperCase().trim(),
        email: emailInput.value.trim(),
        telefono: telefonoInput.value.trim(),
        empresa: empresaInput.value.toUpperCase().trim(),
        id: idCliente
    }

    adminCliente.editarCliente(idCliente, clienteActualizado);
}