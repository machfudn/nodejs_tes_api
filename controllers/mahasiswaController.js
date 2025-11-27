const pool = require("../config/db");

module.exports = {
  // GET /api/mahasiswa
  getAll: async (req, res, next) => {
    try {
      const [rows] = await pool.execute("SELECT * FROM mahasiswa ORDER BY id DESC");
      res.json(rows);
    } catch (err) {
      next(err);
    }
  },

  // GET /api/mahasiswa/:id
  getById: async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);
      const [rows] = await pool.execute("SELECT * FROM mahasiswa WHERE id = ?", [id]);
      if (rows.length === 0) return res.status(404).json({ message: "Mahasiswa tidak ditemukan" });
      res.json(rows[0]);
    } catch (err) {
      next(err);
    }
  },

  // POST /api/mahasiswa (protected)
  create: async (req, res, next) => {
    try {
      const { nama_mahasiswa, email_mahasiswa, alamat_mahasiswa, prodi_mahasiswa } = req.body;

      const [result] = await pool.execute(
        "INSERT INTO mahasiswa (nama_mahasiswa, email_mahasiswa, alamat_mahasiswa, prodi_mahasiswa) VALUES (?, ?, ?,?)",
        [nama_mahasiswa, email_mahasiswa, alamat_mahasiswa, prodi_mahasiswa],
      );
      res.status(201).json({ id: result.insertId, nama_mahasiswa, email_mahasiswa, alamat_mahasiswa, prodi_mahasiswa });
    } catch (err) {
      next(err);
    }
  },

  // PUT /api/mahasiswa/:id (protected)
  update: async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);
      const { nama_mahasiswa, email_mahasiswa, alamat_mahasiswa, prodi_mahasiswa } = req.body;

      // build dynamic update (simple)
      const fields = [];
      const values = [];
      if (nama_mahasiswa !== undefined) {
        fields.push("nama_mahasiswa = ?");
        values.push(nama_mahasiswa);
      }
      if (email_mahasiswa !== undefined) {
        fields.push("email_mahasiswa = ?");
        values.push(email_mahasiswa);
      }
      if (alamat_mahasiswa !== undefined) {
        fields.push("alamat_mahasiswa = ?");
        values.push(alamat_mahasiswa);
      }
      if (prodi_mahasiswa !== undefined) {
        fields.push("prodi_mahasiswa = ?");
        values.push(prodi_mahasiswa);
      }

      if (fields.length === 0) return res.status(400).json({ message: "Nothing to update" });

      values.push(id);
      const sql = `UPDATE mahasiswa SET ${fields.join(", ")} WHERE id = ?`;
      const [result] = await pool.execute(sql, values);

      if (result.affectedRows === 0) return res.status(404).json({ message: "Mahasiswa tidak ditemukan" });
      res.json({ message: "Mahasiswa diperbarui" });
    } catch (err) {
      next(err);
    }
  },

  // DELETE /api/mahasiswa/:id (protected)
  remove: async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);
      const [result] = await pool.execute("DELETE FROM mahasiswa WHERE id = ?", [id]);
      if (result.affectedRows === 0) return res.status(404).json({ message: "Mahasiswa tidak ditemukan" });
      res.json({ message: "Mahasiswa dihapus" });
    } catch (err) {
      next(err);
    }
  },
};
