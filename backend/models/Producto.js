import mongoose from "mongoose";

const productoSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'Proporciona el nombre del producto']
    },
    stock: {
      type: Number,
      required: [true, 'Proporciona la cantidad disponible en stock del producto']
    },
    precio_compra: {
      type: Number,
      required: [true, 'Proporciona el precio de compra']
    },
    precio_venta: {
      type: Number,
      required: [true, 'Proporciona el precio de venta']
    },
    proveedores: {
      type: [String],
      required: [true, 'Proporciona los proveedores del producto']
    },
    sucursales_disponible:{
      type: [String],
      required: [true, 'Proporciona las sucursales donde se encuentra disponible el producto']
    }, 
    foto_producto: {
      type: String,
      default  : null
    }  
  },
  {
    timestamps: true
  }
);

const Producto = mongoose.model("Producto", productoSchema);

export default Producto;
