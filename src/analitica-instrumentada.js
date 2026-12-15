function valorVenta(venta, contador) {
  contador.operaciones++;
  return venta.cantidad * venta.precio;
}

function totalVendido(ventas, contador) {
  let total = 0;
  for (const venta of ventas) {
    contador.operaciones++; // visita al elemento
    total += valorVenta(venta, contador);
  }
  return total;
}

function ventaMayor(ventas, contador) {
  if (ventas.length === 0) return null;

  let mayorVenta = ventas[0];
  contador.operaciones++; // visita al primer elemento

  for (let i = 1; i < ventas.length; i++) {
    contador.operaciones++; // visita al elemento actual
    contador.operaciones++; // comparación de valores
    if (valorVenta(ventas[i], contador) > valorVenta(mayorVenta, contador)) {
      mayorVenta = ventas[i];
    }
  }

  return mayorVenta;
}

function totalPorCiudad(ventas, contador) {
  const totales = {};

  for (const venta of ventas) {
    contador.operaciones++; // visita al elemento
    contador.operaciones++; // comparación cantidad > 0

    if (venta.cantidad > 0) {
      const ciudad = venta.ciudad.trim().toLowerCase();
      contador.operaciones++; // comparación/normalización de ciudad (acceso a propiedad)

      if (!totales[ciudad]) {
        totales[ciudad] = 0;
      }
      totales[ciudad] += venta.cantidad * venta.precio;
    }
  }

  return totales;
}

function primeraVenta(ventas, contador) {
  contador.operaciones++; // acceso al primer elemento
  return ventas[0] || null;
}

module.exports = {
  totalVendido,
  ventaMayor,
  totalPorCiudad,
  primeraVenta,
  valorVenta,
};