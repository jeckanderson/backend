const response = require("../utils/response");
const dataModel = require("../models/revitalisasiModel");

const getAllData = async (req, res) => {
  try {
    const [data] = await dataModel.getAllDataModel();
    response(200, data, "Get All Data Source Success", res);
    // res.status(200).json(data);
  } catch (error) {
    console.log(error);
    response(500, "Server error", error.message, res);
  }
};

const getProvinsiByKodePro = async (req, res) => {
  try {
    const kode = parseInt(req.params.kode_pro);
    // Ambil data provinsi berdasarkan kode_pro dari model
    const [result] = await dataModel.getProvinsiByKodeProModel(kode);
    // console.log("cek Data", result.length);
    if (!result || result.length === 0) {
      return response(404, null, "Provinsi tidak ditemukan", res);
    }
    response(200, result[0], "Get Provinsi By Kode Prov Success", res);
  } catch (error) {
    console.log(error);
    response(500, null, "Server error", res);
  }
};

module.exports = { getAllData, getProvinsiByKodePro };
