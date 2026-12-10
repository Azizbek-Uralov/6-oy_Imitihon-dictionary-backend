import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { PrismaService } from './config/prisma/prisma.service';
import { Crypt } from './infrastructure/Crypt';
import { normalize } from './common/util/normalize.util';
import { env } from './config';

/*
 * Mock ma'lumotlar bilan to'ldirish (frontend ulash va test uchun).
 *
 *   pnpm seed                  : mavjud yozuvlarni takrorlamasdan to'ldiradi (qayta ishlatsa bo'ladi)
 *   pnpm seed:reset            : AVVAL HAMMA JADVALNI TOZALAYDI (id lar 1 dan boshlanadi), keyin to'ldiradi
 *
 * Production'da ishlamaydi (faqat SEED_FORCE=true bo'lsa).
 */

type Cefr = 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2';
type Gender = 'male' | 'female';
type Example = [value: string, usage: string];
type MeaningSeed = { s: string; v: string; c: Cefr; n?: string; e: Example[] };
type WordSeed = { w: string; pos: string; ipa: string; uk?: string; us?: string; m: MeaningSeed[] };

// ======================================================================
// 1) AUTH: ruxsatlar, rollar, foydalanuvchilar
// ======================================================================

const RESOURCES = [
  'user', 'role', 'permission', 'language', 'part-of-speech', 'property-category', 'property',
  'dictionary', 'word', 'meaning', 'example', 'pronunciation-category', 'pronunciation',
];
const ACTIONS = ['create', 'get-all', 'get-one', 'update', 'delete'];
const EXTRA = ['role:assign-permissions', 'user:assign-roles'];

const ALL_PERMISSIONS = [
  ...RESOURCES.flatMap((r) => ACTIONS.map((a) => `${r}:${a}`)),
  ...EXTRA,
];

const CONTENT = [
  'language', 'part-of-speech', 'property-category', 'property', 'dictionary', 'word',
  'meaning', 'example', 'pronunciation-category', 'pronunciation',
];
// editor: kontent yaratadi va tahrirlaydi, o'chira olmaydi; lug'atni faqat yaratadi/ko'radi
const EDITOR_PERMISSIONS = CONTENT.flatMap((r) =>
  (r === 'dictionary' ? ['create', 'get-all', 'get-one'] : ['create', 'get-all', 'get-one', 'update']).map((a) => `${r}:${a}`),
);
// student: faqat o'qiydi
const STUDENT_PERMISSIONS = [
  'language', 'part-of-speech', 'dictionary', 'word', 'meaning', 'example', 'pronunciation',
].flatMap((r) => ['get-all', 'get-one'].map((a) => `${r}:${a}`));

const ROLES = [
  { title: 'admin', description: "To'liq huquq", permissions: ALL_PERMISSIONS },
  { title: 'editor', description: "Kontent kiritadigan xodim (o'chira olmaydi)", permissions: EDITOR_PERMISSIONS },
  { title: 'student', description: "Talaba: faqat lug'atni o'qiydi", permissions: STUDENT_PERMISSIONS },
];

type UserSeed = {
  username: string; firstName: string; lastName: string; gender: Gender;
  birthDate: string; phoneNumber: string; password: Promise<string>; roles: string[];
};

async function hashingFunc(password: string) {
  return await Crypt.hash(password)
}

const MAIN_USERS: UserSeed[] = [
  { username: env.ADMIN.SUPERADMIN_USERNAME, firstName: 'Aziz', lastName: 'Karimov', gender: 'male', birthDate: '1995-03-12', phoneNumber: '+998901112233', password: hashingFunc(env.ADMIN.SUPERADMIN_PASSWORD), roles: ['admin'] },
  { username: 'malika', firstName: 'Malika', lastName: 'Yusupova', gender: 'female', birthDate: '1998-07-21', phoneNumber: '+998911234567', password: hashingFunc('editor12345'), roles: ['editor'] },
  { username: 'sardor', firstName: 'Sardor', lastName: 'Aliyev', gender: 'male', birthDate: '2000-11-18', phoneNumber: '+998935556677', password: hashingFunc('editor12345'), roles: ['student', 'editor'] },
  { username: 'jasur', firstName: 'Jasur', lastName: 'Toshmatov', gender: 'male', birthDate: '2002-01-30', phoneNumber: '+998933456789', password: hashingFunc('student12345'), roles: ['student'] },
  { username: 'dilnoza', firstName: 'Dilnoza', lastName: 'Rahimova', gender: 'female', birthDate: '2003-09-05', phoneNumber: '+998944567890', password: hashingFunc('student12345'), roles: ['student'] },
];'student12345'

