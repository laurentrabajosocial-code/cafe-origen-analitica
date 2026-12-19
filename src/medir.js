const { performance } = require("node:perf_hooks");
const assert = require("node:assert/strict");
const { generarVentasNo } = require("./generador");
const {
  totalVendido,
  ventaMayor,
  totalPorCiudad,
  primeraVenta,
  totalCiudadCadena,
  totalCiudadUnaPasada,
} = require("./analitica");

const tamanos = [100, 1000, 10000, 100000];
const resultados = [];

for (const n of tamanos) {
  const ventas = generarVentasNo(n);
  if (ventas.length !== n) {
    throw new Error(`El generador devolvió ${ventas.length} ventas para n=${n}.`);
  }

  const contadorTotal = { operaciones: 0 };
  const contadorMayor = { operaciones: 0 };
  const contadorCiudad = { operaciones: 0 };
  const contadorPrimera = { operaciones: 0 };

  totalVendido(ventas, contadorTotal);
  ventaMayor(ventas, contadorMayor);
  totalPorCiudad(ventas, contadorCiudad);
  primeraVenta(ventas, contadorPrimera);

  resultados.push({
    n,
    totalVendido: contadorTotal.operaciones,
    ventaMayor: contadorMayor.operaciones,
    totalPorCiudad: contadorCiudad.operaciones,
    primeraVenta: contadorPrimera.operaciones,
  });
}

console.table(resultados);

const muestra = generarVentasNo(10000);
const ciudad = "Bogotá";
const coincidencias = muestra.filter(venta => venta.ciudad === ciudad).length;
const comparacion = [];

for (const [metodo, funcion, elementosTemporales] of [
  ["Cadena de métodos", totalCiudadCadena, muestra.length + 2 * coincidencias],
  ["Una pasada", totalCiudadUnaPasada, 0],
]) {
  const inicio = performance.now();
  const total = funcion(muestra, ciudad);
  comparacion.push({
    metodo,
    total,
    milisegundos: Number((performance.now() - inicio).toFixed(3)),
    elementosTemporales,
  });
}
assert.equal(comparacion[0].total, comparacion[1].total);
console.log("\nComparación de tiempo y arreglos temporales (10.000 ventas, misma muestra):");
console.table(comparacion);
