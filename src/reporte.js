const { generarVentasNo } = require("./generador");
const {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventasMayor,
  ticketPromedio,
  ventasPorCiudad,
  clientesRecurrentes,
  totalPorCiudad,
  unidadesPorProducto,
  productosOrdenados,
} = require("./analitica");
const {
  productoEstrellaPorCiudad,
  primerClienteUnico,
} = require("./campana");
const {
  mejorSemana,
  parMasCercano,
} = require("./ventana");
const { catalogo } = require("./catalogo");

/**
 * Genera ventas si se pasa n como argumento, sino usa datos del Día 1.
 * Uso: node src/reporte.js [n]
 */
function obtenerVentas() {
  const arg = process.argv[2];
  if (arg && !isNaN(arg) && Number(arg) > 0) {
    const n = Number(arg);
    console.log(`\n[Generando ${n.toLocaleString()} ventas aleatorias...]\n`);
    return generarVentasNo(n);
  }
  return require("./datos");
}

// ==============================================================
// REPORTE PRINCIPAL
// ==============================================================
const ventas = obtenerVentas();
const esGenerado = process.argv[2] !== undefined;

console.log("============================================================");
console.log(`   REPORTE DE ANALÍTICA - CAFÉ ORIGEN v1.0${esGenerado ? " (generado)" : ""}  `);
console.log("============================================================\n");

// -----------------------------------------------------------------------------
// 1. EXPLORACIÓN INICIAL DE DATOS (MiniReto 1)
// -----------------------------------------------------------------------------
console.log("--- 1. EXPLORACIÓN DE LA MUESTRA (MiniReto 1) ---");
console.log("Cantidad de registros:", ventas.length.toLocaleString());
if (ventas.length > 0) {
  console.log("Primer registro      :", ventas[0]);
  console.log("Último registro      :", ventas.at(-1));
}
console.log();

// -----------------------------------------------------------------------------
// 2. INDICADORES BASE (MiniReto 2)
// -----------------------------------------------------------------------------
console.log("--- 2. INDICADORES BASE (MiniReto 2) ---");
if (ventas.length > 0) {
  console.log("Valor primera venta  : $", valorVenta(ventas[0]).toLocaleString("es-CO"));
}
console.log("Total vendido        : $", totalVendido(ventas).toLocaleString("es-CO"));
console.log("Unidades vendidas    :", unidadesVendidas(ventas).toLocaleString());
console.log("Venta mayor          :", ventasMayor(ventas));
console.log("Ticket promedio      : $", ticketPromedio(ventas).toLocaleString("es-CO"));
console.log();

// -----------------------------------------------------------------------------
// 3. AGRUPACIONES Y RANKINGS (MiniReto 3)
// -----------------------------------------------------------------------------
console.log("--- 3. AGRUPACIONES Y TOP K (MiniReto 3) ---");
console.log("Total por ciudad     :", totalPorCiudad(ventas));
console.log("Unidades por producto:", unidadesPorProducto(ventas));
console.log("Top 3 productos      :", productosOrdenados(ventas).slice(0, 3));
console.log();

// -----------------------------------------------------------------------------
// 4. CLIENTES RECURRENTES OPTIMIZADO (MiniReto 9)
// -----------------------------------------------------------------------------
console.log("--- 4. CLIENTES RECURRENTES OPTIMIZADO (MiniReto 9) ---");
const recurrentes = clientesRecurrentes(ventas);
console.log("Clientes con ≥2 compras:", recurrentes.length > 0 ? recurrentes.join(", ") : "Ninguno");
console.log("Total recurrentes:", recurrentes.length);
console.log();

// -----------------------------------------------------------------------------
// 5. PRODUCTO ESTRELLA POR CIUDAD (MiniReto 10)
// -----------------------------------------------------------------------------
console.log("--- 5. PRODUCTO ESTRELLA POR CIUDAD (MiniReto 10) ---");
const estrellas = productoEstrellaPorCiudad(ventas);
for (const [ciudad, producto] of Object.entries(estrellas)) {
  console.log(`  ${ciudad.charAt(0).toUpperCase() + ciudad.slice(1)}: ${producto}`);
}
console.log();

