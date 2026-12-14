const Product = require("../model/product.model");

const addProduct = async ({
  productName,
  category,
  price,
  quantity,
  brand,
}) => {
  const product = await Product.create({
    productName,
    category,
    price,
    quantity,
    brand,
  });

  return product;
};


const getProductById = async (id) => {
  const product = await Product.findById(id);

  return product;
};

const getAllProducts = async () => {
  const products = await Product.find();

  return products;
};

const updateUserProduct = async (id, updateData) => {
  const updatedProduct = await Product.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  return updatedProduct;
};

const deleteProduct = async (id) => {
  const deleteData = await Product.deleteOne({ _id: id });

  return deleteData;
};

module.exports = {
  addProduct,
  getProductById,
  getAllProducts,
 // addMultipleProduct,
  updateUserProduct,
  deleteProduct,
};