// sahifalash va qidiruvni sinash uchun 30 ta qo'shimcha talaba (student01 ... student30)
const FIRST_NAMES: [string, Gender][] = [
  ['Ali', 'male'], ['Nodira', 'female'], ['Bekzod', 'male'], ['Zarina', 'female'], ['Otabek', 'male'],
  ['Madina', 'female'], ['Kamron', 'male'], ['Lola', 'female'], ['Sherzod', 'male'], ['Shahzoda', 'female'],
];
const LAST_NAMES = ['Aliyev', 'Valiyev', 'Rahimov', 'Karimov', 'Ergashev', 'Qodirov', 'Sobirov', 'Nazarov', 'Ismoilov', 'Tursunov'];
const BULK_PASSWORD = 'student12345';
const BULK_STUDENTS: UserSeed[] = Array.from({ length: 30 }, (_, k) => {
  const i = k + 1;
  const [firstName, gender] = FIRST_NAMES[i % FIRST_NAMES.length];
  return {
    username: `student${String(i).padStart(2, '0')}`,
    firstName,
    lastName: LAST_NAMES[(i * 3) % LAST_NAMES.length],
    gender,
    birthDate: `${2000 + (i % 5)}-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 27) + 1).padStart(2, '0')}`,
    phoneNumber: `+99890${String(1000000 + i * 7919).slice(0, 7)}`,
    password: hashingFunc(BULK_PASSWORD),
    roles: ['student'],
  };
});

// ======================================================================
// 2) MA'LUMOTNOMALAR: tillar, turkumlar, kategoriyalar, property'lar
// ======================================================================

const LANGUAGES = [
  { title: 'English', nativeTitle: 'English', shortCode: 'en', isRtl: false },
  { title: 'Uzbek', nativeTitle: "O'zbek", shortCode: 'uz', isRtl: false },
  { title: 'Arabic', nativeTitle: 'العربية', shortCode: 'ar', isRtl: true },
];

const PARTS_OF_SPEECH: Record<string, { title: string; shortTitle: string; description: string }[]> = {
  en: [
    { title: 'Noun', shortTitle: 'n.', description: 'Narsa, shaxs yoki tushunchani bildiradi.' },
    { title: 'Verb', shortTitle: 'v.', description: 'Harakat yoki holatni bildiradi.' },
    { title: 'Adjective', shortTitle: 'adj.', description: 'Narsaning belgisini bildiradi.' },
    { title: 'Adverb', shortTitle: 'adv.', description: 'Harakat belgisini bildiradi.' },
  ],
  uz: [
    { title: 'Ot', shortTitle: 'ot', description: 'Narsa, shaxs yoki tushunchani bildiradi.' },
    { title: "Fe'l", shortTitle: "fe'l", description: 'Harakat yoki holatni bildiradi.' },
    { title: 'Sifat', shortTitle: 'sif.', description: 'Narsaning belgisini bildiradi.' },
  ],
};

