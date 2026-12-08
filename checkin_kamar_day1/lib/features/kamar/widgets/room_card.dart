import 'package:material_ui/material_ui.dart';

import '../models/room.dart';
import 'status_chip.dart';

class RoomCard extends StatelessWidget {
  final Room room;
  final VoidCallback onTap;
  const RoomCard({super.key, required this.room, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Card(
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        onTap: onTap,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Expanded(child: Image.asset(room.foto, fit: BoxFit.cover)),
            Padding(
              padding: const EdgeInsets.all(8),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('Kamar ${room.nomor}',
                      style: Theme.of(context).textTheme.titleMedium),
                  Text(room.tipe, style: Theme.of(context).textTheme.bodySmall),
                  const SizedBox(height: 4),
                  StatusChip(tersedia: room.tersedia),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
