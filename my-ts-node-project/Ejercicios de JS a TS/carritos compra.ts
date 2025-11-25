// -------------------------------
// Tipos
// -------------------------------
interface Producto {
  nombre: string;
  precio: number;
  stock: number;
}

interface ItemCarrito {
  nombre: string;
  cantidad: number;
}

// -------------------------------
// Datos
// -------------------------------
let productos: Producto[] = [
  { nombre: "manzana", precio: 1000, stock: 10 },
  { nombre: "pan", precio: 2000, stock: 5 },
  { nombre: "leche", precio: 3000, stock: 8 }
];

let carrito: ItemCarrito[] = [];

// -------------------------------
// Funciones
// -------------------------------
function agregarProducto(nombre: string, cantidad: number): string {
  // Buscar producto disponible
  let prod = productos.find(p => p.nombre === nombre);

  if (!prod) return "El producto no existe";
  if (prod.stock < cantidad) return "Stock insuficiente";

  // Agregar al carrito
  carrito.push({ nombre, cantidad });

  // Actualizar stock
  prod.stock -= cantidad;

  return "Producto agregado";
}

function mostrarCarrito(): string {
  let total = 0;

  let detalle = carrito
    .map(item => {
      let prod = productos.find(p => p.nombre === item.nombre);
      let precio = prod ? prod.precio * item.cantidad : 0;
      total += precio;
      return `${item.nombre} x${item.cantidad} = ${precio}`;
    })
    .join("\n");

  return `${detalle}\nTotal: ${total}`;
}

function simulacionCarrito(): void {
  const salida = document.getElementById("salida") as HTMLElement;
  let nombre = prompt("Producto (manzana/pan/leche):") ?? "";
  let cantidad = parseInt(prompt("Cantidad:") ?? "0");

  alert(agregarProducto(nombre, cantidad));
  salida.textContent = mostrarCarrito();
}
