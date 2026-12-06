import 'package:flutter/material.dart';

class TambahLaporan extends StatefulWidget {
  final String nim;
  final String nama;

  const TambahLaporan({super.key, required this.nim, required this.nama});

  @override
  State<TambahLaporan> createState() => _TambahLaporanState();
}

class _TambahLaporanState extends State<TambahLaporan> {
  final formKey = GlobalKey<FormState>();

  final barang = TextEditingController();
  final kategori = TextEditingController();
  final lokasi = TextEditingController();
  final deskripsi = TextEditingController();

  String status = 'Hilang';

  void simpan() {
    if (!formKey.currentState!.validate()) return;

    Navigator.pop(context, {
      'nim': widget.nim,
      'nama': widget.nama,
      'namaBarang': barang.text.trim(),
      'kategori': kategori.text.trim(),
      'lokasi': lokasi.text.trim(),
      'deskripsi': deskripsi.text.trim(),
      'status': status,
    });
  }

  @override
  void dispose() {
    barang.dispose();
    kategori.dispose();
    lokasi.dispose();
    deskripsi.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Tambah Laporan'),
        backgroundColor: const Color(0xFF1565C0),
        foregroundColor: Colors.white,
      ),
      body: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 650),
          child: Form(
            key: formKey,
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                TextFormField(
                  controller: barang,
                  decoration: const InputDecoration(
                    labelText: 'Nama Barang',
                    border: OutlineInputBorder(),
                  ),
                  validator: (value) => value == null || value.trim().isEmpty
                      ? 'Nama barang wajib diisi'
                      : null,
                ),
                const SizedBox(height: 15),

                TextFormField(
                  controller: kategori,
                  decoration: const InputDecoration(
                    labelText: 'Kategori',
                    border: OutlineInputBorder(),
                  ),
                  validator: (value) => value == null || value.trim().isEmpty
                      ? 'Kategori wajib diisi'
                      : null,
                ),
                const SizedBox(height: 15),

                TextFormField(
                  controller: lokasi,
                  decoration: const InputDecoration(
                    labelText: 'Lokasi',
                    border: OutlineInputBorder(),
                  ),
                  validator: (value) => value == null || value.trim().isEmpty
                      ? 'Lokasi wajib diisi'
                      : null,
                ),
                const SizedBox(height: 15),

                TextFormField(
                  controller: deskripsi,
                  maxLines: 4,
                  decoration: const InputDecoration(
                    labelText: 'Deskripsi',
                    border: OutlineInputBorder(),
                    alignLabelWithHint: true,
                  ),
                  validator: (value) => value == null || value.trim().isEmpty
                      ? 'Deskripsi wajib diisi'
                      : null,
                ),
                const SizedBox(height: 15),

                DropdownButtonFormField<String>(
                  value: status,
                  decoration: const InputDecoration(
                    labelText: 'Jenis Laporan',
                    border: OutlineInputBorder(),
                  ),
                  items: const [
                    DropdownMenuItem(
                      value: 'Hilang',
                      child: Text('Barang Hilang'),
                    ),
                    DropdownMenuItem(
                      value: 'Ditemukan',
                      child: Text('Barang Ditemukan'),
                    ),
                  ],
                  onChanged: (value) {
                    if (value != null) {
                      setState(() => status = value);
                    }
                  },
                ),
                const SizedBox(height: 25),

                SizedBox(
                  height: 50,
                  child: ElevatedButton(
                    onPressed: simpan,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF1565C0),
                      foregroundColor: Colors.white,
                    ),
                    child: const Text('Simpan Laporan'),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
