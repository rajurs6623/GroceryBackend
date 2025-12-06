
const express = require("express");
const router = express.Router();
const {
  addBakery, addAllBakery, getBakery, getAllBakery, updateBakery, putBakery, deleteBakery, deleteAllBakery,
  addElectric, addAllElectric, getElectric, getAllElectric, updateElectric, putElectric, deleteElectric, deleteAllElectric,
  addBeauty, addAllBeauty, getBeauty, getAllBeauty, updateBeauty, putBeauty, deleteBeauty, deleteAllBeauty,
  addFruit, addAllFruit, getFruit, getAllFruit, updateFruit, putFruit, deleteFruit, deleteAllFruit,
  addFashion, addAllFashion, getFashion, getAllFashion, updateFashion, putFashion, deleteFashion, deleteAllFashion,
  addHandbags, addAllHandbags, getHandbags, getAllHandbags, updateHandbags, putHandbags, deleteHandbags, deleteAllHandbags,
  addHealth, addAllHealth, getHealth, getAllHealth, updateHealth, putHealth, deleteHealth, deleteAllHealth,
  addHomeLiving, addAllHomeLiving, getHomeLiving, getAllHomeLiving, updateHomeLiving, putHomeLiving, deleteHomeLiving, deleteAllHomeLiving,
  addJewelry, addAllJewelry, getJewelry, getAllJewelry, updateJewelry, putJewelry, deleteJewelry, deleteAllJewelry,
  
  loginUser,
  registerUser,
  getPaginated
} = require("./ProductController");

router.post("/register", registerUser);
router.post("/login", loginUser);


router.post('/checkout', checkoutController.checkout);

//-----------------PagiNation--------------------------------------

router.get("/pagination/:category", getPaginated);


// ---------------- BAKERY -------------------------------------
router.post("/bakery", addBakery);
router.post("/bakery/all", addAllBakery);
router.get("/bakery/:id", getBakery);
router.get("/bakery", getAllBakery);
router.patch("/bakery/:id", updateBakery);
router.put("/bakery/:id", putBakery);
router.delete("/bakery/:id", deleteBakery);
router.delete("/bakery", deleteAllBakery);

// ---------------- ELECTRIC ----------------
router.post("/electric", addElectric);
router.post("/electric/all", addAllElectric);
router.get("/electric/:id", getElectric);
router.get("/electric", getAllElectric);
router.patch("/electric/:id", updateElectric);
router.put("/electric/:id", putElectric);
router.delete("/electric/:id", deleteElectric);
router.delete("/electric", deleteAllElectric);

// ---------------- BEAUTY ----------------
router.post("/beauty", addBeauty);
router.post("/beauty/all", addAllBeauty);
router.get("/beauty/:id", getBeauty);
router.get("/beauty", getAllBeauty);
router.patch("/beauty/:id", updateBeauty);
router.put("/beauty/:id", putBeauty);
router.delete("/beauty/:id", deleteBeauty);
router.delete("/beauty", deleteAllBeauty);

// ---------------- FRUIT ----------------
router.post("/fruit", addFruit);
router.post("/fruit/all", addAllFruit);
router.get("/fruit/:id", getFruit);
router.get("/fruit", getAllFruit);
router.patch("/fruit/:id", updateFruit);
router.put("/fruit/:id", putFruit);
router.delete("/fruit/:id", deleteFruit);
router.delete("/fruit", deleteAllFruit);

// ---------------- FASHION ----------------
router.post("/fashion", addFashion);
router.post("/fashion/all", addAllFashion);
router.get("/fashion/:id", getFashion);
router.get("/fashion", getAllFashion);
router.patch("/fashion/:id", updateFashion);
router.put("/fashion/:id", putFashion);
router.delete("/fashion/:id", deleteFashion);
router.delete("/fashion", deleteAllFashion);

// ---------------- HANDBAGS ----------------
router.post("/handbags", addHandbags);
router.post("/handbags/all", addAllHandbags);
router.get("/handbags/:id", getHandbags);
router.get("/handbags", getAllHandbags);
router.patch("/handbags/:id", updateHandbags);
router.put("/handbags/:id", putHandbags);
router.delete("/handbags/:id", deleteHandbags);
router.delete("/handbags", deleteAllHandbags);

// ---------------- HEALTH ----------------
router.post("/health", addHealth);
router.post("/health/all", addAllHealth);
router.get("/health/:id", getHealth);
router.get("/health", getAllHealth);
router.patch("/health/:id", updateHealth);
router.put("/health/:id", putHealth);
router.delete("/health/:id", deleteHealth);
router.delete("/health", deleteAllHealth);

// ---------------- HOMELIVING ----------------
router.post("/homeliving", addHomeLiving);
router.post("/homeliving/all", addAllHomeLiving);
router.get("/homeliving/:id", getHomeLiving);
router.get("/homeliving", getAllHomeLiving);
router.patch("/homeliving/:id", updateHomeLiving);
router.put("/homeliving/:id", putHomeLiving);
router.delete("/homeliving/:id", deleteHomeLiving);
router.delete("/homeliving", deleteAllHomeLiving);

// ---------------- JEWELRY ----------------
router.post("/jewelry", addJewelry);
router.post("/jewelry/all", addAllJewelry);
router.get("/jewelry/:id", getJewelry);
router.get("/jewelry", getAllJewelry);
router.patch("/jewelry/:id", updateJewelry);
router.put("/jewelry/:id", putJewelry);
router.delete("/jewelry/:id", deleteJewelry);
router.delete("/jewelry", deleteAllJewelry);

module.exports = router;
