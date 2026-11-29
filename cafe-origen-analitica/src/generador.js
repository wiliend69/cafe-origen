const productos = [
  "Origen Huila 500 g",
  "Origen Nariño 250 g",
  "Origen Sierra 500 g",
  "Prensa francesa",
  "Molino manual",
];

const precios = [42000, 26000, 45000, 95000, 120000];
const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];

function enteroAleatorio(minimo, maximo) {
  return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
}

function generarVentas(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("n debe ser un entero no negativo");
  }

  const cantidadClientes = Math.max(1, Math.floor(n / 3));
  const ventas = [];

  for (let indice = 0; indice < n; indice += 1) {
    const indiceProducto = enteroAleatorio(0, productos.length - 1);
    const numeroCliente = enteroAleatorio(1, cantidadClientes);
    const indiceCiudad = enteroAleatorio(0, ciudades.length - 1);

    ventas.push({
      id: indice + 1,
      fecha: "2026-09-01",
      cliente: `C${String(numeroCliente).padStart(2, "0")}`,
      producto: productos[indiceProducto],
      ciudad: ciudades[indiceCiudad],
      cantidad: enteroAleatorio(1, 5),
      precio: precios[indiceProducto],
    });
  }

  return ventas;
}

module.exports = { generarVentas };
