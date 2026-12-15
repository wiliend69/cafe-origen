const { generarVentasNo } = require("./generador");
const {
  totalVendido,
  ventaMayor,
  totalPorCiudad,
  primeraVenta,
} = require("./analitica-instrumentada");

const TAMANOS = [100, 1_000, 10_000, 100_000];

function medirFuncion(fn, ventas) {
  const contador = { operaciones: 0 };
  fn(ventas, contador);
  return contador.operaciones;
}

function ejecutarMediciones() {
  const resultados = [];

  for (const n of TAMANOS) {
    const ventas = generarVentasNo(n);

    const opsTotalVendido = medirFuncion(totalVendido, ventas);
    const opsVentaMayor = medirFuncion(ventaMayor, ventas);
    const opsTotalPorCiudad = medirFuncion(totalPorCiudad, ventas);
    const opsPrimeraVenta = medirFuncion(primeraVenta, ventas);

    resultados.push({
      n,
      totalVendido: opsTotalVendido,
      ventaMayor: opsVentaMayor,
      totalPorCiudad: opsTotalPorCiudad,
      primeraVenta: opsPrimeraVenta,
    });
  }

  console.table(resultados);
  return resultados;
}

if (require.main === module) {
  ejecutarMediciones();
}

module.exports = { ejecutarMediciones, medirFuncion };