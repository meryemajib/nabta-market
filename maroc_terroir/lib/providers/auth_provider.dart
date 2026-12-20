import 'package:flutter/foundation.dart';
import '../services/api_service.dart';

class AppUser {
  const AppUser({
    required this.name,
    required this.email,
  });

  final String name;
  final String email;
}

class OrderRecord {
  const OrderRecord({
    required this.reference,
    required this.date,
    required this.total,
    required this.itemCount,
  });

  final String reference;
  final DateTime date;
  final int total;
  final int itemCount;
}

class AuthProvider extends ChangeNotifier {
  AppUser? _user;
  final List<OrderRecord> _orders = [];
  final ApiService _api = const ApiService();

  AppUser? get user => _user;
  bool get isAuthenticated => _user != null;
  List<OrderRecord> get orders => List.unmodifiable(_orders);

  Future<void> login(String email, String password) async {
    try {
      final result = await _api.login(email, password);

      debugPrint('LOGIN SUCCESS: $result');

      _user = AppUser(
        name: result['name'] ?? '',
        email: result['email'] ?? email,
      );

      notifyListeners();
    } catch (e) {
      debugPrint('LOGIN ERROR: $e');
      rethrow;
    }
  }

  Future<void> register(
    String name,
    String email,
    String password,
  ) async {
    try {
      final result = await _api.register(
        name,
        email,
        password,
      );

      debugPrint('REGISTER SUCCESS: $result');

      _user = AppUser(
        name: result['name'] ?? name,
        email: result['email'] ?? email,
      );

      notifyListeners();
    } catch (e) {
      debugPrint('REGISTER ERROR: $e');
      rethrow;
    }
  }

  void logout() {
    _user = null;
    notifyListeners();
  }

  void addOrder(OrderRecord order) {
    _orders.insert(0, order);
    notifyListeners();
  }
}