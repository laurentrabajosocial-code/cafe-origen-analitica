const ventas = require("./datos");
const {
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
} = require("./analitica");

console.log("Tablero de ventas");
console.log("Total vendido:", totalVendido(ventas));
console.log("Unidades vendidas:", unidadesVendidas(ventas));
console.log("Venta más grande:", ventaMayor(ventas));
console.log("Ticket promedio:", ticketPromedio(ventas));

console.log("Cantidad de registros:", ventas.length);
console.log("Primer registro:", ventas[0]);
console.log("Último registro:", ventas[ventas.length - 1]);
console.log("Producto en la posición 4:", ventas[4].producto);
console.table(ventas);
