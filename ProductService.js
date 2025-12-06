




const mongoose = require("mongoose");
const productSchema = require("./schema");
const jwt = require("jsonwebtoken");
const userSchema = require("./RegistionSchema");





// Models
const BakeryProduct = mongoose.model("Bakery", productSchema);
const ElectricProduct = mongoose.model("Electric", productSchema);
const BeautyProduct = mongoose.model("Beauty", productSchema);
const FruitProduct = mongoose.model("Fruit", productSchema);
const FashionProduct = mongoose.model("Fashion", productSchema);
const HandbagsProduct = mongoose.model("Handbags", productSchema);
const HealthProduct = mongoose.model("Health", productSchema);
const HomeLivingProduct = mongoose.model("HomeLiving", productSchema);
const JewelryProduct = mongoose.model("Jewelry", productSchema);

// --------- BAKERY CRUD ---------
const addNewBakeryProduct = (data) => new BakeryProduct(data).save();
const addNewBakeryProducts = (data) => BakeryProduct.insertMany(data);
const updateBakeryProduct = (id, data) => BakeryProduct.findByIdAndUpdate(id, data, { new: true });
const putBakeryProduct = (id, data) => BakeryProduct.findByIdAndUpdate(id, data, { overwrite: true, new: true });
const deleteBakeryProduct = (id) => BakeryProduct.findByIdAndDelete(id);
const deleteAllBakeryProducts = () => BakeryProduct.deleteMany();
const getBakeryProduct = (id) => BakeryProduct.findById(id);
const getAllBakeryProducts = () => BakeryProduct.find();

// --------- ELECTRIC CRUD ---------
const addNewElectricProduct = (data) => new ElectricProduct(data).save();
const addNewElectricProducts = (data) => ElectricProduct.insertMany(data);
const updateElectricProduct = (id, data) => ElectricProduct.findByIdAndUpdate(id, data, { new: true });
const putElectricProduct = (id, data) => ElectricProduct.findByIdAndUpdate(id, data, { overwrite: true, new: true });
const deleteElectricProduct = (id) => ElectricProduct.findByIdAndDelete(id);
const deleteAllElectricProducts = () => ElectricProduct.deleteMany();
const getElectricProduct = (id) => ElectricProduct.findById(id);
const getAllElectricProducts = () => ElectricProduct.find();

// --------- BEAUTY CRUD ---------
const addNewBeautyProduct = (data) => new BeautyProduct(data).save();
const addNewBeautyProducts = (data) => BeautyProduct.insertMany(data);
const updateBeautyProduct = (id, data) => BeautyProduct.findByIdAndUpdate(id, data, { new: true });
const putBeautyProduct = (id, data) => BeautyProduct.findByIdAndUpdate(id, data, { overwrite: true, new: true });
const deleteBeautyProduct = (id) => BeautyProduct.findByIdAndDelete(id);
const deleteAllBeautyProducts = () => BeautyProduct.deleteMany();
const getBeautyProduct = (id) => BeautyProduct.findById(id);
const getAllBeautyProducts = () => BeautyProduct.find();

// --------- FRUIT CRUD ---------
const addNewFruitProduct = (data) => new FruitProduct(data).save();
const addNewFruitProducts = (data) => FruitProduct.insertMany(data);
const updateFruitProduct = (id, data) => FruitProduct.findByIdAndUpdate(id, data, { new: true });
const putFruitProduct = (id, data) => FruitProduct.findByIdAndUpdate(id, data, { overwrite: true, new: true });
const deleteFruitProduct = (id) => FruitProduct.findByIdAndDelete(id);
const deleteAllFruitProducts = () => FruitProduct.deleteMany();
const getFruitProduct = (id) => FruitProduct.findById(id);
const getAllFruitProducts = () => FruitProduct.find();

// --------- FASHION CRUD ---------
const addNewFashionProduct = (data) => new FashionProduct(data).save();
const addNewFashionProducts = (data) => FashionProduct.insertMany(data);
const updateFashionProduct = (id, data) => FashionProduct.findByIdAndUpdate(id, data, { new: true });
const putFashionProduct = (id, data) => FashionProduct.findByIdAndUpdate(id, data, { overwrite: true, new: true });
const deleteFashionProduct = (id) => FashionProduct.findByIdAndDelete(id);
const deleteAllFashionProducts = () => FashionProduct.deleteMany();
const getFashionProduct = (id) => FashionProduct.findById(id);
const getAllFashionProducts = () => FashionProduct.find();

// --------- HANDBAGS CRUD ---------
const addNewHandbagsProduct = (data) => new HandbagsProduct(data).save();
const addNewHandbagsProducts = (data) => HandbagsProduct.insertMany(data);
const updateHandbagsProduct = (id, data) => HandbagsProduct.findByIdAndUpdate(id, data, { new: true });
const putHandbagsProduct = (id, data) => HandbagsProduct.findByIdAndUpdate(id, data, { overwrite: true, new: true });
const deleteHandbagsProduct = (id) => HandbagsProduct.findByIdAndDelete(id);
const deleteAllHandbagsProducts = () => HandbagsProduct.deleteMany();
const getHandbagsProduct = (id) => HandbagsProduct.findById(id);
const getAllHandbagsProducts = () => HandbagsProduct.find();