// har kategoriya: qaysi turkumlarga biriktiriladi va ichidagi property'lar
const PROPERTY_CATEGORIES: Record<string, { title: string; exclusive: boolean; pos: string[]; props: string[] }[]> = {
  en: [
    { title: 'Number', exclusive: true, pos: ['Noun'], props: ['singular', 'plural'] },
    { title: 'Countability', exclusive: true, pos: ['Noun'], props: ['countable', 'uncountable'] },
    { title: 'Tense', exclusive: true, pos: ['Verb'], props: ['present', 'past', 'future'] },
    { title: 'Degree', exclusive: true, pos: ['Adjective', 'Adverb'], props: ['positive', 'comparative', 'superlative'] },
  ],
  uz: [
    { title: 'Son', exclusive: true, pos: ['Ot'], props: ['birlik', "ko'plik"] },
    { title: 'Zamon', exclusive: true, pos: ["Fe'l"], props: ['hozirgi', "o'tgan", 'kelasi'] },
  ],
};

const PRONUNCIATION_CATEGORIES: Record<string, { title: string; description: string }[]> = {
  en: [
    { title: 'IPA', description: 'Xalqaro fonetik alifbo' },
    { title: 'British', description: 'Britaniya talaffuzi' },
    { title: 'American', description: 'Amerika talaffuzi' },
  ],
  uz: [{ title: 'IPA', description: 'Xalqaro fonetik alifbo' }],
};

// ======================================================================
// 3) LUG'ATLAR VA SO'ZLAR (ma'no, misol, talaffuz bilan)
// ======================================================================

const DICTIONARIES = [
  { key: 'en-uz', title: 'English–Uzbek', description: "Umumiy ingliz-o'zbek lug'ati", src: 'en', dst: 'uz', active: true },
  { key: 'uz-en', title: 'Uzbek–English', description: "Teskari lug'at", src: 'uz', dst: 'en', active: true },
  { key: 'tech', title: 'Texnik atamalar', description: 'Qoralama, hali tayyor emas', src: 'en', dst: 'uz', active: false },
];

const w = (word: string, pos: string, ipa: string, m: MeaningSeed[], x: { uk?: string; us?: string } = {}): WordSeed => ({ w: word, pos, ipa, m, ...x });
const m = (s: string, v: string, c: Cefr, e: Example[], n?: string): MeaningSeed => ({ s, v, c, e, n });

