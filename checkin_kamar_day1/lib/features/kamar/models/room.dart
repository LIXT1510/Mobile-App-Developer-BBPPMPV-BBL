class Room {
  final int id;
  final String nomor;
  final int lantai;
  final String tipe;
  final String? asrama;
  final int kapasitas;
  final String foto;
  final String status; // 'tersedia' | 'terisi'

  const Room({
    required this.id,
    required this.nomor,
    required this.lantai,
    required this.tipe,
    this.asrama,
    required this.kapasitas,
    required this.foto,
    required this.status,
  });

  bool get tersedia => status == 'tersedia';

  factory Room.fromJson(Map<String, dynamic> json) => Room(
        id: json['id'] as int,
        nomor: json['nomor'].toString(),
        lantai: json['lantai'] as int,
        tipe: json['tipe'] as String,
        asrama: json['asrama'] as String?,
        kapasitas: json['kapasitas'] as int,
        foto: json['foto'] as String,
        status: json['status'] as String,
      );

  Map<String, dynamic> toJson() => {
        'id': id,
        'nomor': nomor,
        'lantai': lantai,
        'tipe': tipe,
        'asrama': asrama,
        'kapasitas': kapasitas,
        'foto': foto,
        'status': status,
      };

  Room copyWith({String? status}) => Room(
        id: id,
        nomor: nomor,
        lantai: lantai,
        tipe: tipe,
        asrama: asrama,
        kapasitas: kapasitas,
        foto: foto,
        status: status ?? this.status,
      );
}
