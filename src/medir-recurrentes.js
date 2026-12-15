const { hrtime } = require("node:process");
const { clientesRecurrentes } = require("./analitica");
const { generarVentas } = require("./generador");

const tamanos = [1000, 2000, 4000, 8000, 16000];
const repeticiones = 3;
const resultados = [];

clientesRecurrentes(generarVentas(500));

for (const n of tamanos) {
  const tiemposMs = [];

  for (let repeticion = 1; repeticion <= repeticiones; repeticion += 1) {
    const ventas = generarVentas(n);
    const etiqueta = `clientesRecurrentes n=${n} prueba=${repeticion}`;
    console.time(etiqueta);
    const inicio = hrtime.bigint();
    clientesRecurrentes(ventas);
    tiemposMs.push(Number(hrtime.bigint() - inicio) / 1e6);
    console.timeEnd(etiqueta);
  }

  resultados.push({
    n,
    tiempoPromedioMs:
      tiemposMs.reduce((total, tiempo) => total + tiempo, 0) / repeticiones,
  });
}

console.table(resultados);
