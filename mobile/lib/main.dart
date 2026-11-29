import 'dart:async';
import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:flutter/material.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';

const ownerEmail = 'webshujaa396@gmail.com';
final localNotifications = FlutterLocalNotificationsPlugin();

Future<void> ensureNotificationChannel() async {
  final androidPlugin = localNotifications.resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>();
  await androidPlugin?.createNotificationChannel(const AndroidNotificationChannel(
    'portfolio_updates',
    'Portfolio updates',
    description: 'New portfolio enquiries and reviews',
    importance: Importance.max,
  ));
}

@pragma('vm:entry-point')
Future<void> firebaseMessagingBackgroundHandler(RemoteMessage message) async {
  await Firebase.initializeApp();
  const android = AndroidInitializationSettings('@mipmap/ic_launcher');
  await localNotifications.initialize(const InitializationSettings(android: android));
  await ensureNotificationChannel();
  // Notification payloads are displayed by Android automatically while the
  // app is backgrounded. Show a local notification only for data-only pushes.
  if (message.notification == null) {
    const details = NotificationDetails(
      android: AndroidNotificationDetails('portfolio_updates', 'Portfolio updates',
        channelDescription: 'New portfolio enquiries and reviews',
        importance: Importance.max, priority: Priority.high),
    );
    await localNotifications.show(message.hashCode,
      message.data['title'] ?? 'Portfolio update',
      message.data['body'] ?? 'You have a new update.', details);
  }
}

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp();
  FirebaseMessaging.onBackgroundMessage(firebaseMessagingBackgroundHandler);
  const android = AndroidInitializationSettings('@mipmap/ic_launcher');
  await localNotifications.initialize(const InitializationSettings(android: android));
  await ensureNotificationChannel();
  runApp(const PortfolioManagerApp());
}

class PortfolioManagerApp extends StatelessWidget {
  const PortfolioManagerApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
    debugShowCheckedModeBanner: false,
    title: 'Shujaa Portfolio Manager',
    theme: ThemeData(
      brightness: Brightness.dark,
      colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF8B7CFF), brightness: Brightness.dark),
      scaffoldBackgroundColor: const Color(0xFF090D17),
      cardTheme: CardThemeData(color: const Color(0xFF141C2B), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(18))),
      useMaterial3: true,
    ),
    home: const AuthGate(),
  );
}

class AuthGate extends StatelessWidget {
  const AuthGate({super.key});
  @override
  Widget build(BuildContext context) => StreamBuilder<User?>(
    stream: FirebaseAuth.instance.authStateChanges(),
    builder: (context, snapshot) {
      if (snapshot.connectionState == ConnectionState.waiting) return const Scaffold(body: Center(child: CircularProgressIndicator()));
      final user = snapshot.data;
      if (user == null) return const LoginPage();
      if (user.email != ownerEmail || !user.emailVerified) {
        FirebaseAuth.instance.signOut();
        return const LoginPage(message: 'Sign in with the verified owner account.');
      }
      return const DashboardPage();
    },
  );
}