// --------- HEALTH CRUD ---------
const addNewHealthProduct = (data) => new HealthProduct(data).save();
const addNewHealthProducts = (data) => HealthProduct.insertMany(data);
const updateHealthProduct = (id, data) => HealthProduct.findByIdAndUpdate(id, data, { new: true });
const putHealthProduct = (id, data) => HealthProduct.findByIdAndUpdate(id, data, { overwrite: true, new: true });
const deleteHealthProduct = (id) => HealthProduct.findByIdAndDelete(id);
const deleteAllHealthProducts = () => HealthProduct.deleteMany();
const getHealthProduct = (id) => HealthProduct.findById(id);
const getAllHealthProducts = () => HealthProduct.find();

// --------- HOMELIVING CRUD ---------
const addNewHomeLivingProduct = (data) => new HomeLivingProduct(data).save();
const addNewHomeLivingProducts = (data) => HomeLivingProduct.insertMany(data);
const updateHomeLivingProduct = (id, data) => HomeLivingProduct.findByIdAndUpdate(id, data, { new: true });
const putHomeLivingProduct = (id, data) => HomeLivingProduct.findByIdAndUpdate(id, data, { overwrite: true, new: true });
const deleteHomeLivingProduct = (id) => HomeLivingProduct.findByIdAndDelete(id);
const deleteAllHomeLivingProducts = () => HomeLivingProduct.deleteMany();
const getHomeLivingProduct = (id) => HomeLivingProduct.findById(id);
const getAllHomeLivingProducts = () => HomeLivingProduct.find();

// --------- JEWELRY CRUD ---------
const addNewJewelryProduct = (data) => new JewelryProduct(data).save();
const addNewJewelryProducts = (data) => JewelryProduct.insertMany(data);
const updateJewelryProduct = (id, data) => JewelryProduct.findByIdAndUpdate(id, data, { new: true });
const putJewelryProduct = (id, data) => JewelryProduct.findByIdAndUpdate(id, data, { overwrite: true, new: true });
const deleteJewelryProduct = (id) => JewelryProduct.findByIdAndDelete(id);
const deleteAllJewelryProducts = () => JewelryProduct.deleteMany();
const getJewelryProduct = (id) => JewelryProduct.findById(id);
const getAllJewelryProducts = () => JewelryProduct.find();





// ------------------- PAGINATION SERVICE -------------------
const getPaginatedProducts = async (model, page, limit) => {
  const skip = (page - 1) * limit;

  const data = await model.find().skip(skip).limit(limit);

  const total = await model.countDocuments();

  return {
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    totalItems: total,
    data
  };
};

module.exports = {
 
  
};




















// Login & Register Code.................

// Create model
let userModel = mongoose.model("User", userSchema);


// ------------------- USER REGISTER SERVICE -------------------
const registerUserService = async (userData) => {
  const userDetail = {
    name: userData.name,
    email: userData.email,
    password: userData.password,
    phone: userData.phone
  };

  const newUser = await userModel.create(userDetail);
  return newUser;
};


// ------------------- USER LOGIN SERVICE -------------------
const loginUserService = async (email, password) => {
  const user = await userModel.findOne({ email });

  if (!user) {
    return { status: "false", message: "User not found" };
  }

  if (user.password !== password) {
    return { status: "false", message: "Invalid password" };
  }

  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  return { user, token, status: "true", message: "Login successful" };
};


// ------------------- EXPORT ALL FUNCTIONS -------------------
module.exports = {

  // PRODUCT EXPORTS (these must exist in file!)
  addNewBakeryProduct, addNewBakeryProducts, updateBakeryProduct, putBakeryProduct, 
  deleteBakeryProduct, deleteAllBakeryProducts, getBakeryProduct, getAllBakeryProducts,

  addNewElectricProduct, addNewElectricProducts, updateElectricProduct, putElectricProduct, 
  deleteElectricProduct, deleteAllElectricProducts, getElectricProduct, getAllElectricProducts,

  addNewBeautyProduct, addNewBeautyProducts, updateBeautyProduct, putBeautyProduct, 
  deleteBeautyProduct, deleteAllBeautyProducts, getBeautyProduct, getAllBeautyProducts,

  addNewFruitProduct, addNewFruitProducts, updateFruitProduct, putFruitProduct, 
  deleteFruitProduct, deleteAllFruitProducts, getFruitProduct, getAllFruitProducts,

  addNewFashionProduct, addNewFashionProducts, updateFashionProduct, putFashionProduct, 
  deleteFashionProduct, deleteAllFashionProducts, getFashionProduct, getAllFashionProducts,

  addNewHandbagsProduct, addNewHandbagsProducts, updateHandbagsProduct, putHandbagsProduct, 
  deleteHandbagsProduct, deleteAllHandbagsProducts, getHandbagsProduct, getAllHandbagsProducts,

  addNewHealthProduct, addNewHealthProducts, updateHealthProduct, putHealthProduct, 
  deleteHealthProduct, deleteAllHealthProducts, getHealthProduct, getAllHealthProducts,

  addNewHomeLivingProduct, addNewHomeLivingProducts, updateHomeLivingProduct, putHomeLivingProduct, 
  deleteHomeLivingProduct, deleteAllHomeLivingProducts, getHomeLivingProduct, getAllHomeLivingProducts,

  addNewJewelryProduct, addNewJewelryProducts, updateJewelryProduct, putJewelryProduct, 
  deleteJewelryProduct, deleteAllJewelryProducts, getJewelryProduct, getAllJewelryProducts,


  // AUTH EXPORTS
  loginUserService,
  registerUserService,

  //PagInation

  getPaginatedProducts
};









