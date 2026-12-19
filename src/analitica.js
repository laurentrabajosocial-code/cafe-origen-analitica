function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function registrarOperacion(contador) {
  if (contador) {
    contador.operaciones++;
  }
}

function totalVendido(ventas, contador) {
  let total = 0;

  for (const venta of ventas) {
    registrarOperacion(contador);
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

function ventaMayor(ventas, contador) {
  let mayor = null;
  let primera = true;

  for (const venta of ventas) {
    registrarOperacion(contador);
    if (primera) {
      mayor = venta;
      primera = false;
      continue;
    }

    registrarOperacion(contador);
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

function totalPorCiudad(ventas, contador) {
  const totales = {};

  for (const venta of ventas) {
    registrarOperacion(contador);
    const ciudad = mostrarCiudad(venta.ciudad);
    registrarOperacion(contador);
    const totalActual = Object.prototype.hasOwnProperty.call(totales, ciudad)
      ? totales[ciudad]
      : 0;
    totales[ciudad] = totalActual + valorVenta(venta);
  }

  return totales;
}

function primeraVenta(ventas, contador) {
  registrarOperacion(contador);
  if (ventas.length === 0) return null;

  registrarOperacion(contador);
  return ventas[0];
}

function clientesRecurrentes(ventas, contador) {
  const recurrentes = [];

  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      registrarOperacion(contador);
      if (
        ventas[i].cliente === ventas[j].cliente &&
        !recurrentes.includes(ventas[i].cliente)
      ) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }

  return recurrentes;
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


// Las cantidades y precios conservan el mismo índice de cada venta.
function arreglosParalelos(ventas) {
  return {
    cantidades: ventas.map(venta => venta.cantidad),
    precios: ventas.map(venta => venta.precio),
  };
}

function totalArreglosParalelos(cantidades, precios) {
  if (cantidades.length !== precios.length) {
    throw new RangeError("Los arreglos deben tener la misma longitud.");
  }
  let total = 0;
  for (let i = 0; i < cantidades.length; i++) {
    total += cantidades[i] * precios[i];
  }
  return total;
}

// Estas versiones permiten comparar ciclos y métodos de arreglos.
function totalVendidoM(ventas) {
  return ventas.map(valorVenta).reduce((total, valor) => total + valor, 0);
}

function unidadesVendidasM(ventas) {
  return ventas.map(venta => venta.cantidad).reduce((total, cantidad) => total + cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
  const buscada = normalizarCiudad(ciudad);
  return ventas
    .filter(venta => normalizarCiudad(venta.ciudad) === buscada)
    .map(valorVenta)
    .reduce((total, valor) => total + valor, 0);
}

// La cadena construye tres arreglos antes de sumar.
function totalCiudadCadena(ventas, ciudad) {
  const buscada = normalizarCiudad(ciudad);
  return ventas
    .map(venta => ({ ciudad: normalizarCiudad(venta.ciudad), valor: valorVenta(venta) }))
    .filter(registro => registro.ciudad === buscada)
    .map(registro => registro.valor)
    .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
  return ventasPorCiudad(ventas, ciudad);
}

module.exports = {
  totalCiudadCadena,
  totalCiudadUnaPasada,
  arreglosParalelos,
  totalArreglosParalelos,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  totalPorCiudad,
  primeraVenta,
  clientesRecurrentes,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
};