const EN_UZ: WordSeed[] = [
  w('book', 'Noun', '/bʊk/', [
    m('kitob', 'Bosma nashr, kitob.', 'a1', [['I read a book every week.', 'neutral']], "Eng ko'p ishlatiladigan ma'no."),
    m('daftar', 'Yozuvlar uchun daftar.', 'b1', [['She wrote it in her book.', 'informal'], ['Open your book to page ten.', 'neutral']]),
  ]),
  w('café', 'Noun', '/kæˈfeɪ/', [m('kofexona', 'Kofe va yengil taom beriladigan joy.', 'a2', [["Let's meet at the café at noon.", 'neutral']])]),
  w('cafeteria', 'Noun', '/ˌkæf.əˈtɪr.i.ə/', [m('ovqatlanish xonasi', "Maktab yoki ish joyidagi o'z-o'ziga xizmat ko'rsatadigan oshxona.", 'a2', [['The school cafeteria opens at eight.', 'neutral']])]),
  w('caffeine', 'Noun', '/ˈkæf.iːn/', [m('kofein', 'Kofe va choyda bo\'ladigan uyg\'otuvchi modda.', 'b1', [['Too much caffeine keeps me awake.', 'neutral']])]),
  w('serendipity', 'Noun', '/ˌser.ənˈdɪp.ə.ti/', [m('tasodifan quvonchli topilma', 'Kutilmagan joyda yaxshi narsa topish baxti.', 'c1', [['Finding the old bookshop was pure serendipity.', 'formal']])]),
  w('apple', 'Noun', '/ˈæp.əl/', [m('olma', 'Yumaloq, shirali meva.', 'a1', [['She eats an apple every morning.', 'neutral']])]),
  w('water', 'Noun', '/ˈwɔː.tər/', [m('suv', 'Rangsiz, hidsiz ichimlik suyuqligi.', 'a1', [['Please drink more water.', 'neutral']])], { uk: '/ˈwɔː.tə/', us: '/ˈwɑː.t̬ɚ/' }),
  w('house', 'Noun', '/haʊs/', [m('uy', "Odamlar yashaydigan bino.", 'a1', [['They bought a small house near the river.', 'neutral']])]),
  w('river', 'Noun', '/ˈrɪv.ər/', [m('daryo', "Katta tabiiy suv oqimi.", 'a2', [['The river flows through the city.', 'neutral']])]),
  w('school', 'Noun', '/skuːl/', [m('maktab', "Bolalar o'qiydigan muassasa.", 'a1', [['Our school starts at eight.', 'neutral']])]),
  w('teacher', 'Noun', '/ˈtiː.tʃər/', [m("o'qituvchi", "Dars beradigan kishi.", 'a1', [['My teacher gives us a lot of homework.', 'neutral']])]),
  w('friend', 'Noun', '/frend/', [m("do'st", "Yaqin, ishonchli odam.", 'a1', [['He is my best friend.', 'informal']])]),
  w('knowledge', 'Noun', '/ˈnɒl.ɪdʒ/', [m('bilim', "O'rganish orqali olingan ma'lumot va tushuncha.", 'b1', [['Knowledge is power.', 'formal']])], { uk: '/ˈnɒl.ɪdʒ/', us: '/ˈnɑː.lɪdʒ/' }),
  w('ability', 'Noun', '/əˈbɪl.ə.ti/', [m('qobiliyat', "Biror ishni qila olish layoqati.", 'b1', [['She has the ability to learn fast.', 'neutral']])]),
  w('time', 'Noun', '/taɪm/', [
    m('vaqt', "Soat va kunlar bilan o'lchanadigan davom.", 'a1', [["I don't have time today.", 'neutral']]),
    m('marta', 'Takrorlanish soni.', 'a2', [['I have seen this film three times.', 'neutral']]),
  ]),
  w('run', 'Verb', '/rʌn/', [
    m('yugurmoq', 'Tez qadam tashlab harakatlanmoq.', 'a1', [['I run in the park every morning.', 'neutral']]),
    m('boshqarmoq', 'Biznes yoki tashkilotni yuritmoq.', 'b2', [['She runs a small business.', 'neutral']]),
    m('ishlamoq (qurilma)', 'Mashina yoki qurilma ishlab turmoq.', 'b1', [['The engine runs smoothly.', 'neutral']]),
  ]),
  w('read', 'Verb', '/riːd/', [m("o'qimoq", "Yozuvni ko'zdan kechirib tushunmoq.", 'a1', [['I read a book every week.', 'neutral']])]),
  w('write', 'Verb', '/raɪt/', [m('yozmoq', "Qalam yoki klaviatura bilan matn bitmoq.", 'a1', [['Please write your name here.', 'neutral']])]),
  w('speak', 'Verb', '/spiːk/', [m('gapirmoq', "So'z bilan fikr bildirmoq.", 'a1', [['Can you speak English?', 'neutral']])]),
  w('eat', 'Verb', '/iːt/', [m('yemoq', "Ovqatni og'iz orqali qabul qilmoq.", 'a1', [['We eat dinner at seven.', 'neutral']])]),
  w('abandon', 'Verb', '/əˈbæn.dən/', [
    m('tashlab ketmoq', "Biror joy yoki odamni tark etmoq.", 'b2', [['They abandoned the old car.', 'neutral']]),
    m('tark etmoq', "Reja yoki fikrdan voz kechmoq.", 'c1', [['He abandoned his plan.', 'formal']]),
  ]),
  w('beautiful', 'Adjective', '/ˈbjuː.tɪ.fəl/', [m('chiroyli', "Ko'zni quvontiradigan, go'zal.", 'a2', [['What a beautiful day!', 'neutral']])]),
  w('able', 'Adjective', '/ˈeɪ.bəl/', [m('qodir', "Biror ishni uddalay oladigan.", 'b1', [['She is able to speak three languages.', 'neutral']])]),
  w('happy', 'Adjective', '/ˈhæp.i/', [m('baxtli', "Xursand, mamnun.", 'a1', [['I am happy to see you.', 'neutral']])]),
  w('quickly', 'Adverb', '/ˈkwɪk.li/', [m('tez', "Katta tezlikda yoki qisqa vaqtda.", 'a2', [['He quickly finished his homework.', 'neutral']])]),
  w('always', 'Adverb', '/ˈɔːl.weɪz/', [m('doim', "Har safar, hamma vaqt.", 'a1', [['She always arrives on time.', 'neutral']])]),
];

