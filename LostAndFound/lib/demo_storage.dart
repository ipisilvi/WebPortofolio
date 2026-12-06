import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';

class DemoStorage {
  static const String accountsKey = 'findit_demo_accounts';
  static const String reportsKey = 'findit_demo_reports';

  // Inisialisasi penyimpanan dan data contoh
  static Future<void> initialize() async {
    final prefs = await SharedPreferences.getInstance();

    if (!prefs.containsKey(accountsKey)) {
      await prefs.setString(accountsKey, jsonEncode({}));
    }

    if (!prefs.containsKey(reportsKey)) {
      final sampleReports = [
        {
          'id': '1',
          'nim': 'DEMO001',
          'nama': 'Andi Pratama',
          'namaBarang': 'Dompet Hitam',
          'kategori': 'Aksesori',
          'lokasi': 'Area Parkiran Kampus',
          'deskripsi': 'Dompet berwarna hitam dengan beberapa kartu.',
          'status': 'Hilang',
          'tanggal': '04-12-2026',
        },
        {
          'id': '2',
          'nim': 'DEMO002',
          'nama': 'Nadia Putri',
          'namaBarang': 'Botol Minum',
          'kategori': 'Perlengkapan',
          'lokasi': 'Ruang Kelas',
          'deskripsi': 'Botol minum berwarna biru ditemukan di meja.',
          'status': 'Ditemukan',
          'tanggal': '04-12-2026',
        },
        {
          'id': '3',
          'nim': 'DEMO003',
          'nama': 'Rizky Maulana',
          'namaBarang': 'Kunci Motor',
          'kategori': 'Kunci',
          'lokasi': 'Area Kantin',
          'deskripsi': 'Satu buah kunci motor dengan gantungan kecil.',
          'status': 'Hilang',
          'tanggal': '04-12-2026',
        },
        {
          'id': '4',
          'nim': 'DEMO004',
          'nama': 'Dina Amelia',
          'namaBarang': 'Flashdisk 32GB',
          'kategori': 'Elektronik',
          'lokasi': 'Laboratorium Komputer',
          'deskripsi': 'Flashdisk warna silver ditemukan dekat komputer.',
          'status': 'Ditemukan',
          'tanggal': '04-12-2026',
        },
      ];

      await prefs.setString(reportsKey, jsonEncode(sampleReports));
    }
  }

  // Mengambil daftar akun
  static Future<Map<String, dynamic>> getAccounts() async {
    await initialize();

    final prefs = await SharedPreferences.getInstance();
    final raw = prefs.getString(accountsKey) ?? '{}';

    return Map<String, dynamic>.from(jsonDecode(raw));
  }

  // Registrasi akun baru
  static Future<bool> registerAccount({
    required String nim,
    required String nama,
    required String password,
  }) async {
    final accounts = await getAccounts();

    if (accounts.containsKey(nim)) {
      return false;
    }

    accounts[nim] = {'nama': nama, 'password': password};

    final prefs = await SharedPreferences.getInstance();

    await prefs.setString(accountsKey, jsonEncode(accounts));

    return true;
  }

  // Memeriksa login
  static Future<Map<String, String>?> login({
    required String nim,
    required String password,
  }) async {
    final accounts = await getAccounts();
    final account = accounts[nim];

    if (account == null || account['password'] != password) {
      return null;
    }

    return {'nim': nim, 'nama': account['nama'].toString()};
  }

  // Mengambil laporan
  static Future<List<Map<String, dynamic>>> getReports() async {
    await initialize();

    final prefs = await SharedPreferences.getInstance();
    final raw = prefs.getString(reportsKey) ?? '[]';

    final List<dynamic> decoded = jsonDecode(raw);

    return decoded.map((item) {
      return Map<String, dynamic>.from(item);
    }).toList();
  }

  // Menyimpan perubahan laporan
  static Future<void> saveReports(List<Map<String, dynamic>> reports) async {
    final prefs = await SharedPreferences.getInstance();

    await prefs.setString(reportsKey, jsonEncode(reports));
  }
}
