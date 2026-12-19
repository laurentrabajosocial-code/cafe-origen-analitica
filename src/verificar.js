const assert = require("node:assert/strict");
const ventas = require("./datos");
const catalogo = require("./catalogo");
const { generarVentasNo } = require("./generador");
const {
  totalVendido,
  totalVendidoM,
  unidadesVendidas,
  unidadesVendidasM,
  ventasPorCiudad,
  ventasPorCiudadM,
  ticketPromedio,
  arreglosParalelos,
  totalArreglosParalelos,
  unidadesPorProducto,
  topProductosPorValor,
  ventaMayor,
  totalPorCiudad,
  primeraVenta,
  clientesRecurrentes,
  clientesRecurrentesDobleFor,
  clientesRecurrentesSet,
  comprasPorCliente,
  frecuenciasPrecios,
  comboRegaloDobleFor,
  comboRegalo,
  presupuestoExacto,
  serieDiaria,
  detalleMejorRacha,
  mejorRacha,
  mejorRachaFuerzaBruta,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  ventasDelDia,
} = require("./analitica");

const muestraGenerada = generarVentasNo(100);
assert.equal(muestraGenerada.length, 100);
const preciosPorProducto = {
  "Origen Huila 500 g": 42000,
  "Origen Nariño 250 g": 26000,
  "Origen Sierra 500 g": 45000,
  "Prensa francesa": 95000,
  "Molino manual": 120000,
};
const ciudadesPermitidas = ["Medellín", "Bogotá", "Cali", "Pereira"];
const fechasPermitidas = [
  "2026-09-01",
  "2026-09-02",
  "2026-09-03",
  "2026-09-04",
  "2026-09-05",
  "2026-09-06",
];
const clientesGenerados = new Set();

for (const venta of muestraGenerada) {
  assert.deepEqual(Object.keys(venta).sort(), [
    "cantidad",
    "ciudad",
    "cliente",
    "fecha",
    "id",
    "precio",
    "producto",
  ]);
  assert.equal(Number.isInteger(venta.id), true);
  assert.equal(venta.id >= 1 && venta.id <= 100, true);
  assert.equal(typeof venta.fecha, "string");
  assert.equal(typeof venta.cliente, "string");
  assert.equal(typeof venta.producto, "string");
  assert.equal(typeof venta.ciudad, "string");
  assert.equal(Number.isInteger(venta.precio), true);
  assert.equal(venta.cantidad >= 1 && venta.cantidad <= 5, true);
  assert.equal(Number.isInteger(venta.cantidad), true);
  assert.equal(Object.prototype.hasOwnProperty.call(preciosPorProducto, venta.producto), true);
  assert.equal(venta.precio, preciosPorProducto[venta.producto]);
  assert.equal(ciudadesPermitidas.includes(venta.ciudad), true);
  assert.equal(fechasPermitidas.includes(venta.fecha), true);
  assert.equal(venta.cliente.startsWith("C"), true);
  const numeroCliente = Number(venta.cliente.slice(1));
  assert.equal(numeroCliente >= 1 && numeroCliente <= Math.floor(100 / 3), true);
  clientesGenerados.add(venta.cliente);
}
assert.equal(clientesGenerados.size <= Math.floor(100 / 3), true);
assert.deepEqual(generarVentasNo(0), []);
assert.throws(() => generarVentasNo(-1), RangeError);

const contadorTotal = { operaciones: 0 };
const contadorMayor = { operaciones: 0 };
const contadorCiudad = { operaciones: 0 };
const contadorPrimera = { operaciones: 0 };
totalVendido(muestraGenerada, contadorTotal);
ventaMayor(muestraGenerada, contadorMayor);
totalPorCiudad(muestraGenerada, contadorCiudad);
primeraVenta(muestraGenerada, contadorPrimera);
assert.equal(contadorTotal.operaciones, 100);
assert.equal(contadorMayor.operaciones, 199);
assert.equal(contadorCiudad.operaciones, 200);
assert.equal(contadorPrimera.operaciones, 2);

const ciudades = totalPorCiudad(ventas);
const nombresCiudades = Object.keys(ciudades);
assert.equal(nombresCiudades.length, 4);
assert.equal(nombresCiudades.includes("Bogotá"), true);
assert.equal(ciudades.Bogotá, 276000);
assert.deepEqual(clientesRecurrentes(ventas), ["C01", "C02", "C03"]);

const ventasBogotaConFormatoVariado = [
  { ciudad: "Bogotá", cantidad: 1, precio: 10000 },
  { ciudad: " bogotá ", cantidad: 2, precio: 10000 },
];
const bogotaAgrupada = totalPorCiudad(ventasBogotaConFormatoVariado);
assert.equal(Object.keys(bogotaAgrupada).length, 1);
assert.equal(bogotaAgrupada.Bogotá, 30000);

const diaConVentas = ventasDelDia(ventas, "2026-09-01");
assert.deepEqual(diaConVentas, {
  fecha: "2026-09-01",
  cantidadVentas: 2,
  totalVendido: 110000,
  unidadesVendidas: 3,
  ticketPromedio: 55000,
});

const diaSinVentas = ventasDelDia(ventas, "2026-09-07");
assert.deepEqual(diaSinVentas, {
  fecha: "2026-09-07",
  cantidadVentas: 0,
  totalVendido: 0,
  unidadesVendidas: 0,
  ticketPromedio: 0,
});
assert.equal(Number.isNaN(diaSinVentas.ticketPromedio), false);

