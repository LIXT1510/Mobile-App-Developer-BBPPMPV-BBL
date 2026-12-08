import 'package:material_ui/material_ui.dart';

class StatusChip extends StatelessWidget {
  final bool tersedia;
  const StatusChip({super.key, required this.tersedia});

  @override
  Widget build(BuildContext context) {
    final color = tersedia ? Colors.green.shade700 : Colors.red.shade700;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
      decoration: BoxDecoration(
        color: color,
        borderRadius: BorderRadius.circular(12),
      ),
      child: Text(
        tersedia ? 'Tersedia' : 'Terisi',
        style: const TextStyle(color: Colors.white, fontSize: 12),
      ),
    );
  }
}
