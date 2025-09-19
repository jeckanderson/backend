const express = require("express");
const app = express();
const port = 4000;
const bodyParser = require("body-parser");

const db = require("./config/database");
const response = require("./response");

// Middleware supaya bisa baca body JSON & form // Middleware body-parser
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get("/", (req, res) => {
  response(200, "API ready to go", "SUCCESS", res);
});

// app.get("/data", (req, res) => {
//   const sql = "SELECT * FROM data_source";
//   db.query(sql, (err, fields) => {
//     if (err) throw err;
//     response(200, fields, "get all data from  data_source", res);
//   });
// });
app.get("/mahasiswa", (req, res) => {
  const sql = "SELECT * FROM mahasiswa";
  db.query(sql, (err, fields) => {
    if (err) throw err;
    response(200, fields, "get all data from  data_source", res);
  });
});

app.get("/mahasiswa/:nim", (req, res) => {
  const nim = req.params.nim;
  const sql = `SELECT * FROM mahasiswa WHERE nim = ${nim}`;
  db.query(sql, (err, fields) => {
    if (err) throw err;
    response(200, fields, "get detail mahasiswa", res);
  });
});

app.post("/mahasiswa", (req, res) => {
  const { nim, nama_lengkap, kelas, alamat } = req.body;
  const sql = `INSERT INTO mahasiswa (nim, nama_lengkap, kelas, alamat) VALUES (${nim}, '${nama_lengkap}', '${kelas}', '${alamat}')`;
  db.query(sql, (err, fields) => {
    if (err) response(500, "Invalid", "error", res);
    // console.log({ f: fields.affectedRows });
    if (fields?.affectedRows) {
      const data = {
        isSucces: fields.affectedRows,
        id: fields.insertId,
      };
      response(200, data, "Data berhasil di simpan", res);
    }
  });
});

app.put("/mahasiswa", (req, res) => {
  console.log({ updateData: req.body });
  const { nim, nama_lengkap, kelas, alamat } = req.body;
  const sql = `UPDATE mahasiswa SET nama_lengkap = '${nama_lengkap}', kelas = '${kelas}', alamat = '${alamat}' WHERE nim = ${nim}`;

  db.query(sql, (err, fields) => {
    console.log(fields);
    if (err) response(500, "Invalid", "error", res);
    if (fields?.affectedRows) {
      const data = {
        isSucces: fields.affectedRows,
        message: fields.message,
      };
      response(200, data, "Updated data success", res);
    } else {
      response(404, "User not found", "error", res);
    }
  });
});

app.delete("/mahasiswa", (req, res) => {
  const { nim } = req.body;
  // console.log({ nim });
  const sql = `DELETE FROM mahasiswa WHERE nim = ${nim}`;
  db.query(sql, (err, fields) => {
    if (err) response(500, "invalid", "error", res);
    if (fields?.affectedRows) {
      const data = {
        isDeleted: fields.affectedRows,
      };
      response(200, data, "data berhasil di hapus", res);
    } else {
      response(404, "user not found", "error", res);
    }
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
