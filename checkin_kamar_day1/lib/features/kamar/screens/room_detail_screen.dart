import 'package:material_ui/material_ui.dart';

import '../models/checkin.dart';
import '../models/room.dart';
import '../widgets/status_chip.dart';
import 'checkin_form_screen.dart';

class RoomDetailScreen extends StatelessWidget {
  final Room room;
  const RoomDetailScreen({super.key, required this.room});

  Future<void> _goCheckin(BuildContext context) async {
    final result = await Navigator.push<Checkin>(
      context,
      MaterialPageRoute(builder: (_) => CheckinFormScreen(room: room)),
    );
    if (result != null && context.mounted) {
      Navigator.pop(context, result); // teruskan hasil ke Daftar Kamar
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Kamar ${room.nomor}')),
      body: ListView(
        children: [
          Image.asset(room.foto, height: 220, fit: BoxFit.cover),
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text('Kamar ${room.nomor}',
                        style: Theme.of(context).textTheme.headlineSmall),
                    StatusChip(tersedia: room.tersedia),
                  ],
                ),
                const SizedBox(height: 16),
                _row('Tipe', room.tipe),
                _row('Lantai', '${room.lantai}'),
                _row('Asrama', room.asrama ?? '-'),
                _row('Kapasitas', '${room.kapasitas} orang'),
              ],
            ),
          ),
        ],
      ),
      bottomNavigationBar: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: FilledButton(
            onPressed: room.tersedia ? () => _goCheckin(context) : null,
            child: Text(room.tersedia ? 'Check-in' : 'Kamar Terisi'),
          ),
        ),
      ),
    );
  }

  Widget _row(String k, String v) => Padding(
        padding: const EdgeInsets.symmetric(vertical: 4),
        child: Row(children: [
          SizedBox(width: 100, child: Text(k)),
          Text(v, style: const TextStyle(fontWeight: FontWeight.w600)),
        ]),
      );
}
