# Café Origen Analítica v1.0

Motor de analítica de ventas para Café Origen. Procesa historiales de ventas y genera reportes ejecutivos con indicadores de negocio, análisis de clientes, productos estrella, combos de regalo, rachas semanales y optimización de presupuestos corporativos.

**Rendimiento**: O(n) para todas las funciones críticas. Reporte completo con 100.000 ventas en **~0,5 segundos**; 1.000.000 en **~3-5 segundos**.

---

## Instalación y ejecución

```bash
# Clonar y entrar
cd cafe-origen-analitica

# Reporte con datos reales del Día 1 (12 ventas)
node src/reporte.js

# Reporte con N ventas generadas aleatoriamente
node src/reporte.js 100000
```

### Comandos disponibles

| Comando | Qué hace |
|---------|----------|
| `node src/reporte.js` | Reporte ejecutivo con datos reales (12 ventas) |
| `node src/reporte.js 100000` | Reporte con 100.000 ventas generadas |
| `node src/verificar.js` | Verifica que indicadores con ciclos y métodos coincidan |
| `node src/medir.js` | Mide operaciones básicas (crecimiento lineal) |
| `node src/medir-recurrentes.js` | Mide tiempo de clientes recurrentes (crecimiento cuadrático en v0.1) |
| `node src/comparar-rendimiento.js` | Compara v0.1 vs v1.0 en clientes recurrentes |

---

## Estructura del proyecto

```
cafe-origen-analitica/
├── src/
│   ├── analitica.js           # Motor principal: indicadores, agrupaciones, recurrentes (O(n))
│   ├── analitica-instrumentada.js  # Versiones con contador de operaciones
│   ├── campana.js             # Análisis campaña: comboRegalo, productoEstrella, primerClienteUnico
│   ├── catalogo.js            # Catálogo de 8 productos con precios
│   ├── datos.js               # Datos reales Día 1 (12 ventas)
│   ├── generador.js           # Generador de ventas realistas (n ventas)
│   ├── medir.js               # Medición de operaciones O(n)
│   ├── medir-recurrentes.js   # Medición temporal clientes recurrentes
│   ├── reporte.js             # Reporte ejecutivo final (v1.0)
│   ├── ventana.js             # Ventana deslizante + dos punteros
│   ├── verificar.js           # Verificación ciclos vs métodos
│   └── comparar-rendimiento.js # Benchmark v0.1 vs v1.0
├── bitacora.md                # Bitácora completa: datos, planes, trazas, decisiones
├── RENDIMIENTO.md             # Documento técnico de rendimiento (Big O, proyecciones, comparación)
└── README.md                  # Este archivo
```

---

## Preguntas que responde el reporte

### Indicadores base (MiniRetos 1-3)
- ✅ Total vendido, unidades, ticket promedio, venta mayor
- ✅ Ventas por ciudad (normalizada), total por ciudad, unidades por producto
- ✅ Top 3 productos por ingreso

### Clientes (MiniReto 9)
- ✅ **Clientes recurrentes** (compraron ≥2 veces) — optimizado O(n) con Map
- ✅ **Primer cliente único** de la temporada (para cupón de regreso)

### Análisis comercial (MiniReto 10)
- ✅ **Combo de regalo**: dos productos que suman exactamente $87.000 (tarjeta regalo)
- ✅ **Producto estrella por ciudad**: el más vendido en cada ciudad

### Análisis temporal y presupuestario (MiniReto 11)
- ✅ **Mejor semana**: 7 días consecutivos con mayor total (ventana deslizante O(n))
- ✅ **Par más cercano al presupuesto**: dos productos que maximicen gasto sin superar límite (dos punteros O(n log n))

---

## Ejemplo de salida (datos reales)

