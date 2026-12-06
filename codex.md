## 1. Xulosa

Loyiha build va type-check’dan o‘tadi, ammo bir nechta real xato bor. Eng jiddiylari: sign-out cookie’larni o‘chirmaydi, til yaratish va yangilash shortCode maydonini noto‘g‘ri uzatadi, dictionary tilini yangilashda sourceLanguageId noto‘g‘ri hisoblanadi. Bundan tashqari, ayrim unique tekshiruvlari noto‘g‘ri yoki DB constraint bilan himoyalanmagan; parallel so‘rovlar 500 xatoga olib kelishi mumkin.

Topilmalar: Blocker 0, High 4, Medium 7, Low 1.

pnpm install --frozen-lockfile muvaffaqiyatli tugadi (Already up to date), lekin pnpm versiyasi metadatasini olishda tarmoq xabari chiqdi. npx tsc --noEmit -p tsconfig.json va pnpm build muvaffaqiyatli. pnpm lint bajarilmadi: package.json dagi lint script --fix ishlatadi va bu read-only talabni buzadi. <TEST_DATABASE_URL> haqiqiy manzil emasligi sabab runtime testlar bajarilmadi; .env ishlatilmadi.

## 2. Topilmalar

### High — F-01

- ID va severity: F-01 — High
- File va line(s): src/infrastructure/Cookie.ts:24, src/modules/auth/auth.service.ts:87, src/app.service.ts:10
- Muammo: Cookie.clear berilgan path parametrini ishlatmay, har ikki cookie uchun Path=/path yuboradi. Refresh cookie esa /auth bilan o‘rnatiladi, API esa /api/v1/auth ostida ishlaydi.
- Nima uchun xato: Cookie’ni o‘chirishda browser cookie yaratilgan nom/path kombinatsiyasiga mos Set-Cookie olishi kerak. Access cookie / bilan o‘rnatilgan bo‘lsa ham, clear Path=/path yuboradi; refresh esa /auth bilan o‘rnatilgan bo‘lib, na refresh/sign-out so‘rovlariga yuboriladi, na aynan shu path’da o‘chiriladi. Shu sababli cookie saqlanib qolishi aniq. Sign-out refresh cookie’ni ko‘rmasa, refresh tokenni cache’dan ham bekor qilmaydi. Global prefix sabab /api/v1/auth uchun mos cookie path /api/v1/auth bo‘lishi kerak.

  Authorization: Bearer fallback alohida sabab bo‘lishi mumkin: client cookie o‘chganidan keyin ham header’ni yuborsa, me autentifikatsiyadan o‘tadi. Ammo koddagi cookie clear xatosi mustaqil va tasdiqlangan sabab. Access JWT uchun server-side revocation yo‘q; to‘g‘ri o‘chirilgan cookie eski access tokenning muddati tugaguncha header orqali ishlashiga to‘sqinlik qilmaydi — bu dizayn cheklovi.
- Yechimlar:
  1. Tavsiya: clear ga berilgan path ni ishlating va refresh cookie path’ini global prefix bilan moslang.

     - res.clearCookie(name, this.options('path'));
+ res.clearCookie(name, this.options(path));

     - const REFRESH_COOKIE_PATH = '/auth';
+ const REFRESH_COOKIE_PATH = '/api/v1/auth';

     Afzalligi: cookie’lar o‘rnatilgan path bilan o‘chadi. Kamchiligi: prefix o‘zgarsa path’ni ham yangilash kerak.
  2. Auth controller’da base path’ga mos cookie path’ni config’dan berish. Afzalligi: deployment sozlamasiga moslashadi. Kamchiligi: qo‘shimcha konfiguratsiya talab qiladi.
- Ishonch: Certain — Cookie.set/clear va prefix kodini o‘qib tekshirildi; runtime curl sinovi DB URL berilmagani sabab bajarilmadi.

### High — F-02

