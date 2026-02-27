let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

function agregarAlCarrito(nombre, precio) {
    const pCalculado = Number(precio);
    const itemExistente = carrito.find(p => p.nombre === nombre);
    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({ nombre, precio: pCalculado, cantidad: 1 });
    }
    guardarYActualizar();
}

function incrementarCantidad(index) {
    carrito[index].cantidad++;
    guardarYActualizar();
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    guardarYActualizar();
}

function guardarYActualizar() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarCarrito();
}

function actualizarCarrito() {
    const lista = document.getElementById('lista-carrito');
    const contador = document.getElementById('contador-carrito');
    const totalElemento = document.getElementById('total-precio');

    if (!lista) return;

    lista.innerHTML = '';
    let total = 0;
    let itemsTotales = 0;

    carrito.forEach((p, index) => {
        const li = document.createElement('li');
        li.className = 'item-carrito';
        li.innerHTML = `
            <div>
                <strong>${p.nombre}</strong><br>
                <span>${p.cantidad} x S/ ${p.precio.toFixed(2)}</span>
            </div>
            <div class="controles-carrito">
                <button onclick="incrementarCantidad(${index})" class="btn-control">+</button>
                <button onclick="eliminarDelCarrito(${index})" class="btn-eliminar">x</button>
            </div>
        `;
        lista.appendChild(li);
        total += p.precio * p.cantidad;
        itemsTotales += p.cantidad;
    });

    contador.innerText = itemsTotales;
    totalElemento.innerText = total.toFixed(2);
}

document.getElementById('btn-carrito')?.addEventListener('click', () => {
    document.getElementById('dropdown-carrito').classList.toggle('oculto');
});

window.onload = actualizarCarrito;