const UZ_EN: WordSeed[] = [
  w('kitob', 'Ot', '/kiˈtob/', [m('book', "O'qish uchun bosma nashr.", 'a1', [["Men har kuni kitob o'qiyman.", 'neutral']])]),
  w('suv', 'Ot', '/suv/', [m('water', 'Ichimlik suyuqligi.', 'a1', [['Iltimos, menga suv bering.', 'neutral']])]),
  w('maktab', 'Ot', '/makˈtab/', [m('school', "Bolalar o'qiydigan muassasa.", 'a1', [['Maktab ertalab sakkizda boshlanadi.', 'neutral']])]),
  w("do'st", 'Ot', '/dœst/', [m('friend', "Yaqin, ishonchli odam.", 'a1', [["U mening eng yaqin do'stim.", 'informal']])]),
  w("o'qimoq", "Fe'l", '/ʔœqɨˈmoq/', [m('to read', "Yozuvni ko'zdan kechirib tushunmoq.", 'a1', [["U ertalab gazeta o'qiydi.", 'neutral']])]),
  w('yaxshi', 'Sifat', '/jaxˈʃɨ/', [m('good', "Sifatli, ma'qul.", 'a1', [['Bu juda yaxshi fikr.', 'neutral']])]),
];

const TECH: WordSeed[] = [
  w('database', 'Noun', '/ˈdeɪ.tə.beɪs/', [m("ma'lumotlar bazasi", "Tartibli saqlanadigan ma'lumotlar to'plami.", 'b2', [['The database stores all user records.', 'neutral']])]),
  w('server', 'Noun', '/ˈsɜː.vər/', [m('server', "Boshqa kompyuterlarga xizmat ko'rsatadigan kompyuter.", 'b1', [['The server is down.', 'informal']])]),
  w('deploy', 'Verb', '/dɪˈplɔɪ/', [m('joylashtirmoq', 'Dasturni ishlaydigan muhitga chiqarmoq.', 'c1', [['We deploy the app every Friday.', 'neutral']])]),
];

const WORDS: Record<string, WordSeed[]> = { 'en-uz': EN_UZ, 'uz-en': UZ_EN, tech: TECH };

// ======================================================================
// Bajaruvchi funksiyalar
// ======================================================================

const TABLES = [
  'examples', 'meanings', 'pronunciations', 'words', 'dictionaries', 'pos_property_categories', 'properties',
  'property_categories', 'parts_of_speech', 'pronunciation_categories', 'languages', 'user_permissions',
  'user_roles', 'role_permissions', 'users', 'roles', 'permissions',
];

async function reset(prisma: PrismaService) {
  await prisma.$executeRawUnsafe(`TRUNCATE TABLE ${TABLES.join(', ')} RESTART IDENTITY CASCADE`);
  console.log('Hamma jadval tozalandi (id lar 1 dan boshlanadi).');
}

