
// PRODUCTOS DISPONIBLES EN LA TIENDA

const productos = [

    { id: 1, nombre: "Figura de Batman", precio: 35000 },
    { id: 2, nombre: "Figura del Joker", precio: 30000 },
    { id: 3, nombre: "Taza Batman", precio: 12000 },
    { id: 4, nombre: "Remera Batman", precio: 18000 },
    { id: 5, nombre: "Mochila Gotham", precio: 42000 },
    { id: 6, nombre: "Llavero Batman", precio: 8000 }

];


// RECUPERAR EL CARRITO GUARDADO

let carrito = JSON.parse(localStorage.getItem("gothamCarrito")) || [];


// AGREGAR PRODUCTOS AL CARRITO

function agregarAlCarrito(id) {

    const productoEncontrado = productos.find(
        producto => producto.id === id
    );

    const productoEnCarrito = carrito.find(
        producto => producto.id === id
    );

    if (productoEnCarrito) {

        productoEnCarrito.cantidad++;

    } else {

        carrito.push({
            ...productoEncontrado,
            cantidad: 1
        });

    }

    actualizarCarrito();

}


// AUMENTAR LA CANTIDAD DE UN PRODUCTO

function aumentarCantidad(id) {

    const producto = carrito.find(
        producto => producto.id === id
    );

    producto.cantidad++;

    actualizarCarrito();

}


// DISMINUIR LA CANTIDAD DE UN PRODUCTO

function disminuirCantidad(id) {

    const producto = carrito.find(
        producto => producto.id === id
    );

    if (producto.cantidad > 1) {

        producto.cantidad--;

    } else {

        eliminarDelCarrito(id);

        return;

    }

    actualizarCarrito();

}


// ELIMINAR UN PRODUCTO DEL CARRITO

function eliminarDelCarrito(id) {

    carrito = carrito.filter(
        producto => producto.id !== id
    );

    actualizarCarrito();

}


// ACTUALIZAR EL CARRITO

function actualizarCarrito() {

    const contenedor = document.getElementById("carrito-container");

    const totalElemento = document.getElementById("total");

    const contadorElemento = document.getElementById("contador-carrito");

    contenedor.innerHTML = "";

    let total = 0;
    let cantidadTotal = 0;

    if (carrito.length === 0) {

        contenedor.innerHTML = `
            <p class="carrito-vacio">
                Tu carrito está vacío.
            </p>
        `;

    }

    carrito.forEach(producto => {

        const subtotal = producto.precio * producto.cantidad;

        total += subtotal;

        cantidadTotal += producto.cantidad;

        const item = document.createElement("div");

        item.classList.add("item-carrito");

        item.innerHTML = `
            <div>
                <strong>${producto.nombre}</strong>

                <p>Precio: $${producto.precio.toLocaleString("es-AR")}</p>

                <p>Subtotal: $${subtotal.toLocaleString("es-AR")}</p>
            </div>

            <div>
                <button onclick="disminuirCantidad(${producto.id})">
                    -
                </button>

                <span>${producto.cantidad}</span>

                <button onclick="aumentarCantidad(${producto.id})">
                    +
                </button>

                <button onclick="eliminarDelCarrito(${producto.id})">
                    Eliminar
                </button>
            </div>
        `;

        contenedor.appendChild(item);

    });

    totalElemento.textContent = total.toLocaleString("es-AR");

    if (contadorElemento) {
        contadorElemento.textContent = cantidadTotal;
    }

    // GUARDAR EL CARRITO EN LOCALSTORAGE

    localStorage.setItem("gothamCarrito", JSON.stringify(carrito));

}




actualizarCarrito();

// FINALIZACIÓN DE LA COMPRA

function finalizarCompra() {

    if (carrito.length === 0) {

        document.getElementById("mensaje-compra").textContent =
            "Tu carrito está vacío. Agregá productos antes de comprar.";

        return;

    }

    document.getElementById("mensaje-compra").textContent =
        "¡Gracias por tu compra! Tu pedido fue registrado correctamente.";

    carrito = [];

    actualizarCarrito();

}

// OBTENER PRODUCTOS DESDE UNA API

fetch("https://fakestoreapi.com/products")

    .then(response => response.json())

    .then(data => {

        const contenedor = document.getElementById("productos-container");

        contenedor.innerHTML = "";

        data.forEach(producto => {

    contenedor.innerHTML += `
        <article class="producto">

            <img src="${producto.image}" alt="${producto.title}">

            <h3>${producto.title}</h3>

            <p>${producto.description}</p>

            <p class="precio">$${producto.price}</p>

            <button onclick="agregarProductoAPI(${producto.id})">
                Agregar al carrito
            </button>

        </article>
    `;



        });

    })

    .catch(error => {

        console.error("Error al obtener productos:", error);

        document.getElementById("productos-container").innerHTML =
            "<p>No se pudieron cargar los productos.</p>";

    });

    // AGREGAR PRODUCTOS DE LA API AL CARRITO


function agregarProductoAPI(id) {

    fetch("https://fakestoreapi.com/products/" + id)

        .then(response => response.json())

        .then(producto => {

            // Convertir dólares a pesos argentinos

            const precioEnPesos = producto.price * 1500; //se toma el dolar a 1500 para que puedan sumarse

            const productoEncontrado = carrito.find(
                item => item.id === "api-" + producto.id
            );

            if (productoEncontrado) {

                productoEncontrado.cantidad++;

            } else {

                carrito.push({

                    id: "api-" + producto.id,
                    nombre: producto.title,
                    precio: precioEnPesos,
                    cantidad: 1

                });

            }

            actualizarCarrito();

        })

        .catch(error => console.error("Error al agregar producto:", error));

}
