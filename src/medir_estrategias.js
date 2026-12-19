const assert = require("node:assert/strict");
const { performance } = require("node:perf_hooks");
const {
  comboRegaloDobleFor, comboRegalo, presupuestoExacto,
  mejorRachaFuerzaBruta, mejorRacha,
} = require("./analitica");

function medir(n, estrategia, funcion, ...argumentos) {
  const contador = { operaciones: 0 };
  const inicio = performance.now();
  const valor = funcion(...argumentos, contador);
  const tiempoMs = Number((performance.now() - inicio).toFixed(3));
  return { n, estrategia, operaciones: contador.operaciones, tiempoMs, valor };
}

const filas = [];
for (const n of [100, 1000, 4000]) {
  const catalogo = Array.from({ length: n }, (_, i) => ({
    producto: "Producto " + (i + 1),
    precio: i + 100,
  }));
  // Un presupuesto inferior al mínimo obliga a buscar hasta agotar la entrada.
  const pares = [
    medir(n, "Combo: fuerza bruta", comboRegaloDobleFor, catalogo, 1),
    medir(n, "Combo: Map", comboRegalo, catalogo, 1),
    medir(n, "Presupuesto: dos punteros", presupuestoExacto, catalogo, 1),
  ];
  for (const fila of pares) assert.equal(fila.valor, null);
  filas.push(...pares);

  const totales = Array.from({ length: n }, (_, i) => (i % 7 + 1) * 1000);
  const k = Math.floor(n / 2);
  const fuerzaBruta = medir(n, "Racha: fuerza bruta", mejorRachaFuerzaBruta, totales, k);
  const optimizada = medir(n, "Racha: ventana", mejorRacha, totales, k);
  assert.equal(fuerzaBruta.valor, optimizada.valor);
  filas.push(fuerzaBruta, optimizada);
}
console.table(filas);
console.log("El contador de dos punteros no incluye las comparaciones internas de sort.");
