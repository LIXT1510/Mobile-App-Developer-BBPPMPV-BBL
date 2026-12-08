import 'dart:convert';

import 'package:flutter/services.dart' show rootBundle;

import '../../../core/app_config.dart';
import '../models/room.dart';

/// Hari 1: sumber data = JSON lokal. Hari 2: isi ulang dengan http (API).
class RoomService {
  Future<List<Room>> fetchRooms() async {
    final raw = await rootBundle.loadString(AppConfig.roomsAsset);
    final list = jsonDecode(raw) as List<dynamic>;
    return list.map((e) => Room.fromJson(e as Map<String, dynamic>)).toList();
  }
}