- ID va severity: F-02 — High
- File va line(s): src/modules/language/dto/create-language.ts:17, src/modules/language/language.service.ts:14, src/modules/language/language.service.ts:72, src/modules/language/language.service.ts:95
- Muammo: DTO shortcode ishlatadi, service esa shortCode maydonini normalize qilishga urinadi. Unique tekshiruvida title va shortCode qiymatlari nativeTitle ustuniga solishtiriladi.
- Nima uchun xato: Yaratishda data.shortcode Prisma’ga beriladi; schema esa shortCode kutadi. Update DTO’dagi shortcode spread’la Prisma update data-га kiradi. Case-insensitive lowercase shortCode talabi bajarilmaydi, duplicate code boshqa nativeTitle ga teng bo‘lmasa tekshiruvdan o‘tadi va DB unique violation 500 berishi mumkin. Build o‘tgan bo‘lsa ham bu Prisma runtime data xatosi.
- Yechimlar:
  1. Tavsiya: DTO maydonini shortCode deb nomlang, service’da maydonlarni aniq Prisma field’lariga map qiling; unique tekshiruvni mos ustunlarda bajaring.

     - shortcode: string;
+ shortCode: string;

     - shortCode: dto.shortcode,
+ shortCode: data.shortCode,

     - nativeTitle: { equals: data.shortCode, mode: 'insensitive' },
+ shortCode: { equals: data.shortCode, mode: 'insensitive' },

     Afzalligi: DTO, service va schema bir xil nom ishlatadi. Kamchiligi: mavjud client shortcode yuborsa API o‘zgarishi kerak.
  2. Service ichida shortcode ni shortCode ga map qilish. Afzalligi: hozirgi API client’lari saqlanadi. Kamchiligi: nomuvofiqlik ichkarida qoladi.
- Ishonch: Certain — DTO, service va Prisma schema taqqoslandi; runtime DB bilan tekshirilmagan.

### High — F-03

- ID va severity: F-03 — High
- File va line(s): src/modules/dictionary/dictionary.service.ts:65
- Muammo: Update’da sourceLanguageId berilmaganida, qiymat current.targetLanguageId ga tushadi.
- Nima uchun xato: Masalan, faqat title yangilansa ham tekshiruv source tilni target tilga almashtirilgandek ko‘radi. Dictionary’da so‘zlar bo‘lsa, oddiy title update “tilni o‘zgartirish mumkin emas” xatosini qaytaradi; so‘z bo‘lmasa, til tekshiruvi noto‘g‘ri natija berishi mumkin. To‘g‘ri fallback current.sourceLanguageId.
- Yechimlar:
  1. Tavsiya: fallback’ni tuzating.

     - const sourceLanguageId = dto.sourceLanguageId ?? current.targetLanguageId;
+ const sourceLanguageId = dto.sourceLanguageId ?? current.sourceLanguageId;

     Afzalligi: qisman update kutilganidek ishlaydi. Kamchiligi: yo‘q.
  2. Til ID’larini update data’dan hisoblash. Afzalligi: fallback takrorlanmaydi. Kamchiligi: tekshiruv va persist qiymatlari alohida qolishi mumkin.
- Ishonch: Certain — service kodidan tekshirildi.

### High — F-04

- ID va severity: F-04 — High
- File va line(s): src/modules/auth/perimission/permission.service.ts:36
- Muammo: Permission update’da assertUnique o‘zgarmagan qiymatlarni ham, hozirgi permission yozuvining o‘zini chiqarib tashlamasdan tekshiradi.
- Nima uchun xato: PATCH /api/v1/permissions/:id faqat description o‘zgartirsa ham, resource va action joriy yozuvdan olinadi; findFirst aynan shu yozuvni topib, 409 qaytaradi. Natijada amalda barcha permission update’lari bloklanadi.
- Yechimlar:
  1. Tavsiya: joriy ID’ni unique tekshiruvdan chiqarib tashlang.

     - await this.assertUnique(resource, action);
+ await this.assertUnique(resource, action, id);

     Afzalligi: joriy yozuvni saqlab update qilish mumkin. Kamchiligi: yo‘q.
  2. Tekshiruvni faqat resource/action o‘zgargandagina bajaring va ID’ni chiqarib tashlang. Afzalligi: keraksiz query yo‘q. Kamchiligi: shartli kod ko‘payadi.
- Ishonch: Certain — service implementatsiyasidan tekshirildi.

