const assert = require("node:assert/strict");
const ventas = require("./datos");
const { totalPorCiudad, ventasDelDia } = require("./analitica");

const ciudades = totalPorCiudad(ventas);
const nombresCiudades = Object.keys(ciudades);
assert.equal(nombresCiudades.length, 4);
assert.equal(nombresCiudades.includes("Bogotá"), true);
assert.equal(ciudades.Bogotá, 276000);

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

console.log("Pruebas v0.1 aprobadas: agrupación de ciudades y resumen diario sin NaN.");
