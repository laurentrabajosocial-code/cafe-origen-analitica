const ventas = require("./datos");
const catalogo = require("./catalogo");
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
  clientesRecurrentesDobleFor,
  clientesRecurrentesSet,
  comprasPorCliente,
  comboRegalo,
  presupuestoExacto,
  serieDiaria,
  detalleMejorRacha,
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
console.log("CAFÉ ORIGEN | MOTOR ANALÍTICO v1.0");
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


encabezado("6. CLIENTES Y FRECUENCIAS");
const frecuencia = comprasPorCliente(ventas);
console.table(Array.from(frecuencia.comprasPorCliente, ([cliente, compras]) => ({
  Cliente: cliente, "Registros de compra": compras,
})));
console.log("Clientes recurrentes:", frecuencia.clientesRecurrentes.join(", "));

encabezado("7. COMBO DE REGALO Y PRESUPUESTO EXACTO");
const monto = 87000;
const combo = comboRegalo(catalogo, monto);
const porPunteros = presupuestoExacto(catalogo, monto);
console.log("Presupuesto:", formatearPesos(monto));
console.log("Complementos (Map):", combo ? combo.join(" + ") : "Sin combinación");
console.log("Dos punteros:", porPunteros ? porPunteros.join(" + ") : "Sin combinación");

encabezado("8. MEJOR RACHA DE TRES DÍAS CONSECUTIVOS");
const dias = serieDiaria(ventas, "2026-09-01", "2026-09-06");
console.table(dias.map(({ fecha, total }) => ({ Fecha: fecha, "Total COP": formatearPesos(total) })));
const racha = detalleMejorRacha(dias.map(dia => dia.total), 3);
if (racha) {
  console.log(`Del ${dias[racha.inicio].fecha} al ${dias[racha.fin].fecha}: ${formatearPesos(racha.total)}`);
}

encabezado("9. COMPARACIÓN DE CLIENTES RECURRENTES");
const antes = { operaciones: 0 };
const despues = { operaciones: 0 };
clientesRecurrentesDobleFor(ventas, antes);
clientesRecurrentesSet(ventas, despues);
console.table([
  { version: "v0.1", estrategia: "Doble ciclo", trabajo: antes.operaciones, unidad: "Pares" },
  { version: "v1.0", estrategia: "Set", trabajo: despues.operaciones, unidad: "Visitas" },
]);
console.log("Las mediciones para otros tamaños se generan con medir_recurrentes.js.");

console.log(`\n${"═".repeat(72)}`);
