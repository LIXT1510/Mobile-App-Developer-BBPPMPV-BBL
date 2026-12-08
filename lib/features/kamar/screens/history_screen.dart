import 'package:material_ui/material_ui.dart';

import '../models/checkin.dart';

class HistoryScreen extends StatelessWidget {
  final List<Checkin> history;
  const HistoryScreen({super.key, required this.history});

  String _fmt(DateTime d) =>
      '${d.day.toString().padLeft(2, '0')}/${d.month.toString().padLeft(2, '0')}/${d.year}';

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Riwayat Check-in')),
      body: history.isEmpty
          ? const Center(child: Text('Belum ada riwayat check-in'))
          : ListView.separated(
              itemCount: history.length,
              separatorBuilder: (_, __) => const Divider(height: 1),
              itemBuilder: (_, i) {
                final c = history[i];
                return ListTile(
                  leading: CircleAvatar(child: Text(c.room.nomor)),
                  title: Text(c.namaPeserta),
                  subtitle: Text(
                      '${c.namaDiklat}\n${_fmt(c.tanggalCheckin)} - ${_fmt(c.tanggalCheckout)}'),
                  isThreeLine: true,
                );
              },
            ),
    );
  }
}
