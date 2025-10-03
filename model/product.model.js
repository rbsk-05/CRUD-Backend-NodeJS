const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required']
  },

  price: {
    type: Number,
    required: [true, 'Product price is required'],
    default: 0
  },

  quantity: {
    type: Number,
    required: [true, 'Product quantity is required'], 
    default: 0
  },

  img : {
    type: String,
    required: false
  },
},{
  timestamps: true
  }
);

// (Mongoose automatically pluralizes 'Product' to 'products' for the collection name)
//CRUD OPERATIONS
//CREATING COLLECTION
const Product = mongoose.model('Product', productSchema);

module.exports = Product;