console.log("Pruebas aprobadas: generador, contadores y errores de agrupación/ticket.");

for (const datos of [ventas, [ventas[0]], []]) {
  const { cantidades, precios } = arreglosParalelos(datos);
  assert.equal(totalArreglosParalelos(cantidades, precios), totalVendido(datos));
  assert.equal(totalVendidoM(datos), totalVendido(datos));
  assert.equal(unidadesVendidasM(datos), unidadesVendidas(datos));
  assert.equal(ventasPorCiudadM(datos, " Medellín "), ventasPorCiudad(datos, " Medellín "));
}
assert.throws(() => totalArreglosParalelos([1], []), RangeError);
assert.equal(totalVendido(ventas), 985000);
assert.equal(unidadesVendidas(ventas), 21);
assert.equal(ventaMayor(ventas).id, 10);
assert.equal(ticketPromedio(ventas), 985000 / 11);
assert.equal(ventasPorCiudad(ventas, "medellín "), 356000);
assert.equal(ticketPromedio([]), 0);
assert.equal(ticketPromedio([ventas[7]]), 0);
assert.equal(ventaMayor([]), null);
assert.deepEqual(unidadesPorProducto([]), {});
assert.deepEqual(topProductosPorValor([]), []);
assert.deepEqual(topProductosPorValor(ventas), [
  { producto: "Origen Huila 500 g", valor: 294000 },
  { producto: "Origen Sierra 500 g", valor: 225000 },
  { producto: "Prensa francesa", valor: 190000 },
]);
console.log("Pruebas aprobadas: arreglos paralelos, métodos, indicadores y ranking.");

// Se comparan resultados sin exigir que las estructuras mantengan el mismo orden.
for (const datos of [
  [], [{ cliente: "A" }], [{ cliente: "A" }, { cliente: "B" }],
  [{ cliente: "A" }, { cliente: "B" }, { cliente: "A" }, { cliente: "A" }],
  ventas, generarVentasNo(1000),
]) {
  const inicial = clientesRecurrentesDobleFor(datos).sort();
  assert.deepEqual(clientesRecurrentesSet(datos).sort(), inicial);
  assert.deepEqual(comprasPorCliente(datos).clientesRecurrentes.sort(), inicial);
}
const frecuencia = comprasPorCliente(ventas);
assert.equal(frecuencia.comprasPorCliente.get("C01"), 3);
assert.equal(frecuencia.comprasPorCliente.get("C06"), 1);
assert.equal(frecuencia.comprasPorCliente.size, 8);

// El catálogo conserva los precios originales y no se modifica al ordenar.
const copiaCatalogo = JSON.stringify(catalogo);
for (const funcion of [comboRegaloDobleFor, comboRegalo, presupuestoExacto]) {
  assert.deepEqual(funcion(catalogo, 87000).sort(), ["Origen Huila 500 g", "Origen Sierra 500 g"]);
  assert.equal(funcion(catalogo, 10000), null);
  assert.equal(funcion([], 87000), null);
  assert.equal(funcion([{ producto: "A", precio: 5000 }], 10000), null);
  const iguales = [{ producto: "A", precio: 5000 }, { producto: "B", precio: 5000 }];
  assert.deepEqual(funcion(iguales, 10000).sort(), ["A", "B"]);
}
assert.equal(JSON.stringify(catalogo), copiaCatalogo);
assert.equal(frecuenciasPrecios([{ precio: 5000 }, { precio: 5000 }]).get(5000), 2);

const serie = serieDiaria(ventas, "2026-09-01", "2026-09-07");
const diarios = serie.map(dia => dia.total);
assert.deepEqual(diarios, [110000, 137000, 187000, 120000, 258000, 173000, 0]);
assert.deepEqual(detalleMejorRacha(diarios, 3), { inicio: 2, fin: 4, total: 565000 });
for (const [datos, k, esperado] of [
  [diarios, 3, 565000], [diarios, 1, 258000], [diarios, 7, 985000],
  [[], 1, null], [[1, 2], 3, null], [[1, 2], 0, null],
  [[1, 2], -1, null], [[1, 2], 1.5, null],
  [[-9, -2, -3], 2, -5], [[1, 1, 1], 2, 2],
]) {
  assert.equal(mejorRacha(datos, k), esperado);
  assert.equal(mejorRachaFuerzaBruta(datos, k), esperado);
}
assert.deepEqual(detalleMejorRacha([1, 1, 1], 2), { inicio: 0, fin: 1, total: 2 });
for (const datos of [ventas, [], generarVentasNo(10000)]) {
  assert.equal(totalCiudadCadena(datos, " Bogotá "), totalCiudadUnaPasada(datos, " Bogotá "));
}
const contadorBruto = { operaciones: 0 };
const contadorSet = { operaciones: 0 };
clientesRecurrentesDobleFor(ventas, contadorBruto);
clientesRecurrentesSet(ventas, contadorSet);
assert.equal(contadorBruto.operaciones, 66);
assert.equal(contadorSet.operaciones, 12);
console.log("Pruebas aprobadas: Set, Map, frecuencias, complementos, dos punteros y ventanas.");
