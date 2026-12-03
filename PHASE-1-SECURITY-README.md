# Khanakuniya Madrasa — Phase 1 Security & Database Baseline

মূল ZIP-এর ওপর ভিত্তি করে প্রস্তুত করা প্রাথমিক নিরাপত্তা সংস্করণ।

## পরিবর্তন
- শিক্ষক নিবন্ধনে Firebase Auth token email এবং অনুমোদিত ইমেইল মিলিয়ে দেখা।
- অভিভাবক নিবন্ধনে synthetic Auth email, student ID এবং guardian mobile মিলিয়ে দেখা।
- শিক্ষার্থী স্থায়ীভাবে মুছে ফেলার অনুমতি শুধু অ্যাডমিনের।
- অভিযোগের উত্তর দেওয়ার সময় মালিকানা ও মূল অভিযোগের লেখা অপরিবর্তিত রাখা।
- Notification payload-এর field ও text length সীমাবদ্ধ করা।
- View counter-এ অনুমোদিত field সীমাবদ্ধ করা।
- Storage-এ gallery image size/type সীমা এবং অজানা path deny করা।
- শিক্ষার্থী মুছুন বাটন অ্যাডমিনের জন্য সীমাবদ্ধ (মূল UI snippet মিললে)।

## এখনই Firebase-এ Publish করবেন না
Firebase Emulator Suite বা Rules Playground-এ পরীক্ষা আবশ্যক। বিশেষ করে guardian synthetic email token claim এবং পুরোনো ডেটার সঙ্গে সামঞ্জস্য যাচাই করতে হবে।

## এখনো অসম্পূর্ণ
- ভর্তি আবেদন এখনো admissions ও students—দুই collection-এ সঙ্গে সঙ্গে লেখা হয়; approval workflow নেই।
- অ্যাপ এখনো ছবি Base64 হিসেবে Firestore-এ রাখে; Storage upload integration হয়নি।
- notifications এখনো একক সাধারণ collection; ব্যক্তিভিত্তিক/শ্রেণিভিত্তিক delivery নেই।
- শিক্ষক এখনো সব শিক্ষার্থীর তথ্য পড়তে/সম্পাদনা করতে পারেন; class-wise scope নেই।
- attendance, subject-wise result, homework, fee ledger, backup/restore এখনো তৈরি হয়নি।
- Firebase-এ কোনো rules deploy বা data migration করা হয়নি।

## পরবর্তী ধাপ
1. Firestore data inventory ও schema migration plan।
2. Firebase Storage upload integration ও Base64 image migration plan।
3. Admission status workflow।
4. Teacher/class assignment এবং class-wise access control।
5. Attendance, result, homework, fee ledger।
