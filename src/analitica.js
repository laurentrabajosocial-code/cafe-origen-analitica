function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
  let total = 0;

  for (const venta of ventas) {
    total += valorVenta(venta);
  }

  return total;
}

function unidadesVendidas(ventas) {
  let unidades = 0;

  for (const venta of ventas) {
    unidades += venta.cantidad;
  }

  return unidades;
}

function ventaMayor(ventas) {
  if (ventas.length === 0) return null;

  let mayor = ventas[0];

  for (const venta of ventas) {
    if (valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }

  return mayor;
}

function ticketPromedio(ventas) {
  let total = 0;
  let cantidadVentasValidas = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      cantidadVentasValidas++;
    }
  }

  if (cantidadVentasValidas === 0) return 0;
  return total / cantidadVentasValidas;
}

function ventasPorCiudad(ventas, ciudad) {
  const ciudadBuscada = normalizarCiudad(ciudad);
  let total = 0;

  for (const venta of ventas) {
    const ciudadVenta = normalizarCiudad(venta.ciudad);

    if (ciudadVenta === ciudadBuscada) {
      total += valorVenta(venta);
    }
  }

  return total;
}

function normalizarCiudad(ciudad) {
  return ciudad.trim().toLowerCase();
}

function mostrarCiudad(ciudad) {
  const nombre = normalizarCiudad(ciudad);
  return nombre.charAt(0).toUpperCase() + nombre.slice(1);
}

function totalPorCiudad(ventas) {
  const totales = {};

  for (const venta of ventas) {
    const ciudad = mostrarCiudad(venta.ciudad);
    const totalActual = Object.prototype.hasOwnProperty.call(totales, ciudad)
      ? totales[ciudad]
      : 0;
    totales[ciudad] = totalActual + valorVenta(venta);
  }

  return totales;
}

function unidadesPorProducto(ventas) {
  const unidades = {};

  for (const venta of ventas) {
    const producto = venta.producto;
    const unidadesActuales = Object.prototype.hasOwnProperty.call(unidades, producto)
      ? unidades[producto]
      : 0;
    unidades[producto] = unidadesActuales + venta.cantidad;
  }

  return unidades;
}

function topProductosPorValor(ventas, cantidad = 3) {
  const valoresPorProducto = {};

  for (const venta of ventas) {
    const producto = venta.producto;
    const valorActual = Object.prototype.hasOwnProperty.call(
      valoresPorProducto,
      producto,
    )
      ? valoresPorProducto[producto]
      : 0;
    valoresPorProducto[producto] = valorActual + valorVenta(venta);
  }

  const productos = [];
  for (const producto of Object.keys(valoresPorProducto)) {
    productos.push({
      producto,
      valor: valoresPorProducto[producto],
    });
  }

  productos.sort((a, b) => b.valor - a.valor);
  return productos.slice(0, cantidad);
}

function ventasDelDia(ventas, fecha) {
  let cantidadVentas = 0;
  let cantidadVentasValidas = 0;
  let total = 0;
  let unidades = 0;

  for (const venta of ventas) {
    if (venta.fecha === fecha) {
      cantidadVentas++;
      total += valorVenta(venta);
      unidades += venta.cantidad;

      if (venta.cantidad > 0) {
        cantidadVentasValidas++;
      }
    }
  }

  const ticketPromedio =
    cantidadVentasValidas === 0 ? 0 : total / cantidadVentasValidas;

  return {
    fecha,
    cantidadVentas,
    totalVendido: total,
    unidadesVendidas: unidades,
    ticketPromedio,
  };
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
};
