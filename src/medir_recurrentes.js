const { performance } = require("node:perf_hooks");
const { generarVentasNo } = require("./generador");
const { clientesRecurrentes } = require("./analitica");

const tamanos = [1000, 2000, 4000];
const resultados = [];

for (const n of tamanos) {
  const ventas = generarVentasNo(n);
  const etiqueta = `clientesRecurrentes n=${n}`;

  console.time(etiqueta);
  const inicio = performance.now();
  const contador = { operaciones: 0 };
  clientesRecurrentes(ventas, contador);
  const tiempoMs = performance.now() - inicio;
  console.timeEnd(etiqueta);

  resultados.push({
    n,
    paresComparados: contador.operaciones,
    tiempoMs: Number(tiempoMs.toFixed(3)),
  });
}

console.table(resultados);
