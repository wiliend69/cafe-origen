function totalVendido(ventas, contador) {
  let total = 0;

  for (const venta of ventas) {
    contador.operaciones += 1;
    total += venta.cantidad * venta.precio;
  }

  return total;
}

function ventaMayor(ventas, contador) {
  if (ventas.length === 0) {
    return null;
  }

  let mayor = ventas[0];
  contador.operaciones += 1;

  for (let indice = 1; indice < ventas.length; indice += 1) {
    const venta = ventas[indice];
    contador.operaciones += 1;
    contador.operaciones += 1;

    if (venta.cantidad * venta.precio > mayor.cantidad * mayor.precio) {
      mayor = venta;
    }
  }

  return mayor;
}

function totalPorCiudad(ventas, contador) {
  const totales = {};

  for (const venta of ventas) {
    contador.operaciones += 1;
    contador.operaciones += 1;

    if (venta.cantidad > 0) {
      const ciudad = venta.ciudad.trim().toLowerCase();

      contador.operaciones += 1;
      if (!Object.hasOwn(totales, ciudad)) {
        totales[ciudad] = 0;
      }

      totales[ciudad] += venta.cantidad * venta.precio;
    }
  }

  return totales;
}

function primeraVenta(ventas, contador) {
  contador.operaciones += 1;
  return ventas[0] ?? null;
}

module.exports = { totalVendido, ventaMayor, totalPorCiudad, primeraVenta };
