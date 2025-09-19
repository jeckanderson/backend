const dbPool = require("../config/database");

const getAllDataModel = () => {
  return dbPool.query("SELECT * FROM data_source");
};

const getProvinsiByKodeProModel = (kode_pro) => {
  return dbPool.query("SELECT * FROM data_source WHERE kode_pro = ?", [
    kode_pro,
  ]);
};

module.exports = { getAllDataModel, getProvinsiByKodeProModel };
