"use strict";
class Inventario {
    constructor() {
        this.productos = [];
    }
    agregarProducto(producto) {
        this.productos.push(producto);
        console.log(` Producto '${producto.nombre}' agregado.`);
    }
    eliminarProducto(id) {
        const index = this.productos.findIndex(prod => prod.id === id);
        if (index !== -1) {
            const productoEliminado = this.productos.splice(index, 1);
            console.log(` Producto '${productoEliminado[0].nombre}' eliminado.`);
        }
        else {
            console.warn(` No se encontró producto con id: ${id}`);
        }
    }
    actualizarCantidad(id, nuevaCantidad) {
        const producto = this.productos.find(prod => prod.id === id);
        if (producto) {
            producto.cantidad = nuevaCantidad;
            console.log(` Cantidad de '${producto.nombre}' actualizada a ${nuevaCantidad}.`);
        }
        else {
            console.warn(` No se encontró producto con id: ${id}`);
        }
    }
    mostrarInventario() {
        if (this.productos.length === 0) {
            console.log("El inventario está vacío.");
            return;
        }
        console.log("INVENTARIO ACTUAL");
        console.table(this.productos);
        console.log("----------------------------");
    }
}
const miInventario = new Inventario();
const prod1 = { id: 1, nombre: "Laptop", precio: 1500, cantidad: 10, categoria: "Tecnología" };
const prod2 = { id: 2, nombre: "Mouse", precio: 50, cantidad: 30, categoria: "Tecnología" };
const prod3 = { id: 3, nombre: "Silla Gamer", precio: 300, cantidad: 5, categoria: "Oficina" };
miInventario.agregarProducto(prod1);
miInventario.agregarProducto(prod2);
miInventario.agregarProducto(prod3);
miInventario.mostrarInventario();
miInventario.actualizarCantidad(2, 25);
miInventario.eliminarProducto(3);
miInventario.mostrarInventario();
miInventario.eliminarProducto(99);
//# sourceMappingURL=index.js.map