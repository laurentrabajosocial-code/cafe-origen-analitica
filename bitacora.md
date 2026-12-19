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

- En la venta 5 la ciudad aparece como `"medellín "`: está en minúsculas y tiene un espacio al final. El dato se conserva así en la tabla; al comparar o agrupar ciudades, se quitan los espacios sobrantes y se ignoran las mayúsculas.
- La venta 8 tiene `cantidad: 0`. El registro se conserva, pero cuenta como cero unidades y su valor también será cero.
- Los clientes `C01`, `C02` y `C03` aparecen varias veces. Se consideran compras distintas del mismo cliente, por lo que no se eliminan esos registros.

Las 12 ventas de `src/datos.js` se conservan tal como se recibieron. La normalización se realiza durante los cálculos, sin modificar la tabla original.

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

## Errores reportados y depuración v0.1

### Bogotá aparece dos veces

- **Síntoma:** Bogotá aparecía en dos grupos del reporte preliminar.
- **Entrada que lo produce:** dos registros de prueba con las ciudades `"Bogotá"` y `" bogotá "`.
- **Hipótesis:** la agrupación usaba el texto original de `ciudad` como clave, sin normalizarlo.
- **Prueba realizada:** `node src/verificar.js` agrupa ambos registros en una sola clave, `Bogotá`, con un total de 30.000. También comprueba que las ventas reales tengan un solo grupo Bogotá y sumen 276.000.
- **Causa:** los espacios sobrantes y las diferencias entre mayúsculas y minúsculas hacen que los textos sin normalizar sean claves distintas.
- **Corrección:** `totalPorCiudad` compara las ciudades normalizadas con `trim().toLowerCase()` y muestra el nombre con formato consistente.

### Ticket promedio `NaN` en un día sin ventas

- **Síntoma:** el ticket promedio mostraba `NaN` al consultar una fecha sin ventas.
- **Entrada que lo produce:** `ventasDelDia(ventas, "2026-09-07")`, fecha que no tiene registros.
- **Hipótesis:** el cálculo dividía el total entre cero ventas válidas.
- **Prueba realizada:** `node src/verificar.js` comprueba que el día devuelve cero ventas, cero total, cero unidades y ticket promedio 0; también comprueba que el ticket no sea `NaN`.
- **Causa:** dividir el total 0 entre un contador de ventas válidas igual a 0 produce `NaN`.
- **Corrección:** `ventasDelDia` devuelve ticket promedio 0 cuando el contador de ventas válidas es cero. El reporte además indica claramente que no hubo ventas registradas para esa fecha.

## Predicción antes de medir operaciones

Se cuenta una operación por cada elemento visitado y una operación adicional por cada comparación registrada en el contador.

| Función | Predicción | Si `n` se multiplica por 10 | Complejidad esperada |
|---|---|---:|---|
| `totalVendido` | Una visita por venta: `n` operaciones. | 10 veces más. | `O(n)` |
| `ventaMayor` | `n` visitas y `n - 1` comparaciones: `2n - 1`. | Aproximadamente 10 veces más. | `O(n)` |
| `totalPorCiudad` | Una visita y una comprobación de grupo por venta: `2n`. | 10 veces más. | `O(n)` |
| `primeraVenta` | Una comprobación de vacío y un acceso al primer registro: 2 operaciones para `n > 0`. | No aumenta. | `O(1)` |

## Resultados de medición

`node src/medir.js` generó un historial para cada tamaño y contó visitas y comparaciones. Aunque los datos se eligen al azar, el número de operaciones de estas implementaciones depende de `n` y se mantiene igual entre ejecuciones.

| `n` | `totalVendido` | `ventaMayor` | `totalPorCiudad` | `primeraVenta` |
|---:|---:|---:|---:|---:|
| 100 | 100 | 199 | 200 | 2 |
| 1.000 | 1.000 | 1.999 | 2.000 | 2 |
| 10.000 | 10.000 | 19.999 | 20.000 | 2 |
| 100.000 | 100.000 | 199.999 | 200.000 | 2 |

Al multiplicar `n` por 10, `totalVendido` y `totalPorCiudad` multiplican sus operaciones exactamente por 10. `ventaMayor` crece de 199 a 1.999, de 1.999 a 19.999 y de 19.999 a 199.999; el factor se acerca a 10 porque su fórmula es `2n - 1`. `primeraVenta` se mantiene en 2 operaciones.

## Clasificación Big O

- **`totalVendido`: `O(n)`.** El código visita cada venta una sola vez; la tabla muestra `n` operaciones.
- **`ventaMayor`: `O(n)`.** Hace `n` visitas y `n - 1` comparaciones con el máximo actual, para `2n - 1` operaciones. No compara cada venta con todas las demás.
- **`totalPorCiudad`: `O(n)`.** Hace una visita y una comprobación de grupo por venta, para `2n` operaciones.
- **`primeraVenta`: `O(1)`.** Solo comprueba si el arreglo está vacío y accede al primer registro; el conteo se mantiene en 2 aunque `n` llegue a 100.000.

