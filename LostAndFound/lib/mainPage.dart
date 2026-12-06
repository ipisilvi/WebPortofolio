import 'package:flutter/material.dart';
import 'tambah_laporan.dart';

// PENYIMPANAN SEMENTARA DEMO
class DemoStorage {
  static final Map<String, Map<String, String>> accounts = {};

  static final List<Map<String, dynamic>> reports = [
    {
      'id': '1',
      'nim': '111111',
      'nama': 'Andi Pratama',
      'namaBarang': 'Dompet Hitam',
      'kategori': 'Aksesori',
      'lokasi': 'Area Parkiran Kampus',
      'deskripsi': 'Dompet hitam dengan beberapa kartu.',
      'status': 'Hilang',
      'tanggal': '04-12-2026',
    },
    {
      'id': '2',
      'nim': '222222',
      'nama': 'Nadia Putri',
      'namaBarang': 'Botol Minum',
      'kategori': 'Perlengkapan',
      'lokasi': 'Ruang Kelas',
      'deskripsi': 'Botol minum berwarna biru.',
      'status': 'Ditemukan',
      'tanggal': '04-12-2026',
    },
    {
      'id': '3',
      'nim': '333333',
      'nama': 'Rizky Maulana',
      'namaBarang': 'Kunci Motor',
      'kategori': 'Kunci',
      'lokasi': 'Area Kantin',
      'deskripsi': 'Kunci motor dengan gantungan kecil.',
      'status': 'Hilang',
      'tanggal': '04-12-2026',
    },
  ];
}

class MainPage extends StatefulWidget {
  final String nim;
  final String nama;

  const MainPage({super.key, required this.nim, required this.nama});

  @override
  State<MainPage> createState() => _MainPageState();
}

class _MainPageState extends State<MainPage> {
  String search = '';

  List<Map<String, dynamic>> get filteredReports {
    return DemoStorage.reports.where((item) {
      final keyword = search.toLowerCase();

      return item['namaBarang'].toString().toLowerCase().contains(keyword) ||
          item['kategori'].toString().toLowerCase().contains(keyword) ||
          item['lokasi'].toString().toLowerCase().contains(keyword);
    }).toList();
  }

  Future<void> addReport() async {
    final result = await Navigator.push<Map<String, String>>(
      context,
      MaterialPageRoute(
        builder: (_) => TambahLaporan(nim: widget.nim, nama: widget.nama),
      ),
    );

    if (result != null) {
      DemoStorage.reports.insert(0, {
        ...result,
        'id': DateTime.now().microsecondsSinceEpoch.toString(),
        'tanggal': DateTime.now().toString().substring(0, 10),
      });

      setState(() {});
    }
  }

  void updateStatus(Map<String, dynamic> item) {
    setState(() {
      item['status'] = 'Ditemukan';
    });

    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('Status berhasil diperbarui!'),
        backgroundColor: Colors.green,
      ),
    );
  }

  Future<void> deleteReport(Map<String, dynamic> item) async {
    final confirm = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Konfirmasi'),
        content: const Text('Yakin ingin menghapus laporan ini?'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, false),
            child: const Text('Batal'),
          ),
          TextButton(
            onPressed: () => Navigator.pop(context, true),
            child: const Text('Hapus'),
          ),
        ],
      ),
    );

    if (confirm == true) {
      setState(() {
        DemoStorage.reports.remove(item);
      });
    }
  }

  void showDetail(Map<String, dynamic> item) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(item['namaBarang']),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Pelapor: ${item['nama']}'),
              Text('NIM: ${item['nim']}'),
              Text('Kategori: ${item['kategori']}'),
              Text('Lokasi: ${item['lokasi']}'),
              Text('Deskripsi: ${item['deskripsi']}'),
              Text('Tanggal: ${item['tanggal']}'),
              Text('Status: ${item['status']}'),
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Tutup'),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final data = filteredReports;

    return Scaffold(
      backgroundColor: const Color(0xFFF5F7FA),
      appBar: AppBar(
        backgroundColor: const Color(0xFF1565C0),
        foregroundColor: Colors.white,
        centerTitle: true,
        title: const Text('Lost & Found'),
      ),
      floatingActionButton: FloatingActionButton.extended(
        backgroundColor: const Color(0xFF1565C0),
        foregroundColor: Colors.white,
        onPressed: addReport,
        icon: const Icon(Icons.add),
        label: const Text('Tambah Laporan'),
      ),
      body: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(20),
            decoration: const BoxDecoration(
              color: Color(0xFF1976D2),
              borderRadius: BorderRadius.only(
                bottomLeft: Radius.circular(20),
                bottomRight: Radius.circular(20),
              ),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Hallo, ${widget.nama} 👋',
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 20,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                const SizedBox(height: 5),
                Text(
                  'NIM: ${widget.nim}',
                  style: const TextStyle(color: Colors.white70),
                ),
              ],
            ),
          ),

          const Padding(
            padding: EdgeInsets.fromLTRB(16, 18, 16, 5),
            child: Text(
              'Laporan Terbaru',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
            ),
          ),

          Padding(
            padding: const EdgeInsets.all(12),
            child: TextField(
              decoration: InputDecoration(
                hintText: 'Cari barang...',
                prefixIcon: const Icon(Icons.search),
                filled: true,
                fillColor: Colors.white,
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(15),
                ),
              ),
              onChanged: (value) {
                setState(() {
                  search = value;
                });
              },
            ),
          ),

          Expanded(
            child: data.isEmpty
                ? const Center(child: Text('Belum ada laporan.'))
                : ListView.builder(
                    padding: const EdgeInsets.all(12),
                    itemCount: data.length,
                    itemBuilder: (context, index) {
                      final item = data[index];
                      final status = item['status'].toString();
                      final color = status == 'Hilang'
                          ? Colors.red
                          : Colors.green;

                      return Card(
                        margin: const EdgeInsets.only(bottom: 12),
                        child: ListTile(
                          contentPadding: const EdgeInsets.all(12),
                          leading: CircleAvatar(
                            backgroundColor: color.withOpacity(0.15),
                            child: Icon(
                              status == 'Hilang'
                                  ? Icons.warning
                                  : Icons.check_circle,
                              color: color,
                            ),
                          ),
                          title: Text(
                            item['namaBarang'],
                            style: const TextStyle(fontWeight: FontWeight.bold),
                          ),
                          subtitle: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              const SizedBox(height: 5),
                              Text('Kategori: ${item['kategori']}'),
                              Text('Lokasi: ${item['lokasi']}'),
                              const SizedBox(height: 5),
                              Text(
                                status,
                                style: TextStyle(
                                  color: color,
                                  fontWeight: FontWeight.bold,
                                ),
                              ),
                            ],
                          ),
                          onTap: () => showDetail(item),
                          trailing: item['nim'].toString() == widget.nim
                              ? PopupMenuButton<String>(
                                  onSelected: (value) {
                                    if (value == 'done') {
                                      updateStatus(item);
                                    } else if (value == 'delete') {
                                      deleteReport(item);
                                    }
                                  },
                                  itemBuilder: (context) => [
                                    if (status == 'Hilang')
                                      const PopupMenuItem(
                                        value: 'done',
                                        child: Text('Tandai Ditemukan'),
                                      ),
                                    const PopupMenuItem(
                                      value: 'delete',
                                      child: Text('Hapus'),
                                    ),
                                  ],
                                )
                              : null,
                        ),
                      );
                    },
                  ),
          ),
        ],
      ),
    );
  }
}
