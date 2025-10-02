-- Script untuk re-create tables dengan struktur yang benar
-- Jalankan script ini jika ada masalah dengan struktur tabel

USE ppdb_online_db;

-- Drop existing tables (hati-hati, ini akan menghapus semua data!)
DROP TABLE IF EXISTS activity_logs;
DROP TABLE IF EXISTS applicant_major_choices;
DROP TABLE IF EXISTS applicant_documents;
DROP TABLE IF EXISTS applicants;
DROP TABLE IF EXISTS ppdb_settings;
DROP TABLE IF EXISTS majors;
DROP TABLE IF EXISTS users;

-- Tabel Pengguna (untuk akun login User & Admin)
CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('USER', 'ADMIN') NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabel Pendaftar (menyimpan data formulir)
CREATE TABLE applicants (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) UNIQUE NOT NULL,
    registration_number VARCHAR(20) UNIQUE NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    nisn VARCHAR(20) UNIQUE NOT NULL,
    birth_place VARCHAR(100),
    birth_date DATE,
    gender ENUM('LAKI_LAKI', 'PEREMPUAN'),
    address TEXT,
    phone_number VARCHAR(20),
    previous_school VARCHAR(150),
    average_score DECIMAL(5, 2),
    parent_name VARCHAR(150),
    parent_phone VARCHAR(20),
    parent_occupation VARCHAR(100),
    -- Status alur pendaftaran
    status ENUM('PENDING', 'VERIFIED', 'REJECTED', 'PASSED', 'FAILED') NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tabel Dokumen Pendaftar
CREATE TABLE applicant_documents (
    id VARCHAR(36) PRIMARY KEY,
    applicant_id VARCHAR(36) NOT NULL,
    document_type ENUM('KARTU_KELUARGA', 'AKTA_KELAHIRAN', 'RAPOR', 'FOTO') NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_size INT,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (applicant_id) REFERENCES applicants(id) ON DELETE CASCADE
);

-- Tabel Jurusan (Pilihan yang tersedia)
CREATE TABLE majors (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    quota INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel Pilihan Jurusan Pendaftar
CREATE TABLE applicant_major_choices (
    applicant_id VARCHAR(36) NOT NULL,
    major_id INT NOT NULL,
    priority INT NOT NULL, -- Pilihan ke-1, ke-2, dst.
    PRIMARY KEY (applicant_id, major_id),
    FOREIGN KEY (applicant_id) REFERENCES applicants(id) ON DELETE CASCADE,
    FOREIGN KEY (major_id) REFERENCES majors(id) ON DELETE CASCADE
);

-- Tabel Pengaturan Global PPDB
CREATE TABLE ppdb_settings (
    setting_key VARCHAR(50) PRIMARY KEY,
    setting_value VARCHAR(255) NOT NULL,
    description TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabel Log Aktivitas
CREATE TABLE activity_logs (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36),
    action VARCHAR(100) NOT NULL,
    description TEXT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Insert default settings
INSERT INTO ppdb_settings (setting_key, setting_value, description) VALUES
('registration_open', 'true', 'Status pendaftaran (true/false)'),
('registration_start_date', '2025-01-01', 'Tanggal mulai pendaftaran'),
('registration_end_date', '2025-12-31', 'Tanggal akhir pendaftaran'),
('announcement_date', '2026-01-15', 'Tanggal pengumuman hasil'),
('school_year', '2025/2026', 'Tahun ajaran');

-- Insert sample majors
INSERT INTO majors (name, description, quota, is_active) VALUES
('Teknik Komputer dan Jaringan', 'Program keahlian yang mempelajari tentang jaringan komputer, instalasi, dan maintenance', 36, true),
('Rekayasa Perangkat Lunak', 'Program keahlian yang mempelajari tentang pengembangan software dan aplikasi', 36, true),
('Multimedia', 'Program keahlian yang mempelajari tentang desain grafis, video editing, dan animasi', 36, true),
('Akuntansi dan Keuangan Lembaga', 'Program keahlian yang mempelajari tentang pembukuan, perpajakan, dan keuangan', 36, true);

SELECT 'Tables created successfully!' as status;