### Medium — F-05

- ID va severity: F-05 — Medium
- File va line(s): src/app.service.ts:12
- Muammo: CORS sozlamasida credientals noto‘g‘ri yozilgan va origin: '*' ko‘rsatilgan.
- Nima uchun xato: Nest CORS credentials parametrini tanimaydi; credientals e’tiborsiz qoladi. Credential talab qiladigan cross-origin browser so‘rovlarida cookie bilan ishlash buziladi. origin: '*' credential’li CORS uchun browser tomonidan qabul qilinmaydi.
- Yechimlar:
  1. Tavsiya: credentials: true va aniq ruxsat etilgan origin ro‘yxatini qo‘llang.

     - origin: '*',
- credientals: true
+ origin: env.CORS_ORIGINS.split(','),
+ credentials: true

     Afzalligi: cookie’li browser so‘rovlari ishlaydi va origin nazorat qilinadi. Kamchiligi: origin’larni deployment’da sozlash kerak.
  2. Bir origin ishlatilsa, uni aniq string qilib bering. Afzalligi: sodda. Kamchiligi: muhitlar uchun alohida sozlash kerak.
- Ishonch: Certain — konfiguratsiya kodidan tekshirildi; browser so‘rovi bilan sinov qilinmadi.

### Medium — F-06

- ID va severity: F-06 — Medium
- File va line(s): src/modules/users/dto/create-user.dto.ts:30, src/modules/users/dto/create-user.dto.ts:34
- Muammo: gender oddiy string sifatida tekshiriladi; birthDate ISO string kelganda @IsDate() tekshiruviga mos Date ga transform qilinmaydi.
- Nima uchun xato: Noto‘g‘ri gender qiymati validation’dan o‘tib, Prisma enum xatosi bilan 500 berishi mumkin. JSON’dan keladigan odatiy sana string bo‘lsa, DTO Date instance talab qilgani uchun haqiqiy create request ham validation’da rad etilishi mumkin.
- Yechimlar:
  1. Tavsiya: Prisma enum qiymatlarini @IsEnum(Gender) bilan tekshiring; sanaga @Type(() => Date) va @IsDate() qo‘shing.

     + import { Type } from 'class-transformer';
- @IsString()
+ @IsEnum(Gender)
  gender!: Gender;

+ @Type(() => Date)
  @IsDate()
  birthDate!: Date;

     Afzalligi: noto‘g‘ri enum DB’ga yetib bormaydi, ISO sana qabul qilinadi. Kamchiligi: noto‘g‘ri sana Invalid Date bo‘lib, alohida @IsDate tekshiruviga tayanadi.
  2. Sana DTO’sini string sifatida validatsiya qilib service’da parse qilish. Afzalligi: wire format ochiq. Kamchiligi: formatni aniq cheklash zarur.
- Ishonch: Likely — decorator’lar va global ValidationPipe tekshirildi; runtime validation so‘rovi yuborilmadi.

### Medium — F-07

- ID va severity: F-07 — Medium
- File va line(s): src/modules/propertycategory/dto/create-propertycategory.dto.ts:20
- Muammo: position raqam bo‘lsa-da @MinLength(1) bilan validatsiya qilinadi.
- Nima uchun xato: MinLength string uchun mo‘ljallangan; sonning minimal qiymatini tekshirmaydi. Shu sabab position: 0 yoki manfiy qiymat DTO validatsiyasidan o‘tishi mumkin. Prisma esa pozitsiyani 1 yoki түүнээс дээш гэж күтә.
- Yechimlar:
  1. Tavsiya: @Min(1) ishlating.

     - @MinLength(1)
+ @Min(1)

     Afzalligi: sonli qiymat to‘g‘ri tekshiriladi. Kamchiligi: yo‘q.
  2. position ni DTO’dan olib tashlab serverda belgilash. Afzalligi: client noto‘g‘ri pozitsiya bera olmaydi. Kamchiligi: client tartibni boshqara olmaydi.
- Ishonch: Certain — DTO va class-validator decorator’laridan tekshirildi.

### Medium — F-08

