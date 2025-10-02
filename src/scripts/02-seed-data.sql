-- Insert sample data
USE ppdb_online_db;

-- Insert admin user (password: admin123)
INSERT INTO users (id, email, password, role) VALUES
('admin-uuid-1', 'admin@sekolah.sch.id', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ADMIN');

-- Insert sample user (password: user123)
INSERT INTO users (id, email, password, role) VALUES
('user-uuid-1', 'budi.santoso@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'USER');

-- Insert majors
INSERT INTO majors (id, name, description, quota) VALUES
(1, 'Teknik Komputer dan Jaringan', 'Program keahlian yang mempelajari tentang cara instalasi PC, instalasi LAN, dan instalasi WAN', 36),
(2, 'Akuntansi dan Keuangan Lembaga', 'Program keahlian yang mempelajari tentang pencatatan, penggolongan, dan peringkasan transaksi keuangan', 36),
(3, 'Desain Komunikasi Visual', 'Program keahlian yang mempelajari tentang desain grafis, multimedia, dan komunikasi visual', 24),
(4, 'Teknik Kendaraan Ringan Otomotif', 'Program keahlian yang mempelajari tentang perawatan dan perbaikan kendaraan ringan', 36);

-- Insert PPDB settings
INSERT INTO ppdb_settings (setting_key, setting_value, description) VALUES
('registration_start_date', '2024-06-01 00:00:00', 'Tanggal dan waktu pembukaan pendaftaran'),
('registration_end_date', '2024-06-30 23:59:59', 'Tanggal dan waktu penutupan pendaftaran'),
('announcement_date', '2024-07-15 10:00:00', 'Tanggal dan waktu pengumuman hasil seleksi'),
('school_name', 'SMK Negeri 1 Contoh', 'Nama sekolah'),
('school_address', 'Jl. Pendidikan No. 123, Kota Contoh', 'Alamat sekolah'),
('school_phone', '(021) 1234567', 'Nomor telepon sekolah'),
('min_average_score', '7.0', 'Nilai rata-rata minimum untuk mendaftar');

-- Insert sample applicant
INSERT INTO applicants (id, user_id, registration_number, full_name, nisn, birth_place, birth_date, gender, address, phone_number, previous_school, average_score, parent_name, parent_phone, status) VALUES
('applicant-uuid-1', 'user-uuid-1', 'PPDB20240001', 'Budi Santoso', '0012345678', 'Jakarta', '2008-05-15', 'LAKI_LAKI', 'Jl. Merdeka No. 45, Jakarta Pusat', '081234567890', 'SMP Negeri 1 Jakarta', 8.5, 'Slamet Santoso', '081234567891', 'PENDING');

-- Insert sample major choice
INSERT INTO applicant_major_choices (applicant_id, major_id, priority) VALUES
('applicant-uuid-1', 1, 1),
('applicant-uuid-1', 2, 2);
