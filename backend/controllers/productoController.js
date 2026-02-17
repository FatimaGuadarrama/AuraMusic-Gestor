import Producto from "../models/Producto.js";

// @desc    Obtener todos las productos.
// @route   GET/productos
// @access  Privado
export const getProducto = async (req, res, next) => {
  try {
    const productos = await Producto.find();
    res.json(productos);
  } catch (err) {
    next(err);
  }
};

// @desc    Obtener un producto por ID.
// @route   GET/productos/:id
// @access  Privado
export const getProductoById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const producto = await Producto.findById(id);

    if (!producto) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(producto);
  } catch (err) {
    next(err);
  }
};

// @desc    Crear un nuevo producto y guardarlo.
// @route   POST/productos
// @access  Privado
export const createProducto = async (req, res, next) => {
  try {
    const { 
      nombre, 
      stock, 
      precio_compra, 
      precio_venta, 
      proveedores, 
      sucursales_disponible, 
      foto_producto 
    } = req.body;

    if (!nombre || stock === undefined || !precio_venta) {
      return res.status(400).json({ 
        error: 'El nombre, stock y el precio de venta del producto son requeridos.' });
    }

    const nuevoProducto = await Producto.create({
      nombre, 
      stock, 
      precio_compra, 
      precio_venta, 
      proveedores, 
      sucursales_disponible, 
      foto_producto: req.file ? req.file.filename : null
    });

    res.status(201).json(nuevoProducto);
  } catch (err) {
    next(err);
  }
};

// @desc    Actualizar un Producto existente por ID
// @route   PUT/productos/:id
// @access  Privado
export const updateProducto = async (req, res, next) => {
  try {
    const { id } = req.params;

    const producto = await Producto.findById(id);
    if (!producto) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    Object.assign(producto, req.body);

    const productoActualizado = await producto.save();

    res.json(productoActualizado);

  } catch (err) {
    next(err);
  }
};

// @desc    Eliminar un producto por ID
// @route   DELETE/productos/:id
// @access  Privado
export const deleteProducto = async (req, res, next) => {
  try {
    const { id } = req.params;

    const productoEliminado = await Producto.findByIdAndDelete(id);

    if (!productoEliminado) {
      return res.status(404).json({ 
        error: "Producto no encontrado" 
      });
    }

    res.json({
      mensaje: "Producto eliminado correctamente",
      producto: productoEliminado
    });

  } catch (err) {
    next(err);
  }
};