async function seedAuth(prisma: PrismaService) {
  // 1) ruxsatlar: faqat yo'qlarini qo'shamiz
  const existing = await prisma.permission.findMany({ select: { resource: true, action: true } });
  const have = new Set(existing.map((p) => `${p.resource}:${p.action}`));
  const missing = ALL_PERMISSIONS.filter((n) => !have.has(n)).map((n) => {
    const [resource, action] = n.split(':');
    return { resource, action };
  });
  if (missing.length) await prisma.permission.createMany({ data: missing });

  const permissions = await prisma.permission.findMany({ select: { id: true, resource: true, action: true } });
  const permissionId = new Map(permissions.map((p) => [`${p.resource}:${p.action}`, p.id]));

  // 2) rollar va ularning ruxsatlari (har safar seed bilan bir xil holatga keltiriladi)
  const roleId = new Map<string, number>();
  for (const r of ROLES) {
    const role =
      (await prisma.role.findUnique({ where: { title: r.title } })) ??
      (await prisma.role.create({ data: { title: r.title, description: r.description } }));
    roleId.set(r.title, role.id);

    await prisma.rolePermission.deleteMany({ where: { roleId: role.id } });
    await prisma.rolePermission.createMany({
      data: r.permissions.map((p) => ({ roleId: role.id, permissionId: permissionId.get(p)! })),
    });
  }

  // 3) foydalanuvchilar (paroli har safar qayta o'rnatiladi)
  const hashCache = new Map<string, string>();
  const hash = async (password: string) => {
    if (!hashCache.has(password)) hashCache.set(password, await Crypt.hash(password));
    return hashCache.get(password)!;
  };

  for (const u of [...MAIN_USERS, ...BULK_STUDENTS]) {
    const data = {
      firstName: u.firstName,
      lastName: u.lastName,
      profileImage: '',
      gender: u.gender,
      birthDate: new Date(u.birthDate),
      phoneNumber: u.phoneNumber,
      password: await hash(await u.password),
    };
    const user = await prisma.user.upsert({
      where: { username: u.username },
      update: data,
      create: { username: u.username, ...data },
    });

    await prisma.userRole.deleteMany({ where: { userId: user.id } });
    await prisma.userRole.createMany({
      data: u.roles.map((title) => ({ userId: user.id, roleId: roleId.get(title)! })),
    });
  }
}

type Refs = {
  language: Map<string, number>;
  pos: Map<string, number>;
  pronCategory: Map<string, number>;
};

async function seedReference(prisma: PrismaService): Promise<Refs> {
  const refs: Refs = { language: new Map(), pos: new Map(), pronCategory: new Map() };

  for (const l of LANGUAGES) {
    const language =
      (await prisma.language.findFirst({ where: { shortCode: l.shortCode } })) ??
      (await prisma.language.create({ data: l }));
    refs.language.set(l.shortCode, language.id);
  }

  for (const [code, list] of Object.entries(PARTS_OF_SPEECH)) {
    const languageId = refs.language.get(code)!;
    for (const [i, p] of list.entries()) {
      const row =
        (await prisma.partOfSpeech.findFirst({ where: { languageId, title: p.title } })) ??
        (await prisma.partOfSpeech.create({ data: { languageId, ...p, position: i + 1 } }));
      refs.pos.set(`${code}:${p.title}`, row.id);
    }
  }

  for (const [code, list] of Object.entries(PROPERTY_CATEGORIES)) {
    const languageId = refs.language.get(code)!;
    for (const [i, c] of list.entries()) {
      const category =
        (await prisma.propertyCategory.findFirst({ where: { languageId, title: c.title } })) ??
        (await prisma.propertyCategory.create({
          data: { languageId, title: c.title, isMutuallyExclusive: c.exclusive, position: i + 1 },
        }));

      for (const [j, value] of c.props.entries()) {
        const exists = await prisma.property.findFirst({ where: { categoryId: category.id, value } });
        if (!exists) await prisma.property.create({ data: { categoryId: category.id, value, position: j + 1 } });
      }

      await prisma.posPropertyCategory.createMany({
        data: c.pos.map((title) => ({
          partOfSpeechId: refs.pos.get(`${code}:${title}`)!,
          propertyCategoryId: category.id,
        })),
        skipDuplicates: true,
      });
    }
  }

  for (const [code, list] of Object.entries(PRONUNCIATION_CATEGORIES)) {
    const languageId = refs.language.get(code)!;
    for (const [i, c] of list.entries()) {
      const row =
        (await prisma.pronunciationCategory.findFirst({ where: { languageId, title: c.title } })) ??
        (await prisma.pronunciationCategory.create({ data: { languageId, ...c, position: i + 1 } }));
      refs.pronCategory.set(`${code}:${c.title}`, row.id);
    }
  }

  return refs;
}

