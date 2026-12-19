const ventas = require("./datos");
const {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
} = require("./analitica");

function formatearPesos(valor, decimales = 0) {
  return `$ ${valor.toLocaleString("es-CO", {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  })}`;
}

function encabezado(titulo) {
  console.log(`\n${titulo}`);
  console.log("─".repeat(72));
}

console.log("═".repeat(72));
console.log("CAFÉ ORIGEN | MOTOR ANALÍTICO v0.1");
console.log("═".repeat(72));

encabezado("1. RESUMEN GENERAL");
const mayor = ventaMayor(ventas);
console.log(`Total vendido:       ${formatearPesos(totalVendido(ventas))}`);
console.log(`Unidades vendidas:   ${unidadesVendidas(ventas).toLocaleString("es-CO")}`);
console.log(
  `Venta más grande:    ${
    mayor
      ? `#${mayor.id} ${mayor.producto} (${formatearPesos(valorVenta(mayor))})`
      : "No hay ventas registradas."
  }`,
);
console.log(`Ticket promedio:     ${formatearPesos(ticketPromedio(ventas), 2)}`);

encabezado("2. VENTAS POR CIUDAD");
const totalesCiudad = totalPorCiudad(ventas);
const filasCiudad = [];
for (const ciudad of Object.keys(totalesCiudad)) {
  filasCiudad.push({
    Ciudad: ciudad,
    "Total vendido": formatearPesos(totalesCiudad[ciudad]),
  });
}
console.table(filasCiudad);

encabezado("3. UNIDADES POR PRODUCTO");
const unidadesProducto = unidadesPorProducto(ventas);
const filasUnidades = [];
for (const producto of Object.keys(unidadesProducto)) {
  filasUnidades.push({
    Producto: producto,
    Unidades: unidadesProducto[producto].toLocaleString("es-CO"),
  });
}
console.table(filasUnidades);

encabezado("4. TOP 3 DE PRODUCTOS POR VALOR");
const topProductos = topProductosPorValor(ventas, 3);
const filasTop = [];
let puesto = 1;
for (const producto of topProductos) {
  filasTop.push({
    Puesto: puesto,
    Producto: producto.producto,
    "Valor vendido": formatearPesos(producto.valor),
  });
  puesto++;
}
console.table(filasTop);

encabezado("5. RESUMEN DIARIO");
for (const fecha of ["2026-09-01", "2026-09-07"]) {
  const resumen = ventasDelDia(ventas, fecha);
  console.log(`\nFecha: ${resumen.fecha}`);
  if (resumen.cantidadVentas === 0) {
    console.log("Sin ventas registradas para esta fecha.");
  }
  console.log(`Ventas registradas: ${resumen.cantidadVentas.toLocaleString("es-CO")}`);
  console.log(`Total vendido:      ${formatearPesos(resumen.totalVendido)}`);
  console.log(`Unidades vendidas:  ${resumen.unidadesVendidas.toLocaleString("es-CO")}`);
  console.log(`Ticket promedio:    ${formatearPesos(resumen.ticketPromedio, 2)}`);
}

console.log(`\n${"═".repeat(72)}`);