// -----------------------------------------------------------------------------
// 6. PRIMER CLIENTE ÚNICO - CUPÓN DE REGRESO (MiniReto 10)
// -----------------------------------------------------------------------------
console.log("--- 6. PRIMER CLIENTE ÚNICO - CUPÓN DE REGRESO (MiniReto 10) ---");
const clienteUnico = primerClienteUnico(ventas);
if (clienteUnico) {
  console.log(`  Cliente: ${clienteUnico} — enviar cupón de bienvenida/regreso`);
} else {
  console.log("  No hay clientes con una sola compra.");
}
console.log();

// -----------------------------------------------------------------------------
// 7. COMBO DE REGALO SUGERIDO (MiniReto 10)
// -----------------------------------------------------------------------------
console.log("--- 7. COMBO DE REGALO SUGERIDO - Tarjeta $87.000 (MiniReto 10) ---");
const combo = require("./campana").comboRegalo(catalogo, 87000);
if (combo) {
  const p1 = catalogo.find(p => p.producto === combo[0]);
  const p2 = catalogo.find(p => p.producto === combo[1]);
  console.log(`  ${combo[0]} ($${p1.precio.toLocaleString("es-CO")})`);
  console.log(`+ ${combo[1]} ($${p2.precio.toLocaleString("es-CO")})`);
  console.log(`= $${(p1.precio + p2.precio).toLocaleString("es-CO")} ✓`);
} else {
  console.log("  No hay combinación exacta para $87.000");
}
console.log();

// -----------------------------------------------------------------------------
// 8. MEJOR SEMANA - VENTANA DESLIZANTE (MiniReto 11)
// -----------------------------------------------------------------------------
console.log("--- 8. MEJOR SEMANA - VENTANA DESLIZANTE (MiniReto 11) ---");
// Para datos generados, crear totales diarios simulados
let diasParaSemana;
if (esGenerado) {
  // Agrupar ventas generadas por día (usar fecha)
  const porDia = new Map();
  for (const v of ventas) {
    if (v.cantidad > 0) {
      const total = v.cantidad * v.precio;
      porDia.set(v.fecha, (porDia.get(v.fecha) || 0) + total);
    }
  }
  diasParaSemana = Array.from(porDia.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([, total]) => Math.round(total / 1000)); // en miles
} else {
  // Datos reales de septiembre (en miles)
  diasParaSemana = [320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370];
}

if (diasParaSemana.length >= 7) {
  const semana = mejorSemana(diasParaSemana, 7);
  console.log(`  Mejor semana: día ${semana.inicio + 1} a ${semana.inicio + 7}`);
  console.log(`  Total: ${semana.total.toLocaleString()} mil pesos`);
  console.log(`  Detalle: ${diasParaSemana.slice(semana.inicio, semana.inicio + 7).join(" + ")} = ${semana.total}`);
} else {
  console.log("  Insuficientes días para calcular semana (mínimo 7)");
}
console.log();

// -----------------------------------------------------------------------------
// 9. PAR MÁS CERCANO - PRESUPUESTO CORPORATIVO (MiniReto 11)
// -----------------------------------------------------------------------------
console.log("--- 9. PAR MÁS CERCANO - PRESUPUESTO CORPORATIVO (MiniReto 11) ---");
[100000, 140000, 40000].forEach(presupuesto => {
  const par = parMasCercano(catalogo, presupuesto);
  if (par) {
    const suma = par[0].precio + par[1].precio;
    console.log(`  $${presupuesto.toLocaleString("es-CO")}: ${par[0].producto} + ${par[1].producto} = $${suma.toLocaleString("es-CO")}`);
  } else {
    console.log(`  $${presupuesto.toLocaleString("es-CO")}: Sin combinación posible`);
  }
});
console.log();

// -----------------------------------------------------------------------------
// 10. VERIFICACIÓN DE INMUTABILIDAD (MiniReto 4)
// -----------------------------------------------------------------------------
console.log("--- 10. VERIFICACIÓN DE INMUTABILIDAD (MiniReto 4) ---");
if (!esGenerado) {
  const datosOriginales = require("./datos");
  console.log("¿Sigue teniendo 12 registros? :", ventas.length === 12);
  console.log("¿El primero sigue siendo ID 1?:", ventas[0].id === 1);
} else {
  console.log("Datos generados: verificación de inmutabilidad no aplica (nuevo arreglo cada ejecución).");
}
console.log("============================================================");