interface Producto {
    nombre: string;
    precio: number;
    cantidad: number;
    descuento?: number;
    iva?: number;
    Cliente: Cliente;
}

interface Cliente {
    Nombre: string;
    Email: string;
    Telefono: string;
}

interface Factura {
    Cliente: Cliente;
    Productos: Producto[];
    Fecha: Date;
    Numero: string;
}

function FacturarProductos(Productos: Producto[]): number {
    let total: number = 0;
    for (const producto of Productos) {
        let PrecioUnitario: number = producto.precio;


        if (producto.iva) {
            PrecioUnitario = PrecioUnitario * (1 + producto.iva / 100);
        }
        
        if (producto.descuento) {
            PrecioUnitario = producto.precio *  (1 - producto.descuento / 100);
        }


        total += PrecioUnitario * producto.cantidad;
    }
    return total;
}

const clientsDelDia: Cliente[] = [
    {Nombre: "Juan Perez", Email: "juan@gmail.com", Telefono: "555-1234"},
    {Nombre: "Maria Lopez", Email: "Maria@gmail.com", Telefono: "555-5678"},
    {Nombre: "Carlos Sanchez", Email: "Carlos@gmail.com", Telefono: "555-9012"},
]
const productosAFacturar: Producto[] = [
    { nombre: "laptop" , precio: 3500, cantidad: 2, descuento: 10, iva: 16,},
    { nombre: "mouse" , precio: 350, cantidad: 3, descuento: 5, iva: 16,},
    {nombre: "teclado" , precio: 80, cantidad: 1, iva: 16,},
]

const totalFactura = FacturarProductos(productosAFacturar);
// Mostrar encabezado de la factura
Producto.Cliente = 
console.log("=".repeat(50));
console.log(" FACTURA DE PRODUCTOS");
console.log("=".repeat(50));
// Mostrar detalle de cada producto
console.log("\nDetalle de productos:");
console.log("-".repeat(50));
Const Clienteseleccionado =
productosAFacturar.forEach((producto, index) => {
const precioUnitarioConDescuento = producto.descuento
? producto.precio * (1 - producto.descuento / 100)
: producto.precio;
const subtotal = precioUnitarioConDescuento * producto.cantidad;
console.log(`${index + 1}. ${producto.nombre}`);
console.log(` Precio unitario: $${producto.precio.toFixed(2)}`);
if (producto.iva) {
    console.log(` IVA: ${producto.iva}%`);
    console.log(` Precio con IVA: $${(producto.precio * (1 + producto.iva / 100)).toFixed(2)}`);
}
if (producto.descuento) {
console.log(` Descuento Añadido: ${producto.descuento}%`);
console.log(` Precio con descuento: $${precioUnitarioConDescuento.toFixed(2)}`);
}
console.log(` Cantidad: ${producto.cantidad}`);
console.log(` Subtotal: $${subtotal.toFixed(2)}`);
console.log("");
});
// Mostrar total
console.log("-".repeat(50));
console.log(`TOTAL A PAGAR: $${totalFactura.toFixed(2)}`);
console.log("=".repeat(50));
