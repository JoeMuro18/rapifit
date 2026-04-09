let carrito = JSON.parse(localStorage.getItem('rapifit_cart')) || [];

function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    localStorage.setItem('rapifit_cart', JSON.stringify(carrito));
    actualizarContador();
    
    // Pequeño aviso visual
    alert(`✔ ${nombre} agregado al pedido`);
}

function actualizarContador() {
    const contador = document.getElementById('cart-count');
    if (contador) {
        contador.innerText = carrito.length;
    }
}

function renderCarrito() {
    const lista = document.getElementById('lista-carrito');
    const totalElem = document.getElementById('total-precio');
    if (!lista) return;

    lista.innerHTML = "";
    let total = 0;

    if (carrito.length === 0) {
        lista.innerHTML = `
            <div style="text-align:center; padding: 40px; background: white; border-radius: 20px;">
                <p>Tu carrito está vacío.</p>
                <a href="menu.html" style="color: var(--primary); font-weight: bold;">Ir a ver platos</a>
            </div>`;
    } else {
        carrito.forEach((item, index) => {
            total += item.precio;
            lista.innerHTML += `
                <div class="card" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; padding: 15px;">
                    <div style="text-align:left;">
                        <strong style="display:block;">${item.nombre}</strong>
                        <span style="color: var(--primary);">S/ ${item.precio.toFixed(2)}</span>
                    </div>
                    <button onclick="eliminarDelCarrito(${index})" style="background:#ff4757; color:white; border:none; padding:8px 12px; border-radius:8px; cursor:pointer;">Quitar</button>
                </div>
            `;
        });
    }
    totalElem.innerText = total.toFixed(2);
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    localStorage.setItem('rapifit_cart', JSON.stringify(carrito));
    renderCarrito();
    actualizarContador();
}

function enviarWhatsApp() {
    if (carrito.length === 0) return alert("El carrito está vacío.");
    
    let mensaje = "¡Hola RapiFit! 🥗 Deseo realizar el siguiente pedido:\n\n";
    let total = 0;
    
    carrito.forEach((item, index) => {
        mensaje += `${index + 1}. ${item.nombre} - S/ ${item.precio.toFixed(2)}\n`;
        total += item.precio;
    });
    
    mensaje += `\n*Monto Total: S/ ${total.toFixed(2)}*`;
    mensaje += `\n\nPor favor, confirmen la recepción para coordinar el pago.`;

    const telefono = "51900000000"; // Reemplaza con tu número real
    window.open(`https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`);
}

// Actualiza el número del botón flotante al cargar el menú
document.addEventListener('DOMContentLoaded', actualizarContador);