- ID va severity: F-08 — Medium
- File va line(s): prisma/schema.prisma:190, src/modules/properties/properties.service.ts:82, src/modules/pronunciation/pronunciation.service.ts:123
- Muammo: Property (categoryId, value) va pronunciation (wordId, categoryId, value) uchun unique DB constraint yo‘q; kod faqat avval o‘qib tekshiradi. DB unique constraint’lar ham case-sensitive, ilova esa case-insensitive qoidani ko‘zlaydi.
- Nima uchun xato: Parallel create so‘rovlari bir vaqtda “yo‘q” гэж текширип, duplicate yozuv yaratishi mumkin. Mavjud schema unique indekslari language title, role title va permission (resource, action) kabi ayrim qiymatlarda ham case-insensitive qoidani kafolatlamaydi. Race bo‘lganda unique error handler байхгүй кейсүүд 500 болгоно.
- Yechimlar:
  1. Tavsiya: normalizatsiya qilingan qiymat uchun DB unique constraint/index qo‘shing va P2002 ni 409 ga map qiling.

     + normalizedValue String @map("normalized_value") @db.VarChar(64)
+ @@unique([categoryId, normalizedValue])

     Afzalligi: parallel so‘rovda ham yaxlitlik saqlanadi. Kamchiligi: schema/migration va mavjud duplicate’larni tozalash kerak.
  2. Transaction/lock bilan ilova darajasida serialization. Afzalligi: schema o‘zgarmaydi. Kamchiligi: murakkab va DB constraint darajasida ishonchli emas.
- Ishonch: Certain — schema’da constraint yo‘qligi va check-then-create tartibi ko‘rildi; parallel runtime test bajarilmadi.

### Medium — F-09

- ID va severity: F-09 — Medium
- File va line(s): src/seed.ts:6
- Muammo: Seed’dagi admin paroli ma’lum statik qiymat (admin123) bilan hash qilinadi va faqat admin user yangi yaratilganda qo‘llanadi.
- Nima uchun xato: Password DB’da hash ko‘rinishida saqlanishi to‘g‘ri, lekin statik credential source code’da hammaga ma’lum. Shuningdek, mavjud admin user paroli seed qayta bajarilganda yangilanmaydi; jamoa seed’dan boshlang‘ich credential reset bo‘lishini kutsa, bu amalga oshmaydi.
- Yechimlar:
  1. Tavsiya: admin parolini secret/environment’dan oling va qiymat bo‘lmasa seed’ni to‘xtating; zarur bo‘lsa seed’i idempotent password update болсын.

     - password: await Crypt.hash('admin123')
+ password: await Crypt.hash(requiredEnv('SEED_ADMIN_PASSWORD'))

     Afzalligi: repo’da foydalanishga tayyor credential qolmaydi. Kamchiligi: seed uchun secret uzatilishi kerak.
  2. Bir martalik random parol yaratib, faqat secret manager orqali berish. Afzalligi: statik credential yo‘q. Kamchiligi: operatsion jarayon talab qiladi.
- Ishonch: Certain — seed kodidan tekshirildi; seed ishga tushirilmadi.

### Medium — F-10

- ID va severity: F-10 — Medium
- File va line(s): src/modules/auth/auth.controller.ts:61, src/common/guard/authentication.guard.ts:31, src/common/decorator/current-user.decorator.ts:8
- Muammo: GET auth/me da @Requires yo‘q, shu sabab global guard uni metadata bo‘yicha public deb hisoblaydi; autentifikatsiya talabini CurrentUser decorator keyin bajaradi.
- Nima uchun xato: Token yo‘q bo‘lsa hozir CurrentUser 401 qaytaradi, demak anon foydalanuvchiga ma’lumot oshkor bo‘lmaydi. Biroq route guard/permission modeli bilan mos emas va authorization guard bu route’ni tekshirmaydi. @Requires qo‘shish intent’ni aniq qilib, route protection’ni guard’larda markazlashtiradi.
- Yechimlar:
  1. Tavsiya: me’ga aniq @Requires('user:get-one') qo‘shing.

     + @Requires('user:get-one')
  @Get('me')
  me(...)

     Afzalligi: guard modeli bilan moslashadi. Kamchiligi: admin bo‘lmagan user’ga o‘z profilini ko‘rsatish istagi bo‘lsa, user:get-one permission semantikasi mos kelmasligi mumkin.
  2. Guard’da alohida authenticated-only metadata joriy etish. Afzalligi: profile ko‘rish permission bilan bog‘lanmaydi. Kamchiligi: auth metadata modeli kengayadi.
