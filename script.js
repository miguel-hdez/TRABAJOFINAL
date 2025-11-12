const catalogo = document.getElementById("catalogo-productos");
const listaCarrito = document.getElementById("lista-carrito");
const totalHTML = document.getElementById("total");

const carrito = {
  items: [],
  agregarItem(producto) {
    this.items.push(producto);
    this.renderizarCarrito();
  },
  calcularTotal() {
    return this.items.reduce((total, item) => total + item.price, 0).toFixed(2);
  },
  renderizarCarrito() {
    listaCarrito.innerHTML = "";
    this.items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = `${item.title} - $${item.price}`;
      listaCarrito.appendChild(li);
    });
    totalHTML.textContent = `Total: $${this.calcularTotal()}`;
  },
};

// Cargar productos desde la API
async function cargarProductos() {
  try {
    const respuesta = await fetch("https://fakestoreapi.com/products");
    const productos = await respuesta.json();

    productos.forEach((producto, i) => {
      // Descripción personalizada
      const descripciones = [
        "Perfecto para regalo o uso personal.",
        "Diseño moderno y duradero.",
        "Garantía y satisfacción asegurada.",
        "Ideal para uso diario con materiales de alta calidad.",
        "Producto exclusivo disponible por tiempo limitado.",
      ];
      const descripcion = descripciones[i % descripciones.length];

      const card = document.createElement("div");
      card.classList.add("producto");
      card.innerHTML = `
        <img src="${producto.image}" alt="${producto.title}">
        <h3>${producto.title}</h3>
        <p class="precio">$${producto.price}</p>
        <p>${descripcion}</p>
        <button class="agregar-carrito">Añadir al carrito</button>
      `;
      card.querySelector("button").addEventListener("click", () => {
        carrito.agregarItem(producto);
      });
      catalogo.appendChild(card);
    });
  } catch (error) {
    console.error("Error al cargar los productos", error);
  }
}

cargarProductos();
