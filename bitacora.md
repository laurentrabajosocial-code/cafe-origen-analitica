# Bitácora

## Diccionario de datos

| Propiedad | Tipo | Significado |
|---|---|---|
| `id` | número | Identificador único de la venta. |
| `fecha` | texto | Fecha en que se registró la venta, con formato `AAAA-MM-DD`. |
| `cliente` | texto | Código que identifica al cliente. |
| `producto` | texto | Nombre y presentación del producto vendido. |
| `ciudad` | texto | Ciudad asociada a la venta. |
| `cantidad` | número | Unidades vendidas en el registro. |
| `precio` | número | Precio por unidad. |

## Casos borde detectados

- **Ciudad con formato inconsistente:** la venta 5 tiene `"medellín "` en vez de `"Medellín"` (minúsculas y espacio final). Conservaré el valor original en `ventas`; para agrupar o comparar ciudades, quitaré espacios y normalizaré mayúsculas/minúsculas.
- **Cantidad igual a cero:** la venta 8 tiene `cantidad: 0`. La mantendré sin modificar y su valor de venta será cero; no la contaré como unidades vendidas.
- **Clientes repetidos:** `C01`, `C02` y `C03` aparecen en más de un registro. Los trataré como compras distintas del mismo cliente, no como duplicados que deban eliminarse.

La tabla de `src/datos.js` conserva los doce registros y sus valores tal como fueron recibidos. Las decisiones de normalización se aplicarán en los cálculos, no sobre los datos de entrada.
