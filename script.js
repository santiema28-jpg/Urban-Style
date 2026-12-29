const API = "http://127.0.0.1:8000";

let carrito = [];

async function cargarProductos() {
    const contenedor = document.getElementById("lista-productos");

    try {
        const respuesta = await fetch(`${API}/productos`);

        if (!respuesta.ok) throw new Error();

        const productos = await respuesta.json();

        contenedor.innerHTML = "";

const imagenes = {
    1: "Imagenes/remera.jpg",
    2: "Imagenes/buzo.jpg",
    3: "Imagenes/pantalon.jpg",
    4: "Imagenes/campera.jpg"
};

        productos.forEach(producto => {
            contenedor.innerHTML += `
                <div class="producto">
                 <img
        src="${imagenes[producto.id] || ""}"
        alt="${producto.nombre}"
        style="width:100%; height:220px; object-fit:contain; margin-bottom:15px;"
    >
                    <h3>${producto.nombre}</h3>
                    <p>Precio: $${producto.precio.toLocaleString("es-AR")}</p>
                    <button onclick="agregarCarrito(${producto.id})">
                        Agregar al carrito
                    </button>
                </div>
            `;
        });

    } catch {
        contenedor.textContent = "No se pudieron cargar los productos.";
    }
}

async function agregarCarrito(id) {
    const respuesta = await fetch(`${API}/productos/${id}`);
    const producto = await respuesta.json();

    if (producto.error) return;

    carrito.push(producto);
    mostrarCarrito();
}

function mostrarCarrito() {
    const lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";

    let total = 0;

    carrito.forEach(producto => {
        lista.innerHTML += `
            <p>${producto.nombre} - $${producto.precio}</p>
        `;
        total += producto.precio;
    });

    document.getElementById("total").textContent =
        `Total: $${total.toLocaleString("es-AR")}`;
}

async function finalizarCompra() {
    const cliente = document.getElementById("cliente").value.trim();
    const mensaje = document.getElementById("mensaje");

    if (!cliente || carrito.length === 0) {
        mensaje.textContent = "Ingresá tu nombre y agregá productos.";
        return;
    }

    const total = carrito.reduce(
        (suma, producto) => suma + producto.precio, 0
    );

    try {
        const respuesta = await fetch(`${API}/pedidos`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                cliente: cliente,
                productos: carrito.map(p => p.nombre),
                total: total
            })
        });

        if (!respuesta.ok) throw new Error();

        const pedido = await respuesta.json();

        mensaje.textContent =
            `¡Pedido registrado! Número: ${pedido.id}`;

        carrito = [];
        mostrarCarrito();
        document.getElementById("cliente").value = "";

    } catch {
        mensaje.textContent = "No se pudo registrar el pedido.";
    }
}

cargarProductos();
