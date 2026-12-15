const { catalogo } = require("./catalogo");

/**
 * Fuerza bruta: prueba todos los pares de productos distintos.
 * Complejidad: O(n²) tiempo, O(1) espacio.
 */
function comboRegaloFuerzaBruta(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i].producto, catalogo[j].producto];
      }
    }
  }
  return null;
}

/**
 * Optimizada con Map: un solo recorrido guardando complementos.
 * Complejidad: O(n) tiempo, O(n) espacio.
 */
function comboRegalo(catalogo, valor) {
  const vistos = new Map(); // precio -> producto

  for (const item of catalogo) {
    const complemento = valor - item.precio;
    if (vistos.has(complemento)) {
      return [vistos.get(complemento), item.producto];
    }
    vistos.set(item.precio, item.producto);
  }
  return null;
}

/**
 * Producto estrella por ciudad: el que más veces aparece en ventas de esa ciudad.
 * En caso de empate, gana el que apareció primero en el historial.
 * Complejidad: O(n) tiempo, O(c * p) espacio (c=ciudades, p=productos por ciudad).
 */
function productoEstrellaPorCiudad(ventas) {
  // ciudad -> Map(producto -> conteo)
  const conteoPorCiudad = new Map();
  // ciudad -> Map(producto -> primer índice) para desempate
  const primerIndicePorCiudad = new Map();

  for (let i = 0; i < ventas.length; i++) {
    const venta = ventas[i];
    if (venta.cantidad <= 0) continue; // solo ventas válidas

    const ciudad = venta.ciudad.trim().toLowerCase();
    const producto = venta.producto;

    if (!conteoPorCiudad.has(ciudad)) {
      conteoPorCiudad.set(ciudad, new Map());
      primerIndicePorCiudad.set(ciudad, new Map());
    }

    const conteoCiudad = conteoPorCiudad.get(ciudad);
    const indicesCiudad = primerIndicePorCiudad.get(ciudad);

    conteoCiudad.set(producto, (conteoCiudad.get(producto) || 0) + 1);
    if (!indicesCiudad.has(producto)) {
      indicesCiudad.set(producto, i);
    }
  }

  // Extraer el producto con mayor conteo por ciudad
  const resultado = {};
  for (const [ciudad, conteoCiudad] of conteoPorCiudad) {
    let maxProducto = null;
    let maxConteo = -1;
    let minIndice = Infinity;
    const indicesCiudad = primerIndicePorCiudad.get(ciudad);

    for (const [producto, conteo] of conteoCiudad) {
      const idx = indicesCiudad.get(producto);
      if (conteo > maxConteo || (conteo === maxConteo && idx < minIndice)) {
        maxConteo = conteo;
        maxProducto = producto;
        minIndice = idx;
      }
    }
    resultado[ciudad] = maxProducto;
  }

  return resultado;
}

/**
 * Primer cliente único: el primer cliente en orden de ventas que aparece una sola vez.
 * Dos recorridos: 1) contar frecuencias, 2) encontrar el primero con conteo === 1.
 * Complejidad: O(n) tiempo, O(c) espacio (c=clientes únicos).
 */
function primerClienteUnico(ventas) {
  const frecuencias = new Map();

  // Primer recorrido: contar apariciones de cada cliente
  for (const venta of ventas) {
    if (venta.cantidad <= 0) continue;
    const cliente = venta.cliente;
    frecuencias.set(cliente, (frecuencias.get(cliente) || 0) + 1);
  }

  // Segundo recorrido: encontrar el primero con frecuencia 1
  for (const venta of ventas) {
    if (venta.cantidad <= 0) continue;
    if (frecuencias.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }

  return null; // no hay cliente único
}

module.exports = {
  comboRegaloFuerzaBruta,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
};