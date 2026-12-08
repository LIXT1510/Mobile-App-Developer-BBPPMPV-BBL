import 'package:material_ui/material_ui.dart';

import '../models/checkin.dart';
import '../models/room.dart';

class CheckinFormScreen extends StatefulWidget {
  final Room room;
  const CheckinFormScreen({super.key, required this.room});

  @override
  State<CheckinFormScreen> createState() => _CheckinFormScreenState();
}

class _CheckinFormScreenState extends State<CheckinFormScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nama = TextEditingController();
  final _diklat = TextEditingController();
  DateTime? _masuk;
  DateTime? _keluar;

  @override
  void dispose() {
    _nama.dispose();
    _diklat.dispose();
    super.dispose();
  }

  String _fmt(DateTime? d) => d == null
      ? 'Pilih tanggal'
      : '${d.day.toString().padLeft(2, '0')}/${d.month.toString().padLeft(2, '0')}/${d.year}';

  Future<void> _pick(bool isMasuk) async {
    final now = DateTime.now();
    final picked = await showDatePicker(
      context: context,
      initialDate: (isMasuk ? _masuk : _keluar) ?? now,
      firstDate: DateTime(now.year - 1),
      lastDate: DateTime(now.year + 2),
    );
    if (picked != null) setState(() => isMasuk ? _masuk = picked : _keluar = picked);
  }

  void _submit() {
    final ok = _formKey.currentState!.validate();
    if (!ok || _masuk == null || _keluar == null) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Lengkapi semua data terlebih dahulu')),
      );
      return;
    }
    if (_keluar!.isBefore(_masuk!)) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Tanggal check-out tidak boleh sebelum check-in')),
      );
      return;
    }
    Navigator.pop(
      context,
      Checkin(
        namaPeserta: _nama.text.trim(),
        namaDiklat: _diklat.text.trim(),
        tanggalCheckin: _masuk!,
        tanggalCheckout: _keluar!,
        room: widget.room,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Form Check-in')),
      body: Form(
        key: _formKey,
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            TextFormField(
              initialValue: 'Kamar ${widget.room.nomor} (${widget.room.tipe})',
              enabled: false,
              decoration: const InputDecoration(
                  labelText: 'Kamar dipilih', border: OutlineInputBorder()),
            ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _nama,
              decoration: const InputDecoration(
                  labelText: 'Nama peserta', border: OutlineInputBorder()),
              validator: (v) => (v == null || v.trim().isEmpty) ? 'Wajib diisi' : null,
            ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _diklat,
              decoration: const InputDecoration(
                  labelText: 'Nama diklat', border: OutlineInputBorder()),
              validator: (v) => (v == null || v.trim().isEmpty) ? 'Wajib diisi' : null,
            ),
            const SizedBox(height: 16),
            ListTile(
              shape: RoundedRectangleBorder(
                  side: const BorderSide(color: Colors.grey),
                  borderRadius: BorderRadius.circular(4)),
              title: const Text('Tanggal check-in'),
              subtitle: Text(_fmt(_masuk)),
              trailing: const Icon(Icons.calendar_today),
              onTap: () => _pick(true),
            ),
            const SizedBox(height: 16),
            ListTile(
              shape: RoundedRectangleBorder(
                  side: const BorderSide(color: Colors.grey),
                  borderRadius: BorderRadius.circular(4)),
              title: const Text('Tanggal check-out'),
              subtitle: Text(_fmt(_keluar)),
              trailing: const Icon(Icons.calendar_today),
              onTap: () => _pick(false),
            ),
            const SizedBox(height: 24),
            FilledButton(onPressed: _submit, child: const Text('Konfirmasi Check-in')),
          ],
        ),
      ),
    );
  }
}