async function seedDictionaries(prisma: PrismaService, refs: Refs) {
  for (const d of DICTIONARIES) {
    const sourceLanguageId = refs.language.get(d.src)!;
    const targetLanguageId = refs.language.get(d.dst)!;

    const dictionary =
      (await prisma.dictionary.findFirst({ where: { title: d.title, sourceLanguageId, targetLanguageId } })) ??
      (await prisma.dictionary.create({
        data: { title: d.title, description: d.description, sourceLanguageId, targetLanguageId, isActive: d.active },
      }));

    for (const word of WORDS[d.key]) {
      const partOfSpeechId = refs.pos.get(`${d.src}:${word.pos}`)!;
      const normalizedValue = normalize(word.w);

      const exists = await prisma.word.findFirst({
        where: { dictionaryId: dictionary.id, partOfSpeechId, normalizedValue },
        select: { id: true },
      });
      if (exists) continue;   // so'z (ma'no, misol, talaffuz bilan) allaqachon bor

      const pronunciations = [
        { categoryId: refs.pronCategory.get(`${d.src}:IPA`)!, value: word.ipa, audio: null },
        ...(word.uk ? [{ categoryId: refs.pronCategory.get(`${d.src}:British`)!, value: word.uk, audio: null }] : []),
        ...(word.us ? [{ categoryId: refs.pronCategory.get(`${d.src}:American`)!, value: word.us, audio: null }] : []),
      ];

      await prisma.word.create({
        data: {
          dictionaryId: dictionary.id,
          partOfSpeechId,
          value: word.w,
          normalizedValue,
          pronunciations: { create: pronunciations },
          meanings: {
            create: word.m.map((mn, i) => ({
              shortValue: mn.s,
              value: mn.v,
              normalizedValue: normalize(mn.v),
              notes: mn.n ?? null,
              cefrLevel: mn.c,
              position: i + 1,
              examples: { create: mn.e.map(([value, usage]) => ({ value, usage })) },
            })),
          },
        },
      });
    }

    // wordCount ni haqiqiy son bilan tenglashtiramiz
    const wordCount = await prisma.word.count({ where: { dictionaryId: dictionary.id } });
    await prisma.dictionary.update({ where: { id: dictionary.id }, data: { wordCount } });
  }
}

async function summary(prisma: PrismaService) {
  const rows = {
    permissions: await prisma.permission.count(),
    roles: await prisma.role.count(),
    users: await prisma.user.count(),
    languages: await prisma.language.count(),
    parts_of_speech: await prisma.partOfSpeech.count(),
    property_categories: await prisma.propertyCategory.count(),
    properties: await prisma.property.count(),
    pronunciation_categories: await prisma.pronunciationCategory.count(),
    dictionaries: await prisma.dictionary.count(),
    words: await prisma.word.count(),
    meanings: await prisma.meaning.count(),
    examples: await prisma.example.count(),
    pronunciations: await prisma.pronunciation.count(),
  };
  console.log('\nBazadagi yozuvlar soni:');
  console.table(rows);

  console.log('\nKirish uchun hisoblar (login / parol / rol):');
  console.table(
    [...MAIN_USERS, { username: 'student01 ... student30', password: BULK_PASSWORD, roles: ['student'] }].map((u) => ({
      login: u.username,
      rol: u.roles.join(', '),
    })),
  );
}

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: ['error', 'warn'] });
  const prisma = app.get(PrismaService);

  try {
    if (process.env.NODE_ENV === 'production' && process.env.SEED_FORCE !== 'true') {
      throw new Error("Production'da seed ishlamaydi (majburlash uchun SEED_FORCE=true).");
    }
    if (process.env.SEED_RESET === 'true') await reset(prisma);

    await seedAuth(prisma);
    const refs = await seedReference(prisma);
    await seedDictionaries(prisma, refs);
    await summary(prisma);
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    await app.close();
  }
}

seed();