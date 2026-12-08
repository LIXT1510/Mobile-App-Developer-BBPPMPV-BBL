import 'package:material_ui/material_ui.dart';

import '../models/checkin.dart';
import '../models/room.dart';
import '../services/room_service.dart';
import '../widgets/room_card.dart';
import 'history_screen.dart';
import 'room_detail_screen.dart';

class RoomListScreen extends StatefulWidget {
  const RoomListScreen({super.key});

  @override
  State<RoomListScreen> createState() => _RoomListScreenState();
}

class _RoomListScreenState extends State<RoomListScreen> {
  final _service = RoomService();
  List<Room> _rooms = [];
  final List<Checkin> _history = [];
  int? _lantai; // null = semua lantai
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final rooms = await _service.fetchRooms();
    setState(() {
      _rooms = rooms;
      _loading = false;
    });
  }

  Future<void> _openDetail(Room room) async {
    // Detail mengembalikan Checkin jika check-in berhasil (Navigator.pop dengan data).
    final result = await Navigator.push<Checkin>(
      context,
      MaterialPageRoute(builder: (_) => RoomDetailScreen(room: room)),
    );
    if (result != null) {
      setState(() {
        _history.insert(0, result);
        _rooms = _rooms
            .map((r) => r.id == result.room.id ? r.copyWith(status: 'terisi') : r)
            .toList();
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final shown =
        _lantai == null ? _rooms : _rooms.where((r) => r.lantai == _lantai).toList();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Daftar Kamar'),
        actions: [
          IconButton(
            icon: const Icon(Icons.history),
            tooltip: 'Riwayat',
            onPressed: () => Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => HistoryScreen(history: _history)),
            ),
          ),
        ],
      ),
      body: _loading
          ? const Center(child: CircularProgressIndicator())
          : Column(
              children: [
                SizedBox(
                  height: 52,
                  child: ListView(
                    scrollDirection: Axis.horizontal,
                    padding: const EdgeInsets.symmetric(horizontal: 8),
                    children: [
                      _chip('Semua', null),
                      for (var l = 1; l <= 5; l++) _chip('Lantai $l', l),
                    ],
                  ),
                ),
                Expanded(
                  child: GridView.builder(
                    padding: const EdgeInsets.all(8),
                    gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                      crossAxisCount: 2,
                      mainAxisSpacing: 8,
                      crossAxisSpacing: 8,
                      childAspectRatio: 0.85,
                    ),
                    itemCount: shown.length,
                    itemBuilder: (_, i) => RoomCard(
                      room: shown[i],
                      onTap: () => _openDetail(shown[i]),
                    ),
                  ),
                ),
              ],
            ),
    );
  }

  Widget _chip(String label, int? lantai) => Padding(
        padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 8),
        child: ChoiceChip(
          label: Text(label),
          selected: _lantai == lantai,
          onSelected: (_) => setState(() => _lantai = lantai),
        ),
      );
}
