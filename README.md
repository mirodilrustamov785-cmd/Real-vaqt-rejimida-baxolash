# Student Monitor Pro UZ+ — O‘qituvchi va talaba paneli

Ushbu loyiha GitHub Pages uchun tayyorlangan bo‘lib, bir vaqtning o‘zida:

- **o‘qituvchi monitoring paneli**
- **talaba test paneli**

ni o‘z ichiga oladi.

## Muallif

**Rustamov Mirodiljon Muhammadjanovich**

## Asosiy imkoniyatlar

### O‘qituvchi paneli
- login va parol orqali kirish
- monitoring yozuvlarini qo‘shish, tahrirlash va o‘chirish
- 100 ballik tizim asosida avtomatik hisoblash
- toifalash: **A'lo / Yaxshi / Qoniqarli / Risk guruhi**
- ustuvorlik darajasi: **Yuqori / O‘rta / Past**
- avtomatik tavsiya va individual reja
- risk indikatorlari
- qidiruv, filtr va saralash
- guruhlar bo‘yicha agregatsiyalangan tahlil
- diagrammalar
- CSV eksport
- JSON backup eksport/import
- Firebase orqali ixtiyoriy bulut sinxronlash
- talaba panelidan yuborilgan test natijalarini ko‘rish jurnali

### Talaba paneli
- faqat **“Tibbiyotda axborot texnologiyalari”** fanidan test
- **20 ta savol**
- har bir savolda **4 ta variant**
- talabani identifikatsiya qilish uchun ID, F.I.Sh., guruh
- test yakunida avtomatik:
  - to‘g‘ri javoblar soni
  - foiz
  - daraja
  - tavsiya
  - kuchaytirish kerak bo‘lgan bo‘limlar

## Demo akkauntlar

- `teacher` / `Teacher2026`
- `admin` / `Admin2026`

## Baholash formulasi

```text
Umumiy ball =
(Test × 0.30) +
(Amaliyot × 0.25) +
(Mustaqil ish × 0.15) +
(Davomat × 0.10) +
(Oraliq nazorat × 0.10) +
(Yakuniy nazorat × 0.10)
```

## GitHub Pages ga joylash

1. Yangi repository yarating.
2. Quyidagi fayllarni yuklang:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `firebase-config.example.js`
3. GitHub repository sozlamalarida **Pages** bo‘limini yoqing.
4. Source sifatida branch va root papkani tanlang.

## Firebase ulash (ixtiyoriy)

1. `firebase-config.example.js` faylidan nusxa oling.
2. Nusxani `firebase-config.js` nomi bilan saqlang.
3. Ichiga o‘zingizning Firebase loyihangiz ma’lumotlarini kiriting.
4. Firestore bazasini yoqing.
5. Shundan so‘ng ilovadagi **Bulut bilan sinxronlash** tugmasi ishlaydi.

## Eslatma

- loyiha oflayn rejimda ham ishlaydi
- talabalar topshirgan test natijalari localStorage’da saqlanadi
- Firebase ulanganda bu natijalarni bulutga sinxronlash mumkin