class LoginPage extends StatefulWidget {
  const LoginPage({super.key, this.message});
  final String? message;
  @override
  State<LoginPage> createState() => _LoginPageState();
}
class _LoginPageState extends State<LoginPage> {
  final email = TextEditingController(text: ownerEmail);
  final password = TextEditingController();
  bool busy = false;
  String? error;
  Future<void> signIn() async {
    setState(() { busy = true; error = null; });
    try {
      final result = await FirebaseAuth.instance.signInWithEmailAndPassword(email: email.text.trim(), password: password.text);
      await result.user?.reload();
      final user = FirebaseAuth.instance.currentUser;
      if (user?.email != ownerEmail || user?.emailVerified != true) {
        await FirebaseAuth.instance.signOut();
        throw Exception('Verify the owner email address before signing in.');
      }
    } on FirebaseAuthException catch (e) {
      setState(() => error = e.message ?? 'Sign in failed.');
    } catch (e) {
      setState(() => error = e.toString().replaceFirst('Exception: ', ''));
    } finally {
      if (mounted) setState(() => busy = false);
    }
  }
  @override
  void dispose() { email.dispose(); password.dispose(); super.dispose(); }
  @override
  Widget build(BuildContext context) => Scaffold(
    body: Center(child: ConstrainedBox(constraints: const BoxConstraints(maxWidth: 420), child: Padding(
      padding: const EdgeInsets.all(24), child: Card(child: Padding(padding: const EdgeInsets.all(24),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          const Icon(Icons.dashboard_customize_rounded, size: 48, color: Color(0xFF9C8DFF)),
          const SizedBox(height: 16),
          Text('Portfolio Manager', style: Theme.of(context).textTheme.headlineSmall, textAlign: TextAlign.center),
          const SizedBox(height: 8),
          const Text('Private owner access', textAlign: TextAlign.center, style: TextStyle(color: Colors.white60)),
          if (widget.message != null) Padding(padding: const EdgeInsets.only(top: 14), child: Text(widget.message!, style: const TextStyle(color: Colors.orangeAccent))),
          const SizedBox(height: 22),
          TextField(controller: email, keyboardType: TextInputType.emailAddress, decoration: const InputDecoration(labelText: 'Email', border: OutlineInputBorder())),
          const SizedBox(height: 14),
          TextField(controller: password, obscureText: true, onSubmitted: (_) => signIn(), decoration: const InputDecoration(labelText: 'Password', border: OutlineInputBorder())),
          if (error != null) Padding(padding: const EdgeInsets.only(top: 12), child: Text(error!, style: const TextStyle(color: Colors.redAccent))),
          const SizedBox(height: 18),
          FilledButton(onPressed: busy ? null : signIn, child: Text(busy ? 'Signing in…' : 'Sign in')),
        ]),
      )),
    ))),
  );
}

class DashboardPage extends StatefulWidget {
  const DashboardPage({super.key});
  @override
  State<DashboardPage> createState() => _DashboardPageState();
}
class _DashboardPageState extends State<DashboardPage> {
  int selected = 0;
  String reviewFilter = 'pending';
  StreamSubscription<String>? tokenSubscription;
  @override
  void initState() { super.initState(); configurePush(); }
  Future<void> configurePush() async {
    final messaging = FirebaseMessaging.instance;
    await messaging.requestPermission(alert: true, badge: true, sound: true);
    await messaging.setForegroundNotificationPresentationOptions(alert: true, badge: true, sound: true);
    final token = await messaging.getToken();
    if (token != null) await saveDeviceToken(token);
    tokenSubscription = messaging.onTokenRefresh.listen(saveDeviceToken);
    FirebaseMessaging.onMessage.listen((message) async {
      const details = NotificationDetails(android: AndroidNotificationDetails(
        'portfolio_updates', 'Portfolio updates', importance: Importance.max, priority: Priority.high));
      await localNotifications.show(message.hashCode,
        message.notification?.title ?? 'Portfolio update',
        message.notification?.body ?? 'You have a new update.', details);
    });
  }
  Future<void> saveDeviceToken(String token) async {
    final user = FirebaseAuth.instance.currentUser;
    if (user == null) return;
    await FirebaseFirestore.instance.collection('mobile_devices').doc(user.uid).set({
      'owner_email': user.email, 'fcm_token': token,
      'updated_at': DateTime.now().toUtc().toIso8601String(), 'platform': 'android',
    });
  }
  Future<void> updateEnquiry(String id, String status) async {
    await FirebaseFirestore.instance.collection('enquiries').doc(id).update({'status': status});
  }
  Future<void> updateReview(String id, String status, String reply) async {
    await FirebaseFirestore.instance.collection('reviews').doc(id).update({
      'status': status, 'owner_reply': reply, 'updated_at': DateTime.now().toUtc().toIso8601String(),
    });
  }
  @override
  void dispose() { tokenSubscription?.cancel(); super.dispose(); }
  @override
  Widget build(BuildContext context) {
    final titles = ['Enquiries', 'Reviews', 'Notifications'];
    return Scaffold(
      appBar: AppBar(title: Text(titles[selected]), actions: [
        IconButton(onPressed: () => setState(() {}), icon: const Icon(Icons.refresh)),
        IconButton(onPressed: () async { await FirebaseAuth.instance.signOut(); }, icon: const Icon(Icons.logout)),
      ]),
      body: IndexedStack(index: selected, children: [
        EnquiriesView(onUpdate: updateEnquiry),
        ReviewsView(filter: reviewFilter, onFilter: (v) => setState(() => reviewFilter = v), onUpdate: updateReview),
        const NotificationsView(),
      ]),
      bottomNavigationBar: NavigationBar(selectedIndex: selected, onDestinationSelected: (v) => setState(() => selected = v), destinations: const [
        NavigationDestination(icon: Icon(Icons.inbox_outlined), selectedIcon: Icon(Icons.inbox), label: 'Enquiries'),
        NavigationDestination(icon: Icon(Icons.star_outline), selectedIcon: Icon(Icons.star), label: 'Reviews'),
        NavigationDestination(icon: Icon(Icons.notifications_outlined), selectedIcon: Icon(Icons.notifications), label: 'Alerts'),
      ]),
    );
  }
}

