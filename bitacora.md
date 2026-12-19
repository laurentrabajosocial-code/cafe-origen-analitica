# Bitácora de análisis

## Diccionario de datos

| Propiedad | Tipo | Significado |
|---|---|---|
| `id` | número | Identifica cada venta. |
| `fecha` | texto | Día en que se hizo la venta (`AAAA-MM-DD`). |
| `cliente` | texto | Código del cliente. |
| `producto` | texto | Nombre y presentación del producto. |
| `ciudad` | texto | Ciudad donde se registró la venta. |
| `cantidad` | número | Cantidad de unidades de esa venta. |
| `precio` | número | Precio de una unidad del producto. |

## Casos borde detectados

- En la venta 5 la ciudad aparece como `"medellín "`: está en minúsculas y tiene un espacio al final.  dejar el dato así en la tabla. Cuando compare o agrupe ciudades, quitaré los espacios y no tendré en cuenta las mayúsculas.
- La venta 8 tiene `cantidad: 0`. La conservaré, pero cuenta como cero unidades y su valor también será cero.
- Los clientes `C01`, `C02` y `C03` aparecen varias veces. Para mí son compras distintas del mismo cliente, así que no voy a borrar esos registros.

Dejé las 12 ventas en `src/datos.js` tal como las recibí. Si necesito normalizar algún dato, lo haré al calcular los resultados y no cambiaré la tabla original.

## Plan de indicadores con ciclos

- **`valorVenta(venta)`**: recibir una venta, multiplicar `cantidad` por `precio` y devolver el resultado.
- **`totalVendido(ventas)`**: iniciar `total` en 0; recorrer las ventas con `for...of`; sumar `valorVenta(venta)` al acumulador; devolver `total`.
- **`unidadesVendidas(ventas)`**: iniciar `unidades` en 0; recorrer las ventas con `for...of`; sumar cada `venta.cantidad`; devolver `unidades`.
- **`ventaMayor(ventas)`**: si el arreglo está vacío, devolver `null`; iniciar `mayor` con la primera venta; recorrer con `for...of` y reemplazar `mayor` cuando una venta tenga un valor superior; devolver el registro completo.
- **`ticketPromedio(ventas)`**: iniciar `total` y el contador `cantidadVentasValidas` en 0; recorrer con `for...of`; si `venta.cantidad > 0`, sumar su valor e incrementar el contador; devolver 0 si no hay ventas válidas y, si las hay, `total / cantidadVentasValidas`.
- **`ventasPorCiudad(ventas, ciudad)`**: normalizar la ciudad solicitada con `trim().toLowerCase()` e iniciar `total` en 0; recorrer con `for...of`, normalizar la ciudad de cada registro y sumar su valor cuando coincida; devolver `total`.

## Casos de arreglo vacío

| Función | Resultado con `[]` | Decisión |
|---|---:|---|
| `totalVendido` | `0` | No hay valores que sumar. |
| `unidadesVendidas` | `0` | No hay unidades que sumar. |
| `ventaMayor` | `null` | No existe un registro mayor. |
| `ticketPromedio` | `0` | No hay ventas válidas; no se divide entre cero. |
| `ventasPorCiudad` | `0` | No hay ventas coincidentes. |
| `valorVenta` | No aplica | La función recibe una venta individual, no un arreglo. |

## Trazas manuales

### Total vendido

Se inicia `total` en 0 y se suma `cantidad × precio` en cada registro.

| Venta | Cálculo | Total acumulado |
|---:|---:|---:|
| 1 | 2 × 42.000 = 84.000 | 84.000 |
| 2 | 1 × 26.000 = 26.000 | 110.000 |
| 3 | 1 × 95.000 = 95.000 | 205.000 |
| 4 | 1 × 42.000 = 42.000 | 247.000 |
| 5 | 3 × 45.000 = 135.000 | 382.000 |
| 6 | 2 × 26.000 = 52.000 | 434.000 |
| 7 | 1 × 120.000 = 120.000 | 554.000 |
| 8 | 0 × 42.000 = 0 | 554.000 |
| 9 | 2 × 45.000 = 90.000 | 644.000 |
| 10 | 4 × 42.000 = 168.000 | 812.000 |
| 11 | 1 × 95.000 = 95.000 | 907.000 |
| 12 | 3 × 26.000 = 78.000 | 985.000 |

La traza manual da **985.000** y coincide con el resultado del programa.

### Unidades vendidas

Se inicia `unidades` en 0 y se acumula la cantidad de cada registro.

| Venta | Cantidad | Unidades acumuladas |
|---:|---:|---:|
| 1 | 2 | 2 |
| 2 | 1 | 3 |
| 3 | 1 | 4 |
| 4 | 1 | 5 |
| 5 | 3 | 8 |
| 6 | 2 | 10 |
| 7 | 1 | 11 |
| 8 | 0 | 11 |
| 9 | 2 | 13 |
| 10 | 4 | 17 |
| 11 | 1 | 18 |
| 12 | 3 | 21 |

La traza manual da **21 unidades** y coincide con el resultado del programa.

### Ventas de Medellín

La comparación con `trim().toLowerCase()` incluye la venta 5 aunque la ciudad esté escrita como `"medellín "`.

| Venta | Ciudad original | Valor | Total acumulado |
|---:|---|---:|---:|
| 1 | `Medellín` | 84.000 | 84.000 |
| 4 | `Medellín` | 42.000 | 126.000 |
| 5 | `medellín ` | 135.000 | 261.000 |
| 11 | `Medellín` | 95.000 | 356.000 |

El total para Medellín da **356.000**, igual que el resultado del programa.

## Resultados comprobados

Las funciones que reciben arreglos se prueban con la muestra completa, una venta y un arreglo vacío. `valorVenta` recibe la venta 1 y devuelve 84.000.

| Función | Muestra completa | Una venta (venta 1) | Arreglo vacío |
|---|---:|---:|---:|
| `totalVendido` | 985.000 | 84.000 | 0 |
| `unidadesVendidas` | 21 | 2 | 0 |
| `ventaMayor` | venta 10 (168.000) | venta 1 (registro completo) | `null` |
| `ticketPromedio` | 89.545,45 aprox. | 84.000 | 0 |
| `ventasPorCiudad(..., "Medellín")` | 356.000 | 84.000 | 0 |