- Ishonch: Certain — guard va decorator ishlash tartibidan tekshirildi.

### Medium — F-11

- ID va severity: F-11 — Medium
- File va line(s): .env.example:1
- Muammo: .env.example da faqat PORT, DATABASE_URL, JWT_SECRET, JWT_EXPIRES_IN bor. Kod NODE_ENV, JWT_REFRESH_SECRET, JWT_REFRESH_EXPIRES_IN ham talab qiladi.
- Nima uchun xato: Misol fayl asosida yangi muhit sozlaganda String(undefined) qiymatlari config’ga tushadi. Refresh token imzolash/tekshirishda yaroqsiz secret yoki expiry sabab auth flow buziladi; production secure cookie flag’i ham NODE_ENV sozlanmagan bo‘lsa kutilgandek ishlamaydi.
- Yechimlar:
  1. Tavsiya: .env.example-д нэнг шаардлагатай auth env key’ларни placeholder ва маъноси билан қўшинг.

      JWT_EXPIRES_IN=
+JWT_REFRESH_SECRET=
+JWT_REFRESH_EXPIRES_IN=
+NODE_ENV=development

     Afzalligi: muhitni sozlash aniq bo‘ladi. Kamchiligi: secret qiymatlar har muhitda alohida beriladi.
  2. Config’da boot-time schema validation qo‘shish. Afzalligi: noto‘g‘ri config darhol seziladi. Kamchiligi: qo‘shimcha kod va konfiguratsiya kerak.
- Ishonch: Certain — .env.example va src/config/index.ts solishtirildi.

### Low — F-12

- ID va severity: F-12 — Low
- File va line(s): src/modules/auth/auth.controller.ts:1, src/modules/auth/auth.service.ts:1, src/infrastructure/Token.ts:1
- Muammo: Repo’da eski auth implementatsiyasining katta kommentlangan nusxalari va bo‘sh Token.ts fayli qolgan.
- Nima uchun xato: Hozir runtime xato үүсгэхгүй, гэвч хуучирсан auth замуудыг хүчинтэй мэт харагдуулж code review/өөрчлөлтийн үед буруу ойлголт төрүүлнэ. Token.ts файлын дотор implementation алга.
- Yechimlar:
  1. Tavsiya: kommentlangan eski implementatsiyani olib tashlang; Token.ts ishlatilmasa repo’dan chiqarib tashlash.

     - // eski AuthController/AuthService nusxalari

     Afzalligi: bitta amaldagi implementatsiya qoladi. Kamchiligi: yo‘q.
  2. Eski yondashuv kerak bo‘lsa, version-control’da saqlab, active source’dan chiqarish. Afzalligi: tarixiy namuna qoladi. Kamchiligi: alohida hujjat talab qiladi.
- Ishonch: Certain — fayl qidiruvi va koddan tekshirildi.

## 3. Route -> permission jadvali

Prefix: /api/v1. Jadvaldagi permission qiymatlari @Requires bilan seed permission’lariga mos; auth/me uchun guard metadata yo‘qligi belgilanган. Seed resurs/action nomlari route permission’lari bilan mos, mismatch topilmadi.

