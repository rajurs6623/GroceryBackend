const Service = require("./ProductService");
const { registerUserService, loginUserService, } = Service;

// ---------------- HELPER FUNCTION ----------------
const handleResponse = (promise, res, successMessage) => {
  promise
    .then(result => res.json({ success: true, result, message: successMessage }))
    .catch(err => res.status(500).json({ success: false, message: err.message }));
};

// ---------------- BAKERY ----------------
const addBakery = (req, res) =>
  handleResponse(Service.addNewBakeryProduct(req.body), res, "Bakery added");

const addAllBakery = (req, res) =>
  handleResponse(Service.addNewBakeryProducts(req.body), res, "All bakery added");

const getBakery = (req, res) =>
  handleResponse(Service.getBakeryProduct(req.params.id), res, "Bakery fetched");

const getAllBakery = (req, res) =>
  handleResponse(Service.getAllBakeryProducts(), res, "All bakery fetched");

const updateBakery = (req, res) =>
  handleResponse(Service.updateBakeryProduct(req.params.id, req.body), res, "Bakery updated");

const putBakery = (req, res) =>
  handleResponse(Service.putBakeryProduct(req.params.id, req.body), res, "Bakery overwritten");

const deleteBakery = (req, res) =>
  handleResponse(Service.deleteBakeryProduct(req.params.id), res, "Bakery deleted");

const deleteAllBakery = (req, res) =>
  handleResponse(Service.deleteAllBakeryProducts(), res, "All bakery deleted");

// ---------------- ELECTRIC ----------------
const addElectric = (req, res) =>
  handleResponse(Service.addNewElectricProduct(req.body), res, "Electric added");

const addAllElectric = (req, res) =>
  handleResponse(Service.addNewElectricProducts(req.body), res, "All electric added");

const getElectric = (req, res) =>
  handleResponse(Service.getElectricProduct(req.params.id), res, "Electric fetched");

const getAllElectric = (req, res) =>
  handleResponse(Service.getAllElectricProducts(), res, "All electric fetched");

const updateElectric = (req, res) =>
  handleResponse(Service.updateElectricProduct(req.params.id, req.body), res, "Electric updated");

const putElectric = (req, res) =>
  handleResponse(Service.putElectricProduct(req.params.id, req.body), res, "Electric overwritten");

const deleteElectric = (req, res) =>
  handleResponse(Service.deleteElectricProduct(req.params.id), res, "Electric deleted");

const deleteAllElectric = (req, res) =>
  handleResponse(Service.deleteAllElectricProducts(), res, "All electric deleted");

// ---------------- BEAUTY ----------------
const addBeauty = (req, res) =>
  handleResponse(Service.addNewBeautyProduct(req.body), res, "Beauty added");

const addAllBeauty = (req, res) =>
  handleResponse(Service.addNewBeautyProducts(req.body), res, "All beauty added");

const getBeauty = (req, res) =>
  handleResponse(Service.getBeautyProduct(req.params.id), res, "Beauty fetched");

const getAllBeauty = (req, res) =>
  handleResponse(Service.getAllBeautyProducts(), res, "All beauty fetched");

const updateBeauty = (req, res) =>
  handleResponse(Service.updateBeautyProduct(req.params.id, req.body), res, "Beauty updated");

const putBeauty = (req, res) =>
  handleResponse(Service.putBeautyProduct(req.params.id, req.body), res, "Beauty overwritten");

const deleteBeauty = (req, res) =>
  handleResponse(Service.deleteBeautyProduct(req.params.id), res, "Beauty deleted");

const deleteAllBeauty = (req, res) =>
  handleResponse(Service.deleteAllBeautyProducts(), res, "All beauty deleted");

// ---------------- FRUIT ----------------
const addFruit = (req, res) =>
  handleResponse(Service.addNewFruitProduct(req.body), res, "Fruit added");

const addAllFruit = (req, res) =>
  handleResponse(Service.addNewFruitProducts(req.body), res, "All fruit added");

const getFruit = (req, res) =>
  handleResponse(Service.getFruitProduct(req.params.id), res, "Fruit fetched");

const getAllFruit = (req, res) =>
  handleResponse(Service.getAllFruitProducts(), res, "All fruit fetched");

const updateFruit = (req, res) =>
  handleResponse(Service.updateFruitProduct(req.params.id, req.body), res, "Fruit updated");

