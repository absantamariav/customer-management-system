import { nombreInput, emailInput, telefonoInput, empresaInput, formulario } from "./selectores.js";
import { ui, adminCliente } from './variables.js';

formulario.addEventListener('submit', validarInputs)

function validarInputs(e) {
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

    const cliente = {
        nombre: '',
        email: '',
        telefono: '',
        empresa: ''
    }

    // cliente.id = Date.now();
    cliente.nombre = nombreInput.value.toUpperCase().trim();
    cliente.email = emailInput.value.trim();
    cliente.telefono = telefonoInput.value.trim();
    cliente.empresa = empresaInput.value.toUpperCase().trim();

    adminCliente.nuevoCliente(cliente);
}