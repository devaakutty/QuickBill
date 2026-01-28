const Product = require('../models/Product');

/**
 * @desc    Create product
 * @route   POST /api/products
 * @access  Private
 */
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, taxRate, unit, stock, sku } = req.body;

    if (!name || price === undefined) {
      return res.status(400).json({ message: 'Name and price are required' });
    }

    const product = await Product.create({
      name,
      description,
      price,
      taxRate,
      unit,
      stock,
      sku,
      image: req.file
        ? {
            url: req.file.path,      // local path or cloud URL
            publicId: req.file.filename
          }
        : undefined,
      createdBy: req.user._id
    });

    res.status(201).json(product);
  } catch (error) {
    console.error('CreateProduct error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

/**
 * @desc    Get all products
 * @route   GET /api/products
 * @access  Private
 */
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({
      createdBy: req.user._id,
      isActive: true
    }).sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    console.error('GetProducts error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

/**
 * @desc    Get single product
 * @route   GET /api/products/:id
 * @access  Private
 */
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      createdBy: req.user._id
    });

    if (!product) return res.status(404).json({ message: 'Product not found' });

    res.json(product);
  } catch (error) {
    console.error('GetProductById error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

/**
 * @desc    Update product
 * @route   PUT /api/products/:id
 * @access  Private
 */
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      createdBy: req.user._id
    });

    if (!product) return res.status(404).json({ message: 'Product not found' });

    // Update fields if provided
    const fields = ['name', 'description', 'price', 'taxRate', 'unit', 'stock', 'sku'];
    fields.forEach(field => {
      if (req.body[field] !== undefined) product[field] = req.body[field];
    });

    // Update image if uploaded
    if (req.file) {
      product.image = {
        url: req.file.path,
        publicId: req.file.filename
      };
    }

    await product.save();
    res.json(product);
  } catch (error) {
    console.error('UpdateProduct error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

/**
 * @desc    Delete (soft) product
 * @route   DELETE /api/products/:id
 * @access  Private
 */
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      createdBy: req.user._id
    });

    if (!product) return res.status(404).json({ message: 'Product not found' });

    // Soft delete
    product.isActive = false;
    await product.save();

    res.json({ message: 'Product removed successfully' });
  } catch (error) {
    console.error('DeleteProduct error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};