const putFruit = (req, res) =>
  handleResponse(Service.putFruitProduct(req.params.id, req.body), res, "Fruit overwritten");

const deleteFruit = (req, res) =>
  handleResponse(Service.deleteFruitProduct(req.params.id), res, "Fruit deleted");

const deleteAllFruit = (req, res) =>
  handleResponse(Service.deleteAllFruitProducts(), res, "All fruit deleted");

// ---------------- FASHION ----------------
const addFashion = (req, res) =>
  handleResponse(Service.addNewFashionProduct(req.body), res, "Fashion added");

const addAllFashion = (req, res) =>
  handleResponse(Service.addNewFashionProducts(req.body), res, "All fashion added");

const getFashion = (req, res) =>
  handleResponse(Service.getFashionProduct(req.params.id), res, "Fashion fetched");

const getAllFashion = (req, res) =>
  handleResponse(Service.getAllFashionProducts(), res, "All fashion fetched");

const updateFashion = (req, res) =>
  handleResponse(Service.updateFashionProduct(req.params.id, req.body), res, "Fashion updated");

const putFashion = (req, res) =>
  handleResponse(Service.putFashionProduct(req.params.id, req.body), res, "Fashion overwritten");

const deleteFashion = (req, res) =>
  handleResponse(Service.deleteFashionProduct(req.params.id), res, "Fashion deleted");

const deleteAllFashion = (req, res) =>
  handleResponse(Service.deleteAllFashionProducts(), res, "All fashion deleted");

// ---------------- HANDBAGS ----------------
const addHandbags = (req, res) =>
  handleResponse(Service.addNewHandbagsProduct(req.body), res, "Handbags added");

const addAllHandbags = (req, res) =>
  handleResponse(Service.addNewHandbagsProducts(req.body), res, "All handbags added");

const getHandbags = (req, res) =>
  handleResponse(Service.getHandbagsProduct(req.params.id), res, "Handbags fetched");

const getAllHandbags = (req, res) =>
  handleResponse(Service.getAllHandbagsProducts(), res, "All handbags fetched");

const updateHandbags = (req, res) =>
  handleResponse(Service.updateHandbagsProduct(req.params.id, req.body), res, "Handbags updated");

const putHandbags = (req, res) =>
  handleResponse(Service.putHandbagsProduct(req.params.id, req.body), res, "Handbags overwritten");

const deleteHandbags = (req, res) =>
  handleResponse(Service.deleteHandbagsProduct(req.params.id), res, "Handbags deleted");

const deleteAllHandbags = (req, res) =>
  handleResponse(Service.deleteAllHandbagsProducts(), res, "All handbags deleted");

// ---------------- HEALTH ----------------
const addHealth = (req, res) =>
  handleResponse(Service.addNewHealthProduct(req.body), res, "Health added");

const addAllHealth = (req, res) =>
  handleResponse(Service.addNewHealthProducts(req.body), res, "All health added");

const getHealth = (req, res) =>
  handleResponse(Service.getHealthProduct(req.params.id), res, "Health fetched");

const getAllHealth = (req, res) =>
  handleResponse(Service.getAllHealthProducts(), res, "All health fetched");

const updateHealth = (req, res) =>
  handleResponse(Service.updateHealthProduct(req.params.id, req.body), res, "Health updated");

const putHealth = (req, res) =>
  handleResponse(Service.putHealthProduct(req.params.id, req.body), res, "Health overwritten");

const deleteHealth = (req, res) =>
  handleResponse(Service.deleteHealthProduct(req.params.id), res, "Health deleted");

const deleteAllHealth = (req, res) =>
  handleResponse(Service.deleteAllHealthProducts(), res, "All health deleted");

// ---------------- HOMELIVING ----------------
const addHomeLiving = (req, res) =>
  handleResponse(Service.addNewHomeLivingProduct(req.body), res, "HomeLiving added");

const addAllHomeLiving = (req, res) =>
  handleResponse(Service.addNewHomeLivingProducts(req.body), res, "All HomeLiving added");

const getHomeLiving = (req, res) =>
  handleResponse(Service.getHomeLivingProduct(req.params.id), res, "HomeLiving fetched");

const getAllHomeLiving = (req, res) =>
  handleResponse(Service.getAllHomeLivingProducts(), res, "All HomeLiving fetched");