class EnquiriesView extends StatelessWidget {
  const EnquiriesView({super.key, required this.onUpdate});
  final Future<void> Function(String, String) onUpdate;
  @override
  Widget build(BuildContext context) => StreamBuilder<QuerySnapshot<Map<String, dynamic>>>(
    stream: FirebaseFirestore.instance.collection('enquiries').orderBy('created_at', descending: true).limit(100).snapshots(),
    builder: (context, snapshot) {
      if (snapshot.hasError) return ErrorView(snapshot.error.toString());
      if (!snapshot.hasData) return const Center(child: CircularProgressIndicator());
      final docs = snapshot.data!.docs;
      if (docs.isEmpty) return const EmptyView('No enquiries yet');
      return ListView.builder(padding: const EdgeInsets.all(14), itemCount: docs.length, itemBuilder: (context, index) {
        final doc = docs[index]; final data = doc.data();
        return Card(child: Padding(padding: const EdgeInsets.all(16), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [Expanded(child: Text(data['subject'] ?? 'Project enquiry', style: Theme.of(context).textTheme.titleMedium)), StatusPill(data['status'] ?? 'new')]),
          const SizedBox(height: 6),
          Text('${data['name'] ?? ''} · ${data['email'] ?? ''}', style: const TextStyle(color: Colors.white60)),
          const SizedBox(height: 12), Text(data['message'] ?? ''),
          const SizedBox(height: 12),
          Wrap(spacing: 8, children: [
            OutlinedButton(onPressed: () => onUpdate(doc.id, 'contacted'), child: const Text('Contacted')),
            OutlinedButton(onPressed: () => onUpdate(doc.id, 'closed'), child: const Text('Close')),
            TextButton(onPressed: () => ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Reply to ${data['email'] ?? ''} from your email app.'))), child: const Text('Reply by email')),
          ]),
        ])));
      });
    },
  );
}

class ReviewsView extends StatelessWidget {
  const ReviewsView({super.key, required this.filter, required this.onFilter, required this.onUpdate});
  final String filter;
  final ValueChanged<String> onFilter;
  final Future<void> Function(String, String, String) onUpdate;
  @override
  Widget build(BuildContext context) => Column(children: [
    Padding(padding: const EdgeInsets.fromLTRB(14, 12, 14, 4), child: SegmentedButton<String>(
      segments: const [ButtonSegment(value: 'pending', label: Text('Pending')), ButtonSegment(value: 'approved', label: Text('Approved')), ButtonSegment(value: 'rejected', label: Text('Rejected'))],
      selected: {filter}, onSelectionChanged: (v) => onFilter(v.first),
    )),
    Expanded(child: StreamBuilder<QuerySnapshot<Map<String, dynamic>>>(
      stream: FirebaseFirestore.instance.collection('reviews').where('status', isEqualTo: filter).orderBy('created_at', descending: true).limit(100).snapshots(),
      builder: (context, snapshot) {
        if (snapshot.hasError) return ErrorView(snapshot.error.toString());
        if (!snapshot.hasData) return const Center(child: CircularProgressIndicator());
        final docs = snapshot.data!.docs;
        if (docs.isEmpty) return EmptyView('No $filter reviews');
        return ListView.builder(padding: const EdgeInsets.all(14), itemCount: docs.length, itemBuilder: (context, index) {
          final doc = docs[index]; final data = doc.data();
          return ReviewCard(docId: doc.id, data: data, filter: filter, onUpdate: onUpdate);
        });
      },
    )),
  ]);
}

