import 'package:material_ui/material_ui.dart';

import 'core/app_config.dart';
import 'features/kamar/screens/room_list_screen.dart';

void main() => runApp(const CheckinKamarApp());

class CheckinKamarApp extends StatelessWidget {
  const CheckinKamarApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: AppConfig.appName,
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorSchemeSeed: AppConfig.primaryColor,
      ),
      home: const RoomListScreen(),
    );
  }
}
