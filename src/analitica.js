function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
  return ventas.reduce((total, venta) => total + valorVenta(venta), 0);
}

module.exports = { valorVenta, totalVendido };
