# Café Origen: informe de rendimiento v0.2

## Propósito y criterios de medición

Se analiza el comportamiento del motor analítico cuando aumenta el historial de ventas. La variable n representa el número de ventas; c, las ciudades distintas; p, los productos distintos; u, los clientes distintos; y r, los clientes recurrentes.

El archivo src/medir.js cuenta visitas, comparaciones y accesos definidos en la implementación. Estos contadores no representan todas las instrucciones de JavaScript. El archivo src/medir_recurrentes.js utiliza performance.now() para medir tiempos en milisegundos. Las muestras son generadas aleatoriamente; se excluye la generación de datos del intervalo medido. El tiempo depende del equipo, de los datos y del motor de JavaScript.

## Operaciones observadas

| Ventas (n) | Total vendido | Venta mayor | Total por ciudad | Primera venta |
|---:|---:|---:|---:|---:|
| 100 | 100 | 199 | 200 | 2 |
| 1.000 | 1.000 | 1.999 | 2.000 | 2 |
| 10.000 | 10.000 | 19.999 | 20.000 | 2 |
| 100.000 | 100.000 | 199.999 | 200.000 | 2 |

Las funciones lineales multiplican aproximadamente por diez su trabajo al multiplicar n por diez. La lectura de la primera venta mantiene dos operaciones para arreglos no vacíos. Con un arreglo vacío solo realiza una comprobación.

## Complejidad temporal y espacial

El espacio indicado incluye estructuras auxiliares y resultados construidos, pero no el arreglo de entrada. Las operaciones de búsqueda en tablas se consideran de costo esperado constante.

| Algoritmo | Tiempo | Espacio | Justificación |
|---|---|---|---|
| valorVenta | O(1) | O(1) | Una multiplicación. |
| primeraVenta | O(1) | O(1) | Acceso directo al índice cero. |
| totalVendido | O(n) | O(1) | Un recorrido y un acumulador. |
| unidadesVendidas | O(n) | O(1) | Suma las cantidades en un recorrido. |
| ventaMayor | O(n) | O(1) | Conserva únicamente la venta mayor. |
| ticketPromedio | O(n) | O(1) | Total y contador de registros válidos. |
| ventasPorCiudad / totalCiudadUnaPasada | O(n) | O(1) | Compara cada ciudad y acumula. |
| totalPorCiudad | O(n) esperado | O(c) | Un total por ciudad normalizada. |
| unidadesPorProducto | O(n) esperado | O(p) | Un acumulador por producto. |
| topProductosPorValor | O(n + p log p) esperado | O(p) | Agrupa y ordena los p productos. |
| ventasDelDia | O(n) | O(1) | Resume los registros con la fecha indicada sin un arreglo intermedio. |
| arreglosParalelos | O(n) | O(n) | Construye dos arreglos de longitud n. |
| totalArreglosParalelos | O(n) | O(1) | Multiplica y acumula por índice. |
| totalVendidoM / unidadesVendidasM | O(n) | O(n) | map crea un arreglo antes de reduce. |
| ventasPorCiudadM | O(n) | O(n) | filter y map crean arreglos intermedios. |
| totalCiudadCadena | O(n) | O(n) | Encadena map, filter, map y reduce. |
| clientesRecurrentes (versión original) | O(n²) comparaciones de pares; O(n³) peor caso total | O(r) | Dos ciclos anidados y búsqueda includes sobre los recurrentes cuando hay coincidencias. |
| generarVentasNo | O(n) | O(n) | Construye un historial sintético. |

## El reporte que se volvió lento

Para cinco registros se comparan 4 + 3 + 2 + 1 = 10 pares. En general se hacen n(n-1)/2 comparaciones de clientes. Esta cantidad es cuadrática. La comprobación adicional con includes puede aumentar el costo total en el peor caso, hasta una cota cúbica.

Se registró una ejecución de la versión original:

| n | Pares comparados | Tiempo (ms) |
|---:|---:|---:|
| 1.000 | 499.500 | 5,284 |
| 2.000 | 1.999.000 | 14,626 |
| 4.000 | 7.998.000 | 48,225 |

Al duplicar n, las comparaciones se acercan a cuatro veces las originales. Si se proyecta únicamente el componente cuadrático a partir de 4.000 ventas, 100.000 ventas tomarían alrededor de 30 segundos y 1.000.000 alrededor de 50 minutos. Son proyecciones ilustrativas, no mediciones ni garantías: includes, los datos y el entorno pueden alterar los tiempos.

Para el negocio, realizar tantas comparaciones implica que el reporte puede tardar mucho al crecer el historial. Se propone utilizar tablas de búsqueda para evitar comparar cada venta con todas las demás.

## Tiempo, memoria y cadenas de métodos

Ambos algoritmos calculan las ventas de Bogotá sobre la misma muestra de 10.000 registros. En una ejecución se obtuvo:

| Estrategia | Total (COP) | Tiempo (ms) | Elementos de arreglos temporales |
|---|---:|---:|---:|
| Cadena de métodos | 492.201.000 | 0,909 | 14.916 |
| Una pasada | 492.201.000 | 0,714 | 0 |

Si m ventas pertenecen a Bogotá, el primer map crea n elementos, filter crea m y el segundo map crea m. La cantidad de elementos creados es n + 2m; no equivale a bytes ni a memoria simultánea exacta. La cadena realiza como máximo cuatro recorridos lineales. O(4n) se simplifica a O(n). La versión de una pasada conserva solo variables y tiene espacio O(1).

