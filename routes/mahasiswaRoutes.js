const express = require("express");
const router = express.Router();

const mahasiswaController = require("../controllers/mahasiswaController");

const { validateMahasiswaCreate, validateMahasiswaUpdate } = require("../middlewares/validation");

//public
router.get("/", mahasiswaController.getAll);
router.get("/:id", mahasiswaController.getById);
router.post("/", validateMahasiswaCreate, mahasiswaController.create);
router.put("/:id", validateMahasiswaUpdate, mahasiswaController.update);
router.delete("/:id", mahasiswaController.remove);

module.exports = router;
