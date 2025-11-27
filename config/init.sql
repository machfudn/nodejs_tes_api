-- create db + tables (sesuaikan nama db jika perlu)
CREATE DATABASE IF NOT EXISTS db_tesAPI_mahasiswa;
USE db_tesAPI_mahasiswa;

-- mahasiswa
CREATE TABLE IF NOT EXISTS mahasiswa (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_mahasiswa VARCHAR(255) NOT NULL,
  email_mahasiswa VARCHAR(255) NOT NULL,
  alamat_mahasiswa VARCHAR(255) NOT NULL,
  prodi_mahasiswa VARCHAR(255) NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);