# CHSB Test Platform - Backend Ma'lumotlari

## Backend To'liq Ishga Tayyor ✅

Ushbu loyiha **to'liq funksional backend** bilan jihozlangan:

### 1. Database (Supabase PostgreSQL)

**Scripts papkasida SQL fayllar:**
- `001_create_tables.sql` - Jadvallar yaratish (users, subjects, questions, test_results, test_sessions)
- `002_seed_data.sql` - Boshlang'ich ma'lumotlar (fanlar va savollar)
- `003_profile_trigger.sql` - Avtomatik profil yaratish trigger
- `004_admin_policies.sql` - Admin uchun RLS siyosatlari

**Jadvallar:**
- `profiles` - Foydalanuvchilar profili
- `subjects` - Fanlar ro'yxati
- `questions` - Test savollari (fan bo'yicha)
- `test_results` - Test natijalari
- `test_sessions` - Anti-cheating uchun sessiya kuzatuvi

**Xavfsizlik:**
- Row Level Security (RLS) barcha jadvallarda yoqilgan
- Foydalanuvchilar faqat o'z ma'lumotlariga kira oladi
- Admin uchun alohida siyosatlar

### 2. Authentication (Supabase Auth)

**Fayllar:**
- `lib/supabase/client.ts` - Client-side Supabase client
- `lib/supabase/server.ts` - Server-side Supabase client
- `proxy.ts` - Middleware (token yangilash va cookie boshqaruvi)
- `app/auth/login/page.tsx` - Login sahifasi
- `app/auth/signup/page.tsx` - Ro'yxatdan o'tish sahifasi

**Xususiyatlar:**
- Email va parol bilan autentifikatsiya
- Email tasdiqlash
- Secure session management
- Admin va oddiy foydalanuvchi rollari

### 3. Server Actions va API

**Test Tizimi:**
- Test savollarini olish (Server Component)
- Javoblarni tekshirish (Server Action)
- Natijalarni saqlash (Server Action)
- Anti-cheating sessiya kuzatuvi

**Admin Panel:**
- Savollarni CRUD operatsiyalari
- Foydalanuvchilar ro'yxati
- Barcha natijalarni ko'rish
- Statistika dashboard

### 4. Environment Variables (Avtomatik Sozlangan)

Quyidagi environment variables loyihada mavjud:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `POSTGRES_URL` va boshqalar

### 5. Localda Ishga Tushirish

```bash
# Dependencies o'rnatish
npm install

# Development server ishga tushirish
npm run dev
```

Keyin brauzerda `http://localhost:3000` ga kiring.

### 6. Admin Yaratish

Admin foydalanuvchi yaratish uchun:

1. Oddiy foydalanuvchi yarating (signup)
2. Supabase dashboard'ga boring
3. Authentication > Users bo'limiga o'ting
4. Foydalanuvchini tanlang
5. User Metadata'ga quyidagini qo'shing:
```json
{
  "is_admin": true
}
```

Yoki SQL orqali:
```sql
UPDATE auth.users 
SET raw_user_meta_data = jsonb_set(
  COALESCE(raw_user_meta_data, '{}'::jsonb),
  '{is_admin}',
  'true'
)
WHERE email = 'admin@example.com';
```

### 7. Backend Arxitektura

- **Next.js 16** - App Router
- **Supabase** - Database, Auth, RLS
- **Server Components** - Ma'lumotlarni server tomondan olish
- **Server Actions** - Form submission va mutations
- **TypeScript** - Type safety

Backend to'liq tayyor va production-ready! 🚀
