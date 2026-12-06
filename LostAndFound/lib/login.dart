import 'package:flutter/services.dart';
import 'package:flutter/material.dart';
import '../mainPage.dart';

class Login extends StatefulWidget {
  const Login({super.key});

  @override
  State<Login> createState() => _LoginState();
}

class _LoginState extends State<Login> {
  bool isLogin = true;
  bool isLoading = false;

  final _nim = TextEditingController();
  final _nama = TextEditingController();
  final _password = TextEditingController();
  final _konfirmasiPassword = TextEditingController();

  void message(String text, Color color) {
    ScaffoldMessenger.of(
      context,
    ).showSnackBar(SnackBar(content: Text(text), backgroundColor: color));
  }

  void submit() {
    if (_nim.text.trim().isEmpty || _password.text.isEmpty) {
      message('NIM dan password wajib diisi!', Colors.red);
      return;
    }

    if (isLogin) {
      final account = DemoStorage.accounts[_nim.text.trim()];

      if (account == null || account['password'] != _password.text) {
        message('NIM atau password salah!', Colors.red);
        return;
      }

      Navigator.pushReplacement(
        context,
        MaterialPageRoute(
          builder: (_) =>
              MainPage(nim: _nim.text.trim(), nama: account['nama']!),
        ),
      );
    } else {
      if (_nama.text.trim().isEmpty || _konfirmasiPassword.text.isEmpty) {
        message('Semua data wajib diisi!', Colors.red);
        return;
      }

      if (_password.text != _konfirmasiPassword.text) {
        message('Konfirmasi password tidak sama!', Colors.red);
        return;
      }

      if (DemoStorage.accounts.containsKey(_nim.text.trim())) {
        message('NIM sudah terdaftar!', Colors.orange);
        return;
      }

      DemoStorage.accounts[_nim.text.trim()] = {
        'nama': _nama.text.trim(),
        'password': _password.text,
      };

      setState(() {
        isLogin = true;
        _password.clear();
        _konfirmasiPassword.clear();
      });

      message('Registrasi berhasil! Silakan login.', Colors.green);
    }
  }

  @override
  void dispose() {
    _nim.dispose();
    _nama.dispose();
    _password.dispose();
    _konfirmasiPassword.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.blue.shade700,
      body: SafeArea(
        child: SingleChildScrollView(
          child: Column(
            children: [
              const SizedBox(height: 40),

              Image.asset(
                'images/login.png',
                height: 140,
                errorBuilder: (_, __, ___) =>
                    const Icon(Icons.search, size: 100, color: Colors.white),
              ),

              const SizedBox(height: 15),

              const Text(
                'Lost & Found',
                style: TextStyle(
                  fontSize: 28,
                  fontWeight: FontWeight.bold,
                  color: Colors.white,
                ),
              ),

              const Text(
                'Temukan barang yang hilang dengan mudah',
                style: TextStyle(color: Colors.white70),
              ),

              const SizedBox(height: 30),

              Container(
                margin: const EdgeInsets.symmetric(horizontal: 20),
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(25),
                ),
                child: Column(
                  children: [
                    TextField(
                      controller: _nim,
                      keyboardType: TextInputType.number,
                      inputFormatters: [FilteringTextInputFormatter.digitsOnly],
                      decoration: const InputDecoration(
                        labelText: 'NIM',
                        prefixIcon: Icon(Icons.badge),
                        border: OutlineInputBorder(),
                      ),
                    ),

                    if (!isLogin) ...[
                      const SizedBox(height: 15),
                      TextField(
                        controller: _nama,
                        decoration: const InputDecoration(
                          labelText: 'Nama Lengkap',
                          prefixIcon: Icon(Icons.person),
                          border: OutlineInputBorder(),
                        ),
                      ),
                    ],

                    const SizedBox(height: 15),

                    TextField(
                      controller: _password,
                      obscureText: true,
                      decoration: const InputDecoration(
                        labelText: 'Password',
                        prefixIcon: Icon(Icons.lock),
                        border: OutlineInputBorder(),
                      ),
                    ),

                    if (!isLogin) ...[
                      const SizedBox(height: 15),
                      TextField(
                        controller: _konfirmasiPassword,
                        obscureText: true,
                        decoration: const InputDecoration(
                          labelText: 'Konfirmasi Password',
                          prefixIcon: Icon(Icons.lock_outline),
                          border: OutlineInputBorder(),
                        ),
                      ),
                    ],

                    const SizedBox(height: 25),

                    SizedBox(
                      width: double.infinity,
                      height: 55,
                      child: ElevatedButton(
                        onPressed: submit,
                        style: ElevatedButton.styleFrom(
                          backgroundColor: Colors.blue,
                          foregroundColor: Colors.white,
                        ),
                        child: Text(isLogin ? 'LOGIN' : 'REGISTER'),
                      ),
                    ),

                    const SizedBox(height: 15),

                    TextButton(
                      onPressed: () {
                        setState(() {
                          isLogin = !isLogin;
                        });
                      },
                      child: Text(
                        isLogin
                            ? 'Belum punya akun? Daftar'
                            : 'Sudah punya akun? Login',
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
