const productos = [
  { producto: "Origen Huila 500 g", precio: 42000 },
  { producto: "Origen Nariño 250 g", precio: 26000 },
  { producto: "Origen Sierra 500 g", precio: 45000 },
  { producto: "Prensa francesa", precio: 95000 },
  { producto: "Molino manual", precio: 120000 },
];

const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];
const fechas = [
  "2026-09-01",
  "2026-09-02",
  "2026-09-03",
  "2026-09-04",
  "2026-09-05",
  "2026-09-06",
];

function elegirAleatorio(lista) {
  const indice = Math.floor(Math.random() * lista.length);
  return lista[indice];
}

function generarVentasNo(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("n debe ser un entero mayor o igual a cero.");
  }

  const cantidadClientes = Math.max(1, Math.floor(n / 3));
  const ventas = [];

  for (let indice = 0; indice < n; indice++) {
    const producto = elegirAleatorio(productos);
    const cliente = Math.floor(Math.random() * cantidadClientes) + 1;

    ventas.push({
      id: indice + 1,
      fecha: elegirAleatorio(fechas),
      cliente: `C${String(cliente).padStart(2, "0")}`,
      producto: producto.producto,
      ciudad: elegirAleatorio(ciudades),
      cantidad: Math.floor(Math.random() * 5) + 1,
      precio: producto.precio,
    });
  }

  return ventas;
}

module.exports = { generarVentasNo };