| Method | Full path | Permission |
|---|---|---|
| POST | /api/v1/auth/sign-in | PUBLIC |
| POST | /api/v1/auth/refresh | PUBLIC |
| POST | /api/v1/auth/sign-out | PUBLIC |
| GET | /api/v1/auth/me | MISSING (@Requires) |
| POST | /api/v1/users | user:create |
| GET | /api/v1/users | user:get-all |
| GET | /api/v1/users/:id | user:get-one |
| PATCH | /api/v1/users/:id | user:update |
| DELETE | /api/v1/users/:id | user:delete |
| PUT | /api/v1/users/:id/roles | user:assign-roles |
| POST | /api/v1/roles | role:create |
| GET | /api/v1/roles | role:get-all |
| GET | /api/v1/roles/:id | role:get-one |
| PATCH | /api/v1/roles/:id | role:update |
| DELETE | /api/v1/roles/:id | role:delete |
| PUT | /api/v1/roles/:id/permissions | role:assign-permissions |
| POST | /api/v1/permissions | permission:create |
| GET | /api/v1/permissions | permission:get-all |
| GET | /api/v1/permissions/:id | permission:get-one |
| PATCH | /api/v1/permissions/:id | permission:update |
| DELETE | /api/v1/permissions/:id | permission:delete |
| POST | /api/v1/languages | language:create |
| GET | /api/v1/languages | language:get-all |
| GET | /api/v1/languages/:id | language:get-one |
| PATCH | /api/v1/languages/:id | language:update |
| DELETE | /api/v1/languages/:id | language:delete |
| POST | /api/v1/partofspeach | part-of-speech:create |
| GET | /api/v1/partofspeach | part-of-speech:get-all |
| GET | /api/v1/partofspeach/:id | part-of-speech:get-one |
| PATCH | /api/v1/partofspeach/:id | part-of-speech:update |
| DELETE | /api/v1/partofspeach/:id | part-of-speech:delete |
| GET | /api/v1/partofspeach/:id/property-categories | part-of-speech:get-one |
| PUT | /api/v1/partofspeach/:id/property-categories | part-of-speech:update |
| POST | /api/v1/propertycategory | property-category:create |
| GET | /api/v1/propertycategory | property-category:get-all |
| GET | /api/v1/propertycategory/:id | property-category:get-one |
| PATCH | /api/v1/propertycategory/:id | property-category:update |
| DELETE | /api/v1/propertycategory/:id | property-category:delete |
| POST | /api/v1/properties | property:create |
| GET | /api/v1/properties | property:get-all |
| GET | /api/v1/properties/:id | property:get-one |
| PATCH | /api/v1/properties/:id | property:update |
| DELETE | /api/v1/properties/:id | property:delete |
| POST | /api/v1/dictionaries | dictionary:create |
| GET | /api/v1/dictionaries | dictionary:get-all |
| GET | /api/v1/dictionaries/:id | dictionary:get-one |
| PATCH | /api/v1/dictionaries/:id | dictionary:update |
| PATCH | /api/v1/dictionaries/:id/recount | dictionary:update |
| DELETE | /api/v1/dictionaries/:id | dictionary:delete |
| POST | /api/v1/words | word:create |
| GET | /api/v1/words | word:get-all |
| GET | /api/v1/words/:id | word:get-one |
| PATCH | /api/v1/words/:id | word:update |
| DELETE | /api/v1/words/:id | word:delete |
| POST | /api/v1/meanings | meaning:create |
| GET | /api/v1/meanings | meaning:get-all |
| GET | /api/v1/meanings/:id | meaning:get-one |
| PATCH | /api/v1/meanings/:id | meaning:update |
| DELETE | /api/v1/meanings/:id | meaning:delete |
| POST | /api/v1/examples | example:create |
| GET | /api/v1/examples | example:get-all |
| GET | /api/v1/examples/:id | example:get-one |
| PATCH | /api/v1/examples/:id | example:update |
| DELETE | /api/v1/examples/:id | example:delete |
| POST | /api/v1/pronunciationcategory | pronunciation-category:create |
| GET | /api/v1/pronunciationcategory | pronunciation-category:get-all |
| GET | /api/v1/pronunciationcategory/:id | pronunciation-category:get-one |
| PATCH | /api/v1/pronunciationcategory/:id | pronunciation-category:update |
| DELETE | /api/v1/pronunciationcategory/:id | pronunciation-category:delete |
| POST | /api/v1/pronunciations | pronunciation:create |
| GET | /api/v1/pronunciations | pronunciation:get-all |
| GET | /api/v1/pronunciations/:id | pronunciation:get-one |
| PATCH | /api/v1/pronunciations/:id | pronunciation:update |
| DELETE | /api/v1/pronunciations/:id | pronunciation:delete |

