const Product = require('../model/product.model.js');

//GET ALL PRODUCTS
const getProducts = async(req,res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products)
  } catch (error) {
    res.status(500).json({message: error.message});
  }
};

//GET A SPECIFIC PRODUCT BASED ON ID
const getProduct = async(req,res)=>{
  try {
    const {id} = req.params;
    const product = await Product.findById(id);
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({message:error.message});
  }
};

//CREATING A PRODUCT
const createProduct = async(req,res) => {
  try {
    const product = await Product.create(req.body);
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({message: error.message});
  }
};

//UPDATE THE PRODUCT
const updateProduct = async(req,res) => {
  try {
    const {id} = req.params;
    const product = await Product.findByIdAndUpdate(id, req.body);

    if(!product){
      return res.status(404).json({message: "CANT BE FOUND!"});
    }

    const updatedProduct = await Product.findById(id);
    res.status(200).json(updatedProduct);

  } catch (error) {
    res.status(500).json({message: error.message});
  }
};

//DELETE A PRODUCT
const deleteProduct = async(req,res) => {
  try {
    const {id} = req.params;
    const product = await Product.findByIdAndDelete(id);

    if(!product){
      return res.status(404).json({message: "CANT BE FOUND!"});
    }

    res.status(200).json({message: "Deleted Successfully!"});
    
  } catch (error) {
    res.status(500).json({message: error.message});
  }
};

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
};