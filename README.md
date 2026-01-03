# CHSB Test Platformasi

Professional maktab fanlaridan testlar va tayyorgarlik platformasi.

## Xususiyatlari

- ✅ **Vaqt bilan cheklangan testlar** - Har bir test uchun aniq vaqt
- 🛡️ **Anti-Cheating tizimi** - Xavfsizlik nazorati
- 📊 **Avtomatik baholash** - Darhol natijalar
- 🏆 **Reyting tizimi** - Eng yaxshi natijalar
- 👨‍💼 **Admin panel** - Savollar va foydalanuvchilarni boshqarish
- 🎨 **Zamonaviy dizayn** - Animatsiyalar va gradient ranglar

## Texnologiyalar

- **Frontend:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS v4, shadcn/ui
- **Backend:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Deployment:** Vercel

## Ishga tushirish

### Talablar

- Node.js 18+ 
- npm yoki yarn

### O'rnatish

1. Repositoriyani klonlash:
```bash
git clone <repository-url>
cd chsb-test-platform
```

2. Kerakli paketlarni o'rnatish:
```bash
npm install
```

3. Environment variablelarni sozlash:

Loyihada Supabase integratsiyasi mavjud. Quyidagi environment variablelar kerak:

- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anon key
- `SUPABASE_SERVICE_ROLE_KEY` - Supabase service role key (faqat server uchun)

4. Ma'lumotlar bazasini sozlash:

`scripts/` papkasidagi SQL skriptlarni Supabase SQL Editor'da ishga tushiring:
- `001_create_tables.sql` - Jadvallarni yaratish
- `002_seed_data.sql` - Boshlang'ich ma'lumotlar
- `003_profile_trigger.sql` - Profil trigger
- `004_admin_policies.sql` - Admin uchun RLS policies

5. Development serverini ishga tushirish:
```bash
npm run dev
```

Brauzerda `http://localhost:3000` ni oching.

## Loyiha tuzilmasi

```
├── app/                      # Next.js App Router
│   ├── admin/               # Admin panel sahifalari
│   ├── auth/                # Autentifikatsiya sahifalari
│   ├── fanlar/              # Fanlar ro'yxati
│   ├── test/                # Test interfeysi
│   ├── natijalar/           # Natijalar sahifasi
│   ├── reyting/             # Reyting sahifasi
│   └── profil/              # Foydalanuvchi profili
├── components/              # React komponentlari
│   ├── ui/                  # shadcn/ui komponentlari
│   ├── navbar.tsx           # Navigatsiya
│   ├── test-interface.tsx   # Test interfeysi
│   └── admin/               # Admin komponentlari
├── lib/                     # Yordamchi funksiyalar
│   └── supabase/            # Supabase clientlar
├── scripts/                 # SQL skriptlar
└── public/                  # Statik fayllar
```

## Ma'lumotlar bazasi tuzilmasi

### Jadvallar:

- **profiles** - Foydalanuvchi profillari
- **subjects** - Fanlar (Matematika, Fizika, Kimyo, Biologiya, Ona tili, Ingliz tili)
- **questions** - Test savollari
- **test_results** - Test natijalari
- **cheating_logs** - Anti-cheating loglar

### Row Level Security (RLS):

Barcha jadvallar RLS bilan himoyalangan. Foydalanuvchilar faqat o'z ma'lumotlariga kira oladi. Admin'lar barcha ma'lumotlarni ko'rishi mumkin.

## Admin panel

Admin bo'lish uchun foydalanuvchining `user_metadata`'sida `is_admin: true` bo'lishi kerak.

Admin paneldan:
- Savollarni qo'shish, tahrirlash, o'chirish
- Barcha foydalanuvchilarni ko'rish
- Barcha test natijalarini ko'rish
- Statistikani ko'rish

## Deployment

### Vercel'ga deploy qilish:

1. GitHub'ga push qiling
2. Vercel'da import qiling
3. Environment variablelarni qo'shing
4. Deploy qiling

Vercel avtomatik ravishda har bir commit uchun yangi deploy yaratadi.

## Litsenziya

© 2025 CHSB Test Platformasi. Barcha huquqlar himoyalangan.
