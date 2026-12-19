const ventas = require("./datos");

// El catálogo se obtiene de los productos y precios originales, sin duplicados.
const porProducto = new Map();
for (const { producto, precio } of ventas) {
  porProducto.set(producto, { producto, precio });
}

module.exports = Array.from(porProducto.values());
