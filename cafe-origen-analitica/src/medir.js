const { generarVentas } = require("./generador");
const {
  totalVendido,
  ventaMayor,
  totalPorCiudad,
  primeraVenta,
} = require("./analitica-instrumentada");

const tamanos = [100, 1000, 10000, 100000];
const resultados = [];

for (const n of tamanos) {
  const ventas = generarVentas(n);
  const contadores = {
    totalVendido: { operaciones: 0 },
    ventaMayor: { operaciones: 0 },
    totalPorCiudad: { operaciones: 0 },
    primeraVenta: { operaciones: 0 },
  };

  totalVendido(ventas, contadores.totalVendido);
  ventaMayor(ventas, contadores.ventaMayor);
  totalPorCiudad(ventas, contadores.totalPorCiudad);
  primeraVenta(ventas, contadores.primeraVenta);

  resultados.push({
    n,
    totalVendido: contadores.totalVendido.operaciones,
    ventaMayor: contadores.ventaMayor.operaciones,
    totalPorCiudad: contadores.totalPorCiudad.operaciones,
    primeraVenta: contadores.primeraVenta.operaciones,
  });
}

console.table(resultados);
