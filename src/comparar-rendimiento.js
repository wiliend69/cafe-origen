const { generarVentasNo } = require("./generador");
const { clientesRecurrentes: clientesRecurrentesOptimizado } = require("./analitica");

/**
 * Versión v0.1 original (O(n²)) - para comparación
 */
function clientesRecurrentesV01(ventas) {
  const recurrentes = [];

  for (let i = 0; i < ventas.length; i += 1) {
    for (let j = i + 1; j < ventas.length; j += 1) {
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

function medir(fn, ventas, label) {
  const inicio = process.hrtime.bigint();
  const resultado = fn(ventas);
  const fin = process.hrtime.bigint();
  const ms = Number(fin - inicio) / 1e6;
  console.log(`${label}: ${ms.toFixed(2)} ms (${(ms/1000).toFixed(2)} s)`);
  return ms;
}

async function main() {
  const tamanos = [10000, 100000];

  console.log("=== COMPARACIÓN v0.1 vs v1.0 ===\n");

  for (const n of tamanos) {
    console.log(`\n--- n = ${n.toLocaleString()} ---`);
    const ventas = generarVentasNo(n);

    // v0.1 (solo para n=10000, para 100000 sería muy lento)
    if (n <= 10000) {
      const t01 = medir(clientesRecurrentesV01, ventas, "v0.1 (O(n²))");
      const t10 = medir(clientesRecurrentesOptimizado, ventas, "v1.0 (O(n))");
      console.log(`Speedup: ${(t01 / t10).toFixed(0)}x más rápido`);
    } else {
      // Para 100k solo medimos v1.0
      const t10 = medir(clientesRecurrentesOptimizado, ventas, "v1.0 (O(n))");
      console.log("v0.1 omitido (tardaría ~minutos)");
    }
  }

  // Test completo del reporte
  console.log("\n--- REPORTE COMPLETO ---");
  const { execSync } = require("child_process");

  for (const n of [10000, 100000]) {
    console.log(`\nReporte v1.0 con ${n.toLocaleString()} ventas:`);
    const inicio = process.hrtime.bigint();
    execSync(`node src/reporte.js ${n}`, { cwd: __dirname, stdio: "ignore" });
    const fin = process.hrtime.bigint();
    const ms = Number(fin - inicio) / 1e6;
    console.log(`  Tiempo total: ${ms.toFixed(2)} ms (${(ms/1000).toFixed(2)} s)`);
  }
}

main();