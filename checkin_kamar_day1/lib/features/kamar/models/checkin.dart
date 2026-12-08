import 'room.dart';

class Checkin {
  final String namaPeserta;
  final String namaDiklat;
  final DateTime tanggalCheckin;
  final DateTime tanggalCheckout;
  final Room room;

  const Checkin({
    required this.namaPeserta,
    required this.namaDiklat,
    required this.tanggalCheckin,
    required this.tanggalCheckout,
    required this.room,
  });
}
