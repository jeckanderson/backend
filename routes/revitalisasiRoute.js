const express = require("express");
const DataController = require("../controllers/revitalisasiController");
const router = express.Router();

router.get("/revitalisasi", DataController.getAllData);
router.get("/revitalisasi/:kode_pro", DataController.getProvinsiByKodePro);

module.exports = router;
