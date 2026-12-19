const assert = require("node:assert/strict");
const { performance } = require("node:perf_hooks");
const { generarVentasNo } = require("./generador");
const {
  clientesRecurrentesDobleFor,
  clientesRecurrentesSet,
  comprasPorCliente,
} = require("./analitica");

const resultados = [];
const tamanos = [1000, 2000, 4000, 100000];

for (const n of tamanos) {
  const ventas = generarVentasNo(n);
  const metodos = [
    ["Doble ciclo v0.1", clientesRecurrentesDobleFor],
    ["Set v1.0", clientesRecurrentesSet],
    ["Map v1.0", (datos, contador) => comprasPorCliente(datos, contador).clientesRecurrentes],
  ];
  let referencia = null;

  for (const [metodo, funcion] of metodos) {
    // Se evita ejecutar la fuerza bruta sobre 100.000 registros.
    if (n === 100000 && metodo.startsWith("Doble")) {
      resultados.push({ n, metodo, operaciones: "No ejecutado", tiempoMs: "—" });
      continue;
    }
    const contador = { operaciones: 0 };
    const inicio = performance.now();
    const lista = funcion(ventas, contador);
    const tiempo = performance.now() - inicio;
    const ordenados = [...lista].sort();
    if (referencia === null) referencia = ordenados;
    else assert.deepEqual(ordenados, referencia);
    resultados.push({
      n, metodo, operaciones: contador.operaciones,
      tiempoMs: Number(tiempo.toFixed(3)),
    });
  }
}
console.table(resultados);
