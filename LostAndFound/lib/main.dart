import 'package:app_lostandfound/welcome.dart';
import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      home: const WelcomePage(),

      // Membatasi tampilan aplikasi seperti layar HP
      builder: (context, child) {
        final screen = MediaQuery.of(context);
        final appWidth = screen.size.width > 430 ? 430.0 : screen.size.width;

        return ColoredBox(
          color: const Color(0xFFE5EAF1),
          child: Center(
            child: Container(
              width: appWidth,
              height: screen.size.height,
              decoration: BoxDecoration(
                color: Colors.white,
                boxShadow: [
                  if (screen.size.width > 430)
                    BoxShadow(
                      color: Colors.black.withOpacity(0.15),
                      blurRadius: 20,
                    ),
                ],
              ),
              child: MediaQuery(
                data: screen.copyWith(size: Size(appWidth, screen.size.height)),
                child: child ?? const SizedBox.shrink(),
              ),
            ),
          ),
        );
      },
    );
  }
}
