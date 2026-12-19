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
