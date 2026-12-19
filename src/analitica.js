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

function clientesRecurrentesDobleFor(ventas, contador) {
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


// Una marca indica si el cliente ya apareció; la segunda evita duplicados.
function clientesRecurrentesSet(ventas, contador) {
  const vistos = new Set();
  const recurrentes = new Set();
  for (const { cliente } of ventas) {
    registrarOperacion(contador);
    if (vistos.has(cliente)) recurrentes.add(cliente);
    else vistos.add(cliente);
  }
  return [...recurrentes];
}

// La tabla de frecuencias cuenta registros, incluso ventas de cero unidades.
function comprasPorCliente(ventas, contador) {
  const frecuencias = new Map();
  for (const { cliente } of ventas) {
    registrarOperacion(contador);
    frecuencias.set(cliente, (frecuencias.get(cliente) || 0) + 1);
  }
  const recurrentes = [];
  for (const [cliente, compras] of frecuencias) {
    registrarOperacion(contador);
    if (compras >= 2) recurrentes.push(cliente);
  }
  return { comprasPorCliente: frecuencias, clientesRecurrentes: recurrentes };
}

function clientesRecurrentes(ventas, contador) {
  return clientesRecurrentesSet(ventas, contador);
}

function frecuenciasPrecios(catalogo) {
  const frecuencias = new Map();
  for (const { precio } of catalogo) {
    frecuencias.set(precio, (frecuencias.get(precio) || 0) + 1);
  }
  return frecuencias;
}

// Fuerza bruta: cada par de artículos distintos se examina una vez.
function comboRegaloDobleFor(catalogo, monto, contador) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      registrarOperacion(contador);
      if (catalogo[i].precio + catalogo[j].precio === monto) {
        return [catalogo[i].producto, catalogo[j].producto];
      }
    }
  }
  return null;
}

// Se consulta primero el complemento; así no se reutiliza el mismo artículo.
function comboRegalo(catalogo, monto, contador) {
  const porPrecio = new Map();
  for (const articulo of catalogo) {
    registrarOperacion(contador);
    const faltante = monto - articulo.precio;
    if (porPrecio.has(faltante)) {
      return [porPrecio.get(faltante).producto, articulo.producto];
    }
    porPrecio.set(articulo.precio, articulo);
  }
  return null;
}

// Dos punteros: el catálogo se ordena en una copia, sin modificar la entrada.
function presupuestoExacto(catalogo, monto, contador) {
  const ordenado = [...catalogo].sort((a, b) => a.precio - b.precio);
  let izquierda = 0;
  let derecha = ordenado.length - 1;
  while (izquierda < derecha) {
    registrarOperacion(contador);
    const suma = ordenado[izquierda].precio + ordenado[derecha].precio;
    if (suma === monto) {
      return [ordenado[izquierda].producto, ordenado[derecha].producto];
    }
    if (suma < monto) izquierda++;
    else derecha--;
  }
  return null;
}

// Se incluyen días sin ventas con valor cero para conservar la continuidad.
function serieDiaria(ventas, desde, hasta) {
  const totales = new Map();
  for (const venta of ventas) {
    totales.set(venta.fecha, (totales.get(venta.fecha) || 0) + valorVenta(venta));
  }
  const resultado = [];
  const dia = new Date(desde + "T00:00:00Z");
  const fin = new Date(hasta + "T00:00:00Z");
  while (dia <= fin) {
    const fecha = dia.toISOString().slice(0, 10);
    resultado.push({ fecha, total: totales.get(fecha) || 0 });
    dia.setUTCDate(dia.getUTCDate() + 1);
  }
  return resultado;
}

function ventanaValida(datos, k) {
  return Number.isInteger(k) && k > 0 && k <= datos.length;
}

function mejorRachaFuerzaBruta(totales, k, contador) {
  if (!ventanaValida(totales, k)) return null;
  let mejor = -Infinity;
  for (let inicio = 0; inicio <= totales.length - k; inicio++) {
    let suma = 0;
    for (let j = inicio; j < inicio + k; j++) {
      registrarOperacion(contador);
      suma += totales[j];
    }
    if (suma > mejor) mejor = suma;
  }
  return mejor;
}

// Al desplazar la ventana, sale el día anterior y entra un día nuevo.
function detalleMejorRacha(totales, k, contador) {
  if (!ventanaValida(totales, k)) return null;
  let suma = 0;
  for (let i = 0; i < k; i++) {
    registrarOperacion(contador);
    suma += totales[i];
  }
  let mejor = { inicio: 0, fin: k - 1, total: suma };
  for (let i = k; i < totales.length; i++) {
    registrarOperacion(contador);
    suma += totales[i] - totales[i - k];
    if (suma > mejor.total) {
      mejor = { inicio: i - k + 1, fin: i, total: suma };
    }
  }
  return mejor;
}

function mejorRacha(totales, k, contador) {
  const mejor = detalleMejorRacha(totales, k, contador);
  return mejor === null ? null : mejor.total;
}

module.exports = {
  clientesRecurrentesDobleFor,
  clientesRecurrentesSet,
  comprasPorCliente,
  frecuenciasPrecios,
  comboRegaloDobleFor,
  comboRegalo,
  presupuestoExacto,
  serieDiaria,
  mejorRachaFuerzaBruta,
  detalleMejorRacha,
  mejorRacha,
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
