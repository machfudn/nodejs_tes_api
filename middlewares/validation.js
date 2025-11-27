module.exports = {
  validateMahasiswaCreate: (req, res, next) => {
    const { nama_mahasiswa } = req.body;
    const errors = [];
    if (!nama_mahasiswa || typeof nama_mahasiswa !== "string" || nama_mahasiswa.trim().length < 2) {
      errors.push("nama mahasiswa wajib (minimal 2 karakter)");
    }
    if (errors.length) return res.status(400).json({ errors });
    next();
  },

  validateMahasiswaUpdate: (req, res, next) => {
    // allow partial update; if name provided, validate
    const { nama_mahasiswa } = req.body;
    const errors = [];
    if (nama_mahasiswa !== undefined && (typeof nama_mahasiswa !== "string" || nama_mahasiswa.trim().length < 2)) {
      errors.push("Jika disertakan, nama mahasiswa minimal 2 karakter");
    }
    if (errors.length) return res.status(400).json({ errors });
    next();
  },
};