## Riesgos y acciones de mejora

- Los clientes recurrentes son la principal prioridad: las búsquedas repetidas pueden sustituirse por Set y Map.
- El ranking depende de los productos distintos: ordenar p productos es más económico que ordenar las n ventas.
- Las cadenas de arreglos son claras, pero cuando el volumen crece se recomienda una pasada si únicamente se necesita un total.
- La normalización de las ciudades y los controles de arreglos vacíos evitan resultados incorrectos.

La eficiencia de la versión final se contrasta en el apartado de comparación v1.0.

# Comparación y lanzamiento v1.0

## Optimización de clientes recurrentes

Se conserva la implementación anterior en clientesRecurrentesDobleFor, mientras que clientesRecurrentes utiliza Set. comprasPorCliente emplea Map para calcular frecuencias y filtrar los clientes recurrentes. Se cuenta cada registro de venta, independientemente de su cantidad de unidades.

| Estrategia | Tiempo | Espacio | Trabajo instrumentado |
|---|---|---|---|
| Doble ciclo e includes | O(n²) pares; O(n³) en el peor caso total | O(r) | Comparaciones de pares; no cuenta el interior de includes. |
| Dos Set | O(n) esperado | O(u) | Una visita por venta. |
| Map de frecuencias | O(n + u) = O(n) esperado | O(u) | n visitas y u frecuencias revisadas. |

Se ejecutó node src/medir_recurrentes.js con cada estrategia aplicada a la misma muestra de cada tamaño. Los resultados se compararon ordenados, excluyendo el ordenamiento de la medición.

| Ventas | Pares (doble ciclo) | Visitas (Set) | Visitas + frecuencias (Map) | Doble ciclo (ms) | Set (ms) | Map (ms) |
|---:|---:|---:|---:|---:|---:|---:|
| 1.000 | 499.500 | 1.000 | 1.322 | 6,338 | 0,452 | 0,668 |
| 2.000 | 1.999.000 | 2.000 | 2.641 | 13,910 | 0,291 | 0,345 |
| 4.000 | 7.998.000 | 4.000 | 5.256 | 47,278 | 0,407 | 0,388 |
| 100.000 | No ejecutado | 100.000 | 131.678 | — | 19,580 | 44,696 |

Para 4.000 ventas se pasa de 7.998.000 comparaciones a 4.000 visitas con Set. Se trata de unidades de trabajo distintas, no de un factor exacto de aceleración. Se obtienen los mismos clientes recurrentes y se evita ejecutar la fuerza bruta sobre 100.000 ventas. Ambas versiones con tablas procesaron 100.000 registros en menos de un segundo en esta ejecución; no se garantiza el mismo tiempo en otro equipo.

## Otras estrategias de optimización

En esta sección m es el tamaño del catálogo, d la cantidad de días y k la longitud de ventana.

| Algoritmo | Tiempo | Espacio | Explicación |
|---|---|---|---|
| frecuenciasPrecios | O(m) esperado | O(m) | Agrupa los precios del catálogo. |
| comboRegaloDobleFor | O(m²) | O(1) | Examina pares de artículos. |
| comboRegalo | O(m) esperado | O(m) | Busca el precio faltante en un Map de artículos ya visitados. |
| presupuestoExacto | O(m log m) típico con ordenamiento; O(m) recorrido posterior | O(m) | Ordena una copia y mueve dos índices desde los extremos. |
| serieDiaria | O(n + d) esperado | O(n + d) | Agrupa por fecha y genera cada día del intervalo, incluso si su total es cero. |
| mejorRachaFuerzaBruta | O((d-k+1)k), acotado por O(dk) | O(1) | Recalcula cada ventana de k días. |
| detalleMejorRacha / mejorRacha | O(d) | O(1) | Calcula la primera suma y actualiza la ventana sin volver a sumar los k días. |

Se ejecutó node src/medir_estrategias.js con catálogos sintéticos sin combinación posible y ventanas de tamaño k = d/2. Se comprueba la igualdad de resultados antes de registrar la comparación.

| Tamaño | Combo por pares | Combo Map | Dos punteros* | Racha por fuerza bruta | Ventana deslizante |
|---:|---:|---:|---:|---:|---:|
| 100 | 4.950 | 100 | 99 | 2.550 | 100 |
| 1.000 | 499.500 | 1.000 | 999 | 250.500 | 1.000 |
| 4.000 | 7.998.000 | 4.000 | 3.999 | 4.002.000 | 4.000 |

*Se cuentan solamente desplazamientos/comparaciones de los punteros, no las comparaciones internas de sort. En este experimento el catálogo sintético ya está ordenado por precio, aunque la función siempre ordena una copia. La tabla de ventanas cuenta sumas en la fuerza bruta y visitas/actualizaciones en la optimizada.

## Conclusión

El motor mantiene los indicadores originales y agrega análisis de clientes, combinaciones y rachas. La memoria adicional de Set y Map se justifica por la reducción del trabajo. Las estrategias de dos punteros y ventana deslizante evitan examinar todas las combinaciones o recalcular todas las sumas. El archivo src/verificar.js comprueba las equivalencias, resultados de negocio y casos borde.
