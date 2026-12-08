-- MySQL 8.0 | Skema master kamar (ternormalisasi 3NF)
CREATE DATABASE IF NOT EXISTS checkin_kamar
  CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE checkin_kamar;

CREATE TABLE lantai (
  id   TINYINT UNSIGNED NOT NULL PRIMARY KEY,
  nama VARCHAR(20)      NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE tipe_kamar (
  id           TINYINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  kode         VARCHAR(20)  NOT NULL UNIQUE,      -- DELUXE / VIP
  nama         VARCHAR(50)  NOT NULL,
  kapasitas    TINYINT UNSIGNED NOT NULL DEFAULT 2,
  foto_default VARCHAR(255) NULL
) ENGINE=InnoDB;

CREATE TABLE asrama (
  id   TINYINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(50) NOT NULL UNIQUE                -- Sebayak / Deli
) ENGINE=InnoDB;

CREATE TABLE kamar (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nomor      VARCHAR(10)  NOT NULL UNIQUE,        -- contoh: 101, 252
  lantai_id  TINYINT UNSIGNED NOT NULL,
  tipe_id    TINYINT UNSIGNED NOT NULL,
  asrama_id  TINYINT UNSIGNED NULL,               -- NULL = tidak termasuk asrama
  foto       VARCHAR(255) NULL,                   -- NULL = pakai foto_default tipe
  status     ENUM('tersedia','terisi') NOT NULL DEFAULT 'tersedia',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_kamar_lantai FOREIGN KEY (lantai_id) REFERENCES lantai(id),
  CONSTRAINT fk_kamar_tipe   FOREIGN KEY (tipe_id)   REFERENCES tipe_kamar(id),
  CONSTRAINT fk_kamar_asrama FOREIGN KEY (asrama_id) REFERENCES asrama(id),
  INDEX idx_kamar_lantai (lantai_id),
  INDEX idx_kamar_status (status)
) ENGINE=InnoDB;

-- View datar: bentuknya sama dengan JSON/API yang dibaca Flutter
CREATE OR REPLACE VIEW v_kamar AS
SELECT k.id, k.nomor, k.lantai_id AS lantai, t.kode AS tipe,
       a.nama AS asrama, t.kapasitas,
       COALESCE(k.foto, t.foto_default) AS foto, k.status
FROM kamar k
JOIN tipe_kamar t   ON t.id = k.tipe_id
LEFT JOIN asrama a  ON a.id = k.asrama_id
ORDER BY k.nomor;
-- Tabel checkin/peserta dibuat di Hari 2 (saat POST /checkins).
