const PRODUCTOS = [
  "Origen Huila 500 g",
  "Origen Nariño 250 g",
  "Prensa francesa",
  "Origen Sierra 500 g",
  "Molino manual",
];

const CIUDADES = [
  "Medellín",
  "Bogotá",
  "Cali",
  "Pereira",
  "Barranquilla",
  "Cartagena",
  "Bucaramanga",
  "Manizales",
];

const PRECIOS = {
  "Origen Huila 500 g": 42000,
  "Origen Nariño 250 g": 26000,
  "Prensa francesa": 95000,
  "Origen Sierra 500 g": 45000,
  "Molino manual": 120000,
};

function aleatorioEntre(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function elementoAleatorio(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generarVentasNo(n) {
  const ventas = [];
  const numClientes = Math.max(1, Math.floor(n / 3));

  for (let i = 1; i <= n; i++) {
    const producto = elementoAleatorio(PRODUCTOS);
    const ciudad = elementoAleatorio(CIUDADES);
    const cantidad = aleatorioEntre(1, 5);
    const cliente = `C${String(aleatorioEntre(1, numClientes)).padStart(2, "0")}`;

    ventas.push({
      id: i,
      fecha: `2026-09-${String(aleatorioEntre(1, 30)).padStart(2, "0")}`,
      cliente,
      producto,
      ciudad,
      cantidad,
      precio: PRECIOS[producto],
    });
  }

  return ventas;
}

module.exports = { generarVentasNo, generarVentas: generarVentasNo, PRODUCTOS, CIUDADES, PRECIOS };