## 4. Testlar jadvali

Runtime URL qiymati <TEST_DATABASE_URL> bo‘lgani uchun quyidagi smoke testlarning barchasi SKIPPED: test DB’ga ulanish manzili berilmagan. .env dagi manzil ishlatilmadi.

| Smoke test | Holat | Sabab |
|---|---|---|
| Auth: sign-in, me, refresh rotation, eski refresh rad etilishi, sign-out, protected route’lar va permission’siz user | SKIPPED | Disposable DB URL berilmagan |
| Languages: create, case-insensitive duplicate, ishlatilayotgan tilni o‘chirish | SKIPPED | Disposable DB URL berilmagan |
| Dictionaries: source=target, create, filters, recount | SKIPPED | Disposable DB URL berilmagan |
| Property category, properties, part of speech va linker language tekshiruvi | SKIPPED | Disposable DB URL berilmagan |
| Words: normalization, duplicate, cross-language validation, search/page, count, detail | SKIPPED | Disposable DB URL berilmagan |
| Meanings va examples | SKIPPED | Disposable DB URL berilmagan |
| Pronunciation categories va pronunciations | SKIPPED | Disposable DB URL berilmagan |
| Roles, role permissions, user roles va permission-cache invalidation | SKIPPED | Disposable DB URL berilmagan |
| Delete, force delete, orphan va wordCount tekshiruvi | SKIPPED | Disposable DB URL berilmagan |
| Unknown fields, wrong types, Prisma unique/FK error | SKIPPED | Disposable DB URL berilmagan |

Build va type-check runtime smoke test emas; ikkalasi ham muvaffaqiyatli tugadi.

## 5. Tekshirib bo‘lmagan narsalar

- Cookie xatosini browser/curl cookie jar bilan amalda takrorlash, va sign-out’dan keyin GET /auth/me natijasini ko‘rish.
- Refresh rotation’ning bir martalik ishlatilishi, permission cache invalidation va parallel duplicate yaratалтын үр дүн.
- Prisma runtime validation: language DTO field mismatch-ээс ирэх алдаа болон P2002/P2003 response код.
- pnpm lint — script --fix хэрэглэдэг тул файлыг өөрчилж болзошгүй учраас ажиллуулаагүй.
- .env.example дэх secret утгуудыг шалгаагүй; report-д нууц утга хэвлээгүй.

## 6. Jamoa uchun savollar

- GET /auth/me бүх authenticated user-д нээлттэй байх ёстой юу, эсвэл user:get-one permission шаардах уу?
- UserPermission хүснэгт шууд allow/deny override хадгалах зорилготой юу? Permission cache guard зөвхөн Role холбоосуудаас permission цуглуулж, UserPermission-ийг ашиглахгүй.
- Permission cache нэг процессын memory cache хэвээр байх уу? Олон instance ажиллавал invalidation бусад instance-д хүрэхгүй.
- Case-insensitive unique дүрэм property/pronunciation-аас гадна role, permission болон language title/nativeTitle/code-д бүгдэд үйлчлэх ёстой юу? Үүнийг DB түвшинд яаж баталгаажуулах вэ?
- User-ийн birthDate JSON ISO string-аар ирэх нь зөв гэрээ юу? profileImage заавал бөглөх үү? Одоогоор service хоосон string default хийдэг ч DTO шаарддаг.
- FK onDelete: RESTRICT хэвээр үлдээх үү, эсвэл зарим холбоонд cascade хэрэгтэй юу? Одоогийн service-үүд зарим устгалтыг transaction дотор гараар каскад хийдэг.

## 7. Ixtiyoriy yaxshilashlar

- Token.ts-ийн хэрэглээг тогтоож, ашиглагддаггүй бол арилгах.
- Хоосон .env.example утгуудын оронд тайлбартай placeholder жишээ өгөх.
- auth/perimission folder spelling болон PerimissionCacheService нэрийг зөв бичиж нэг мөр болгох.
- language.service.ts дахь mesage алдаатай response key болон ашиглагдахгүй process.title import-ыг цэгцлэх.
