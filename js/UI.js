import { listaClientes, formulario, nombreInput, emailInput, telefonoInput, empresaInput } from "./selectores.js";

export default class UI {
    mostrarAlerta(texto, tipo) {
        const existeAlerta = formulario.querySelector('div[data-type="alerta"]');
        existeAlerta?.remove();

        const divMensaje = document.createElement('DIV');
        divMensaje.classList.add('px-4', 'py-3', 'rounded', 'mx-auto', 'mt-6', 'text-center', 'border');
        divMensaje.dataset.type = 'alerta';

        if (tipo === 'error') {
            divMensaje.classList.add('bg-red-100', 'border-red-400', 'text-red-700');
        } else {
            divMensaje.classList.add('bg-green-100', 'border-green-400', 'text-green-700');
        }

        divMensaje.textContent = texto;
        formulario.appendChild(divMensaje);

        setTimeout(() => {
            divMensaje.remove();
        }, 3000);
    }

    mostrarClientes(clientes) {
        while (listaClientes.firstElementChild) {
            listaClientes.firstElementChild.remove();
        }

        clientes.forEach(cliente => {
            const { id, nombre, email, telefono, empresa } = cliente;

            const fila = document.createElement('tr');

            // Primera columna: nombre y email
            const columnaNombre = document.createElement('td');
            columnaNombre.className = 'px-6 py-4 whitespace-no-wrap border-b border-gray-200';
            columnaNombre.dataset.label = 'Cliente';

            const nombreElemento = document.createElement('p');
            nombreElemento.className = 'text-sm leading-5 font-medium text-gray-700 text-lg font-bold';
            nombreElemento.textContent = nombre;

            const emailElemento = document.createElement('p');
            emailElemento.className = 'text-sm leading-10 text-gray-700';
            emailElemento.textContent = email;

            const datosCliente = document.createElement('div');
            datosCliente.append(nombreElemento, emailElemento);

            columnaNombre.appendChild(datosCliente);

            // Segunda columna: teléfono
            const columnaTelefono = document.createElement('td');
            columnaTelefono.className = 'px-6 py-4 whitespace-no-wrap border-b border-gray-200';
            columnaTelefono.dataset.label = 'Teléfono';

            const telefonoElemento = document.createElement('p');
            telefonoElemento.className = 'text-gray-700';
            telefonoElemento.textContent = telefono;

            columnaTelefono.appendChild(telefonoElemento);

            // Tercera columna: empresa
            const columnaEmpresa = document.createElement('td');
            columnaEmpresa.className = 'px-6 py-4 whitespace-no-wrap border-b border-gray-200 leading-5 text-gray-700';
            columnaEmpresa.dataset.label = 'Empresa';

            const empresaElemento = document.createElement('p');
            empresaElemento.className = 'text-gray-600';
            empresaElemento.textContent = empresa;

            columnaEmpresa.appendChild(empresaElemento);

            // Cuarta columna: acciones
            const columnaAcciones = document.createElement('td');
            columnaAcciones.className = 'px-6 py-4 whitespace-no-wrap border-b border-gray-200 text-sm leading-5';
            columnaAcciones.dataset.label = 'Acciones';

            const enlaceEditar = document.createElement('a');
            enlaceEditar.href = `editar-cliente.html?id=${id}`;
            enlaceEditar.className = 'text-teal-600 hover:text-teal-900 mr-5';
            enlaceEditar.textContent = 'Editar';

            const botonEliminar = document.createElement('button');
            botonEliminar.dataset.id = id;
            botonEliminar.className = 'text-red-600 hover:text-red-900';
            botonEliminar.setAttribute('aria-label', 'eliminar');
            botonEliminar.title = 'eliminar';
            botonEliminar.textContent = 'Eliminar';

            columnaAcciones.append(enlaceEditar, botonEliminar);

            // Agregar columnas a la fila
            fila.append(
                columnaNombre,
                columnaTelefono,
                columnaEmpresa,
                columnaAcciones
            );

            // Agregar fila a la tabla
            listaClientes.appendChild(fila);
        });
    }

    cargarDatosCliente(cliente) {
        nombreInput.value = cliente.nombre.toLowerCase();
        emailInput.value = cliente.email;
        telefonoInput.value = cliente.telefono;
        empresaInput.value = cliente.empresa;
    }
}