Las mediciones coinciden con la predicción: tres funciones crecen linealmente y la lectura de la primera venta permanece constante. Ninguna de estas implementaciones usa ciclos anidados, por lo que su trabajo no crece como `O(n²)`.


## Arreglos paralelos y métodos de arreglo (Día 1)

Se separan las cantidades y los precios en dos arreglos paralelos. El índice de cada elemento mantiene la relación con su venta original. Para los tres primeros registros se obtienen cantidades [2, 1, 1] y precios [42000, 26000, 95000]; los productos de estas posiciones suman 205.000. Para las 12 ventas, la suma es 985.000.

Las funciones con sufijo M utilizan map, filter y reduce. Se verifica que generen los mismos resultados que las versiones con ciclos en la muestra completa, una venta y el arreglo vacío. Se mantiene el reporte inicial en src/reporte_v01.js.

## Día 2: el reporte que se volvió lento

El algoritmo inicial de clientes recurrentes compara todos los pares de registros. Para cinco ventas realiza diez comparaciones. El contador registra 499.500 pares con 1.000 ventas, 1.999.000 con 2.000 y 7.998.000 con 4.000. Las mediciones, proyecciones y el análisis de espacio se detallan en RENDIMIENTO.md.

La cadena map/filter/map/reduce y el ciclo de una pasada producen el mismo total de Bogotá sobre la misma muestra. Se comprueba que la cadena crea arreglos adicionales. La complejidad temporal es lineal en ambos casos, pero la memoria auxiliar favorece el ciclo.

Se identifica el uso de tablas de búsqueda como mejora prioritaria para clientes recurrentes.

## Día 3: de la fuerza bruta a las estrategias optimizadas

### Clientes recurrentes y tablas de búsqueda

Se define como recurrente al cliente que aparece en dos o más registros. Se mantiene la versión original de doble ciclo para comparación y se incorpora una versión con Set de vistos y Set de recurrentes. Se añade un Map para contar las compras y obtener frecuencias.

En la muestra se identifica a C01 (3 registros), C02 (2) y C03 (2). C06 aparece una vez, incluso cuando su venta tiene cero unidades. En una secuencia A, B, A, A, la salida contiene A una sola vez. Se verifica el arreglo vacío, un cliente, clientes sin repeticiones y una muestra generada de 1.000 registros.

### Combos de regalo y frecuencias

El catálogo se deriva de los cinco productos de la muestra original. Se busca una pareja de artículos diferentes por un monto exacto. La solución inicial compara pares; la optimizada consulta en un Map la diferencia entre el presupuesto y el precio actual. Por ejemplo, para 87.000 se busca el complemento de 42.000, que es 45.000. El resultado es Origen Huila 500 g y Origen Sierra 500 g.

Se comprueba un presupuesto sin solución, el catálogo vacío, un único artículo y dos artículos distintos del mismo precio. No se reutiliza una posición del catálogo para completar ella sola el presupuesto. La tabla de frecuencias registra cuántos artículos tienen cada precio.

### Presupuesto exacto con dos punteros

Se ordena una copia del catálogo de menor a mayor precio. El puntero izquierdo comienza en el precio mínimo y el derecho en el máximo. Si la suma supera el presupuesto, se mueve el derecho; si es menor, se mueve el izquierdo. Para 87.000, la secuencia de sumas es 146.000, 121.000, 71.000 y 87.000. Al coincidir se devuelve la pareja; si los punteros se cruzan, no existe solución. El catálogo original se mantiene intacto.

### Mejor racha con ventana deslizante

La serie diaria conserva el orden de fechas y asigna cero a fechas sin ventas. Con k = 3 se calcula la primera ventana y luego se actualiza retirando el primer valor anterior y sumando el nuevo día.

| Ventana | Total (COP) |
|---|---:|
| 1 al 3 de septiembre | 434.000 |
| 2 al 4 de septiembre | 444.000 |
| 3 al 5 de septiembre | 565.000 |
| 4 al 6 de septiembre | 551.000 |

La mejor racha corresponde al 3, 4 y 5 de septiembre por 565.000. Se verifica que la fuerza bruta y la ventana devuelvan el mismo resultado. Las entradas con k = 0, k negativo, no entero, mayor que la longitud o arreglo vacío devuelven null. En empate se conserva la primera ventana.

### Lanzamiento v1.0

Se ejecutan el reporte inicial, el reporte final, las pruebas y las mediciones. La versión final conserva los resultados de v0.1, reporta los clientes recurrentes, la pareja de 87.000 y la mejor racha de 565.000. RENDIMIENTO.md contiene las operaciones, las mediciones reales, las proyecciones distinguidas de los tiempos observados y las justificaciones de complejidad.