class ReviewCard extends StatefulWidget {
  const ReviewCard({super.key, required this.docId, required this.data, required this.filter, required this.onUpdate});
  final String docId; final Map<String, dynamic> data; final String filter;
  final Future<void> Function(String, String, String) onUpdate;
  @override
  State<ReviewCard> createState() => _ReviewCardState();
}
class _ReviewCardState extends State<ReviewCard> {
  late final TextEditingController reply = TextEditingController(text: widget.data['owner_reply'] ?? '');
  @override
  void dispose() { reply.dispose(); super.dispose(); }
  @override
  Widget build(BuildContext context) => Card(child: Padding(padding: const EdgeInsets.all(16), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
    Row(children: [Expanded(child: Text(widget.data['display_name'] ?? 'Visitor', style: Theme.of(context).textTheme.titleMedium)), StatusPill(widget.filter)]),
    const SizedBox(height: 5),
    Text('★ ${widget.data['rating'] ?? 0}/5 · ${widget.data['email'] ?? 'No email'}', style: const TextStyle(color: Colors.amber)),
    const SizedBox(height: 12), Text(widget.data['message'] ?? ''),
    const SizedBox(height: 12),
    TextField(controller: reply, maxLines: 2, decoration: const InputDecoration(labelText: 'Public owner reply', border: OutlineInputBorder())),
    const SizedBox(height: 8),
    Wrap(spacing: 8, children: [
      FilledButton(onPressed: () => widget.onUpdate(widget.docId, 'approved', reply.text), child: const Text('Approve / save')),
      OutlinedButton(onPressed: () => widget.onUpdate(widget.docId, 'rejected', reply.text), child: const Text('Reject')),
    ]),
  ])));
}

class NotificationsView extends StatelessWidget {
  const NotificationsView({super.key});
  @override
  Widget build(BuildContext context) => StreamBuilder<QuerySnapshot<Map<String, dynamic>>>(
    stream: FirebaseFirestore.instance.collection('mobile_notifications').orderBy('created_at', descending: true).limit(50).snapshots(),
    builder: (context, snapshot) {
      if (snapshot.hasError) return ErrorView(snapshot.error.toString());
      if (!snapshot.hasData) return const Center(child: CircularProgressIndicator());
      final docs = snapshot.data!.docs;
      if (docs.isEmpty) return const EmptyView('No notification history yet');
      return ListView(padding: const EdgeInsets.all(14), children: docs.map((doc) {
        final data = doc.data();
        return Card(child: ListTile(leading: const Icon(Icons.notifications_active_outlined), title: Text(data['title'] ?? 'Portfolio update'), subtitle: Text(data['body'] ?? '')));
      }).toList());
    },
  );
}

class StatusPill extends StatelessWidget {
  const StatusPill(this.value, {super.key});
  final String value;
  @override
  Widget build(BuildContext context) => Chip(label: Text(value.toUpperCase(), style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold)));
}
class EmptyView extends StatelessWidget {
  const EmptyView(this.message, {super.key});
  final String message;
  @override
  Widget build(BuildContext context) => Center(child: Text(message, style: const TextStyle(color: Colors.white60)));
}
class ErrorView extends StatelessWidget {
  const ErrorView(this.message, {super.key});
  final String message;
  @override
  Widget build(BuildContext context) => Center(child: Padding(padding: const EdgeInsets.all(20), child: Text(message, textAlign: TextAlign.center, style: const TextStyle(color: Colors.redAccent))));
}
