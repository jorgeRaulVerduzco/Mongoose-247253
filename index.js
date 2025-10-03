import { conectar, desconectar } from "./config/db.js";
import ProductoDAO from "./dao/ProductoDao.js";
import VentaDAO from "./dao/VentaDao.js";

async function main() {
  try {
    await conectar();
    console.log("Conectado a la base de datos");

    let repsCreate = await ProductoDAO.crearProducto({
      nombre: "Producto A",
      precio: 100,
      stock: 50,
    });
    console.log("Producto creado:", repsCreate);
    await ProductoDAO.crearProducto({
      nombre: "Producto B",
      precio: 200,
      stock: 30,
    });
    await ProductoDAO.crearProducto({
      nombre: "Producto C",
      precio: 150,
      stock: 20,
    });
    await ProductoDAO.crearProducto({
      nombre: "Producto D",
      precio: 300,
      stock: 10,
    });

    let productos = await ProductoDAO.obtenerProductos();
    console.log("Productos en la base de datos:", productos);

    let producto = await ProductoDAO.obtenerProductoPorId(repsCreate._id);
    console.log("Producto por ID:", producto);

    const venta = await VentaDAO.crearVenta({ total: 0, iva: 0, productosVenta: [] });
    console.log("Venta creada:", venta);

    const ventaConProductos = await VentaDAO.agregarProductoAVenta(venta._id, [
  {
    idProducto: repsCreate._id,
    descripcion: repsCreate.nombre, 
    precioVenta: repsCreate.precio,
    cantidad: 2,                  
    subtotal: repsCreate.precio * 2 
  },
]);
    console.log("Venta con productos:", ventaConProductos);
   
     await desconectar();
    console.log("descontar de la base de datos");
  } catch (error) {
    console.error("Error al crear productos:", error);
  }
}

main();