const updateHomeLiving = (req, res) =>
  handleResponse(Service.updateHomeLivingProduct(req.params.id, req.body), res, "HomeLiving updated");

const putHomeLiving = (req, res) =>
  handleResponse(Service.putHomeLivingProduct(req.params.id, req.body), res, "HomeLiving overwritten");

const deleteHomeLiving = (req, res) =>
  handleResponse(Service.deleteHomeLivingProduct(req.params.id), res, "HomeLiving deleted");

const deleteAllHomeLiving = (req, res) =>
  handleResponse(Service.deleteAllHomeLivingProducts(), res, "All HomeLiving deleted");

// ---------------- JEWELRY ----------------
const addJewelry = (req, res) =>
  handleResponse(Service.addNewJewelryProduct(req.body), res, "Jewelry added");

const addAllJewelry = (req, res) =>
  handleResponse(Service.addNewJewelryProducts(req.body), res, "All jewelry added");

const getJewelry = (req, res) =>
  handleResponse(Service.getJewelryProduct(req.params.id), res, "Jewelry fetched");

const getAllJewelry = (req, res) =>
  handleResponse(Service.getAllJewelryProducts(), res, "All jewelry fetched");

const updateJewelry = (req, res) =>
  handleResponse(Service.updateJewelryProduct(req.params.id, req.body), res, "Jewelry updated");

const putJewelry = (req, res) =>
  handleResponse(Service.putJewelryProduct(req.params.id, req.body), res, "Jewelry overwritten");

const deleteJewelry = (req, res) =>
  handleResponse(Service.deleteJewelryProduct(req.params.id), res, "Jewelry deleted");

const deleteAllJewelry = (req, res) =>
  handleResponse(Service.deleteAllJewelryProducts(), res, "All jewelry deleted");



// ---------------- USER AUTH ----------------
const registerUser = async (req, res) => {
  let data = req.body;
  let saved = await registerUserService(data);
  res.send(saved);
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const response = await loginUserService(email, password);

  res.json({
    status: response.status,
    message: response.message,
    user: response.user,
    token: response.token,
  });
};



// PagiNaton

const getPaginated = async (req, res) => {
  const { category } = req.params;
  const { page = 1, limit = 10 } = req.query;

  const modelMap = {
    bakery: Service.BakeryModel,
    electric: Service.ElectricModel,
    beauty: Service.BeautyModel,
    fruit: Service.FruitModel,
    fashion: Service.FashionModel,
    handbags: Service.HandbagsModel,
    health: Service.HealthModel,
    homeliving: Service.HomeLivingModel,
    jewelry: Service.JewelryModel
  };

  const model = modelMap[category];

  if (!model) {
    return res.status(400).json({ success: false, msg: "Invalid category" });
  }

  const result = await Service.getPaginatedProducts(model, Number(page), Number(limit));

  res.json({ success: true, ...result });
};




module.exports = {
  addBakery, addAllBakery, getBakery, getAllBakery, updateBakery, putBakery, deleteBakery, deleteAllBakery,
  addElectric, addAllElectric, getElectric, getAllElectric, updateElectric, putElectric, deleteElectric, deleteAllElectric,
  addBeauty, addAllBeauty, getBeauty, getAllBeauty, updateBeauty, putBeauty, deleteBeauty, deleteAllBeauty,
  addFruit, addAllFruit, getFruit, getAllFruit, updateFruit, putFruit, deleteFruit, deleteAllFruit,
  addFashion, addAllFashion, getFashion, getAllFashion, updateFashion, putFashion, deleteFashion, deleteAllFashion,
  addHandbags, addAllHandbags, getHandbags, getAllHandbags, updateHandbags, putHandbags, deleteHandbags, deleteAllHandbags,
  addHealth, addAllHealth, getHealth, getAllHealth, updateHealth, putHealth, deleteHealth, deleteAllHealth,
  addHomeLiving, addAllHomeLiving, getHomeLiving, getAllHomeLiving, updateHomeLiving, putHomeLiving, deleteHomeLiving, deleteAllHomeLiving,
  addJewelry, addAllJewelry, getJewelry, getAllJewelry, updateJewelry, putJewelry, deleteJewelry, deleteAllJewelry,
  registerUser,
  loginUser,getPaginated
};
