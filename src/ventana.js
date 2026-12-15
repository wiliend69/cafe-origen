const { catalogo } = require("./catalogo");

/**
 * Fuerza bruta: suma cada bloque de k días desde cero.
 * Complejidad: O(n * k) tiempo, O(1) espacio.
 */
function mejorSemanaBruta(dias, k) {
  if (k > dias.length || k <= 0) return null;

  let maxTotal = -Infinity;
  let inicioMax = -1;

  for (let i = 0; i <= dias.length - k; i++) {
    let suma = 0;
    for (let j = 0; j < k; j++) {
      suma += dias[i + j];
    }
    if (suma > maxTotal) {
      maxTotal = suma;
      inicioMax = i;
    }
  }

  return { total: maxTotal, inicio: inicioMax };
}

/**
 * Ventana deslizante: calcula la primera ventana y luego
 * suma el día que entra y resta el que sale.
 * Complejidad: O(n) tiempo, O(1) espacio.
 */
function mejorSemana(dias, k) {
  if (k > dias.length || k <= 0) return null;

  // Primera ventana
  let suma = 0;
  for (let i = 0; i < k; i++) {
    suma += dias[i];
  }

  let maxTotal = suma;
  let inicioMax = 0;

  // Deslizar la ventana
  for (let i = k; i < dias.length; i++) {
    suma += dias[i];       // entra el nuevo día
    suma -= dias[i - k];   // sale el día más antiguo

    if (suma > maxTotal) {
      maxTotal = suma;
      inicioMax = i - k + 1;
    }
  }

  return { total: maxTotal, inicio: inicioMax };
}

/**
 * Dos punteros sobre precios ordenados:
 * busca dos productos cuya suma sea la mayor posible sin superar el presupuesto.
 * Complejidad: O(n log n) por el sort + O(n) por el recorrido = O(n log n).
 * Espacio: O(n) para el arreglo ordenado de productos.
 */
function parMasCercano(precios, presupuesto) {
  if (precios.length < 2) return null;

  // Ordenar productos por precio ascendente
  const ordenados = [...precios].sort((a, b) => a.precio - b.precio);

  let izquierda = 0;
  let derecha = ordenados.length - 1;
  let mejorSuma = -1;
  let mejorPar = null;

  while (izquierda < derecha) {
    const suma = ordenados[izquierda].precio + ordenados[derecha].precio;

    if (suma <= presupuesto) {
      // Suma válida: ¿es mejor que la actual?
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejorPar = [ordenados[izquierda], ordenados[derecha]];
      }
      // Mover puntero izquierdo para intentar suma mayor
      izquierda++;
    } else {
      // Suma excede presupuesto: mover puntero derecho para reducir
      derecha--;
    }
  }

  return mejorPar;
}

module.exports = {
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano,
};