```
============================================================
   REPORTE DE ANALÍTICA - CAFÉ ORIGEN v1.0
============================================================

--- 1. EXPLORACIÓN DE LA MUESTRA ---
Cantidad de registros: 12
Primer registro      : { id: 1, cliente: 'C01', producto: 'Origen Huila 500 g', ... }

--- 2. INDICADORES BASE ---
Total vendido        : $ 985.000
Unidades vendidas    : 21
Ticket promedio      : $ 82.083
Venta mayor          : { id: 10, cliente: 'C07', producto: 'Origen Huila 500 g', ... }

--- 3. AGRUPACIONES Y TOP K ---
Total por ciudad     : { medellín: 356000, bogotá: 276000, cali: 185000, pereira: 168000 }
Top 3 productos      : [ Origen Huila 500 g ($294k), Origen Sierra 500 g ($225k), Prensa francesa ($190k) ]

--- 4. CLIENTES RECURRENTES ---
Clientes con ≥2 compras: C01, C02, C03

--- 5. PRODUCTO ESTRELLA POR CIUDAD ---
Medellín: Origen Huila 500 g
Bogotá: Origen Nariño 250 g
Cali: Prensa francesa
Pereira: Origen Huila 500 g

--- 6. PRIMER CLIENTE ÚNICO (CUPÓN) ---
Cliente: C04 — enviar cupón de bienvenida/regreso

--- 7. COMBO DE REGALO ($87.000) ---
Origen Huila 500 g ($42.000) + Origen Sierra 500 g ($45.000) = $87.000 ✓

--- 8. MEJOR SEMANA ---
Mejor semana: día 24 a 30
Total: 3.670 mil pesos

--- 9. PAR MÁS CERCANO ---
$100.000: Filtros de papel x100 + Origen Huila 1 kg = $97.000
$140.000: Origen Sierra 500 g + Prensa francesa = $140.000 (exacto)
$40.000: Sin combinación posible
```

---

## Complejidades (Resumen)

| Función | Complejidad | Técnica |
|---------|-------------|---------|
| `totalVendido`, `ventaMayor`, `ticketPromedio` | O(n) | Un recorrido |
| `totalPorCiudad`, `unidadesPorProducto` | O(n) | Map de frecuencias |
| `clientesRecurrentes` | **O(n)** | Map de frecuencias (optimizado v1.0) |
| `productoEstrellaPorCiudad`, `primerClienteUnico` | O(n) | Maps anidados / dos recorridos |
| `comboRegalo` | O(n) | Map de complementos |
| `mejorSemana` | O(n) | Ventana deslizante |
| `parMasCercano` | O(n log n) | Sort + dos punteros |
| `topProductosPorValor` | O(n + p log p) | Reduce + sort |

> Ver `RENDIMIENTO.md` para tabla completa, proyecciones a 1M, comparación v0.1 vs v1.0 y análisis de riesgos.

---

## Datos de prueba

El generador (`src/generador.js`) crea ventas realistas:
- **Productos**: 8 del catálogo real
- **Ciudades**: 8 ciudades colombianas
- **Clientes**: entre 1 y n/3 clientes distintos (simula recurrencia)
- **Cantidades**: 1-5 unidades
- **Precios**: del catálogo oficial

```javascript
const { generarVentasNo } = require("./src/generador");
const ventas100k = generarVentasNo(100000);
```

---

## Documentación técnica

| Archivo | Contenido |
|---------|-----------|
| `bitacora.md` | Bitácora día a día: modelo de datos, planes, trazas, depuración, mediciones, decisiones |
| `RENDIMIENTO.md` | Complejidades Big O, justificaciones, proyecciones, comparación v0.1 vs v1.0, plan de optimización |
| `src/analitica.js` | Motor principal documentado con JSDoc |

---

## Verificación de calidad

```bash
# Verificar que ciclos y métodos producen lo mismo
node src/verificar.js
# Salida esperada:
# Total vendido: OK
# Unidades vendidas: OK
# Ventas por ciudad: OK
```

---

## Licencia

Uso interno - Café Origen / Nodo Digital