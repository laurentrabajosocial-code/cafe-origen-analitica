# Café Origen: motor analítico de ventas v1.0

Proyecto de práctica en JavaScript (Node.js) que analiza los registros de ventas de Café Origen sin modificar los datos originales. Presenta indicadores de negocio y compara algoritmos iniciales con estrategias optimizadas.

## Requisitos y ejecución

Se requiere Node.js 18 o superior. No se necesitan instalar paquetes externos. Desde la carpeta del proyecto se ejecutan los siguientes comandos:

| Comando | Evidencia |
|---|---|
| `node src/explorar.js` | Exploración de los datos originales. |
| `node src/reporte_v01.js` | Reporte inicial de ventas v0.1. |
| `node src/verificar.js` | Pruebas automáticas de indicadores, equivalencias y casos borde. |
| `node src/medir.js` | Operaciones Big O y comparación de cadenas de métodos. |
| `node src/medir_recurrentes.js` | Comparación de clientes recurrentes antes y después. |
| `node src/medir_estrategias.js` | Comparación de combos, dos punteros y ventanas. |
| `node src/reporte.js` | Reporte final del motor v1.0. |

## Resultados principales

| Indicador | Resultado |
|---|---:|
| Total vendido | $985.000 COP |
| Unidades | 21 |
| Ticket promedio de 11 ventas válidas | $89.545,45 COP |
| Venta de mayor valor (id 10) | $168.000 COP |
| Clientes recurrentes | C01, C02, C03 |
| Combo de regalo por $87.000 | Origen Huila 500 g + Origen Sierra 500 g |
| Mejor racha de tres días (3 al 5 de septiembre) | $565.000 COP |

La venta con cero unidades se conserva y no se incluye en el denominador del ticket promedio. Las ciudades se normalizan para consolidar registros equivalentes. Los clientes recurrentes se calculan por frecuencia de registros, no por unidades.

## Evidencias de los tres días

| Versión | Contenido | Archivos principales |
|---|---|---|
| v0.1 | Arreglos, paralelos, ciclos, filtros, indicadores, agrupaciones y rankings. | src/reporte_v01.js, src/analitica.js, bitacora.md |
| v0.2 | Big O, operaciones, comparación temporal y espacial, informe de rendimiento. | src/medir.js, RENDIMIENTO.md |
| v1.0 | Set, Map, frecuencias, complementos, dos punteros, ventana deslizante, comparación antes/después. | src/analitica.js, src/reporte.js, src/medir_recurrentes.js, src/medir_estrategias.js |

La [bitácora](./bitacora.md) describe el diccionario, las trazas y los casos borde. El [informe de rendimiento](./RENDIMIENTO.md) contiene mediciones efectuadas, análisis de complejidad y proyecciones. Las etiquetas Git v0.1, v0.2 y v1.0 identifican las etapas de cierre.

## Organización

- datos.js: las 12 ventas originales.
- catalogo.js: catálogo derivado de los productos registrados.
- analitica.js: funciones de cálculo y estrategias comparables.
- generador.js: historiales sintéticos de varios tamaños.
- explorar.js, reporte_v01.js, reporte.js: salidas por consola.
- verificar.js: comprobación de los resultados.
- medir.js, medir_recurrentes.js, medir_estrategias.js: experimentos de rendimiento.

Los tiempos de ejecución pueden variar según el equipo. La comparación utiliza datos iguales dentro de cada experimento y conserva las implementaciones originales de referencia.
