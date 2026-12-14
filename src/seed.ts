import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { PrismaService } from './config/prisma/prisma.service';
import { Crypt } from './infrastructure/Crypt';
import { normalize } from './common/util/normalize.util';

type Gender = 'male' | 'female';
type Cefr = 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2';

type UserSeed = {
  username: string;
  firstName: string;
  lastName: string;
  gender: Gender;
  birthDate: string;
  phoneNumber: string;
  password: string;
  role: 'editor' | 'student';
};

type WordSeed = {
  value: string;
  pos: string;
  ipa: string;
  meanings: {
    shortValue: string;
    value: string;
    cefrLevel: Cefr;
    examples: {
      value: string;
      usage: string;
    }[];
  }[];
};

// ======================================================
// 1. PERMISSIONS
// ======================================================

const RESOURCES = [
  'user',
  'role',
  'permission',
  'language',
  'part-of-speech',
  'property-category',
  'property',
  'dictionary',
  'word',
  'meaning',
  'example',
  'pronunciation-category',
  'pronunciation',
];

const ACTIONS = ['create', 'get-all', 'get-one', 'update', 'delete'];

const ALL_PERMISSIONS = [
  ...RESOURCES.flatMap((resource) =>
    ACTIONS.map((action) => `${resource}:${action}`),
  ),
  'role:assign-permissions',
  'user:assign-roles',
];

const CONTENT_RESOURCES = [
  'language',
  'part-of-speech',
  'property-category',
  'property',
  'dictionary',
  'word',
  'meaning',
  'example',
  'pronunciation-category',
  'pronunciation',
];

const EDITOR_PERMISSIONS = CONTENT_RESOURCES.flatMap((resource) => {
  const actions =
    resource === 'dictionary'
      ? ['create', 'get-all', 'get-one']
      : ['create', 'get-all', 'get-one', 'update'];

  return actions.map((action) => `${resource}:${action}`);
});

const STUDENT_PERMISSIONS = [
  'language',
  'part-of-speech',
  'dictionary',
  'word',
  'meaning',
  'example',
  'pronunciation',
].flatMap((resource) =>
  ['get-all', 'get-one'].map((action) => `${resource}:${action}`),
);

const ROLES = [
  {
    title: 'admin',
    description: 'All permissions',
    permissions: ALL_PERMISSIONS,
  },
  {
    title: 'editor',
    description: 'Content editor',
    permissions: EDITOR_PERMISSIONS,
  },
  {
    title: 'student',
    description: 'Read only access',
    permissions: STUDENT_PERMISSIONS,
  },
];

// ======================================================
// 2. TEST USERS
// Superadmin bu ro'yxatda mavjud emas.
// ======================================================

const USERS: UserSeed[] = [
  {
    username: 'malika',
    firstName: 'Malika',
    lastName: 'Yusupova',
    gender: 'female',
    birthDate: '1998-07-21',
    phoneNumber: '+998911234567',
    password: 'editor12345',
    role: 'editor',
  },
  {
    username: 'sardor',
    firstName: 'Sardor',
    lastName: 'Aliyev',
    gender: 'male',
    birthDate: '2000-11-18',
    phoneNumber: '+998935556677',
    password: 'editor12345',
    role: 'editor',
  },
  {
    username: 'jasur',
    firstName: 'Jasur',
    lastName: 'Toshmatov',
    gender: 'male',
    birthDate: '2002-01-30',
    phoneNumber: '+998933456789',
    password: 'student12345',
    role: 'student',
  },
  {
    username: 'dilnoza',
    firstName: 'Dilnoza',
    lastName: 'Rahimova',
    gender: 'female',
    birthDate: '2003-09-05',
    phoneNumber: '+998944567890',
    password: 'student12345',
    role: 'student',
  },
];

// ======================================================
// 3. REFERENCE DATA
// ======================================================

const LANGUAGES = [
  {
    title: 'English',
    nativeTitle: 'English',
    shortCode: 'en',
    isRtl: false,
  },
  {
    title: 'Uzbek',
    nativeTitle: "O'zbek",
    shortCode: 'uz',
    isRtl: false,
  },
  {
    title: 'Arabic',
    nativeTitle: 'العربية',
    shortCode: 'ar',
    isRtl: true,
  },
];

const PARTS_OF_SPEECH: Record<
  string,
  { title: string; shortTitle: string; description: string }[]
> = {
  en: [
    {
      title: 'Noun',
      shortTitle: 'n.',
      description: 'A person, place, thing or idea.',
    },
    {
      title: 'Verb',
      shortTitle: 'v.',
      description: 'An action or state.',
    },
    {
      title: 'Adjective',
      shortTitle: 'adj.',
      description: 'Describes a noun.',
    },
    {
      title: 'Adverb',
      shortTitle: 'adv.',
      description: 'Describes a verb or adjective.',
    },
  ],
  uz: [
    {
      title: 'Ot',
      shortTitle: 'ot',
      description: 'Narsa, shaxs yoki tushuncha.',
    },
    {
      title: "Fe'l",
      shortTitle: "fe'l",
      description: 'Harakat yoki holat.',
    },
    {
      title: 'Sifat',
      shortTitle: 'sif.',
      description: 'Narsaning belgisi.',
    },
  ],
};

const PROPERTY_CATEGORIES = [
  {
    language: 'en',
    title: 'Number',
    exclusive: true,
    pos: ['Noun'],
    properties: ['singular', 'plural'],
  },
  {
    language: 'en',
    title: 'Tense',
    exclusive: true,
    pos: ['Verb'],
    properties: ['present', 'past', 'future'],
  },
  {
    language: 'uz',
    title: 'Son',
    exclusive: true,
    pos: ['Ot'],
    properties: ['birlik', "ko'plik"],
  },
];

const PRONUNCIATION_CATEGORIES = [
  {
    language: 'en',
    title: 'IPA',
    description: 'International Phonetic Alphabet',
  },
  {
    language: 'en',
    title: 'British',
    description: 'British pronunciation',
  },
  {
    language: 'en',
    title: 'American',
    description: 'American pronunciation',
  },
  {
    language: 'uz',
    title: 'IPA',
    description: 'International Phonetic Alphabet',
  },
];

// ======================================================
// 4. DICTIONARIES AND WORDS
// ======================================================

const DICTIONARIES = [
  {
    key: 'en-uz',
    title: 'English–Uzbek',
    description: "Umumiy ingliz-o'zbek lug'ati",
    source: 'en',
    target: 'uz',
    isActive: true,
  },
  {
    key: 'uz-en',
    title: 'Uzbek–English',
    description: "O'zbek-ingliz lug'ati",
    source: 'uz',
    target: 'en',
    isActive: true,
  },
  {
    key: 'tech',
    title: 'Technical Dictionary',
    description: 'Texnik atamalar lug‘ati',
    source: 'en',
    target: 'uz',
    isActive: false,
  },
];

const WORDS: Record<string, WordSeed[]> = {
  'en-uz': [
    {
      value: 'book',
      pos: 'Noun',
      ipa: '/bʊk/',
      meanings: [
        {
          shortValue: 'kitob',
          value: 'Bosma nashr, kitob.',
          cefrLevel: 'a1',
          examples: [
            {
              value: 'I read a book every week.',
              usage: 'neutral',
            },
          ],
        },
        {
          shortValue: 'daftar',
          value: 'Yozuvlar uchun daftar.',
          cefrLevel: 'b1',
          examples: [
            {
              value: 'Open your book to page ten.',
              usage: 'neutral',
            },
          ],
        },
      ],
    },
    {
      value: 'water',
      pos: 'Noun',
      ipa: '/ˈwɔː.tər/',
      meanings: [
        {
          shortValue: 'suv',
          value: 'Rangsiz, hidsiz ichimlik suyuqligi.',
          cefrLevel: 'a1',
          examples: [
            {
              value: 'Please drink more water.',
              usage: 'neutral',
            },
          ],
        },
      ],
    },
    {
      value: 'run',
      pos: 'Verb',
      ipa: '/rʌn/',
      meanings: [
        {
          shortValue: 'yugurmoq',
          value: 'Tez qadam tashlab harakatlanmoq.',
          cefrLevel: 'a1',
          examples: [
            {
              value: 'I run every morning.',
              usage: 'neutral',
            },
          ],
        },
      ],
    },
  ],

  'uz-en': [
    {
      value: 'kitob',
      pos: 'Ot',
      ipa: '/kiˈtob/',
      meanings: [
        {
          shortValue: 'book',
          value: "O'qish uchun bosma nashr.",
          cefrLevel: 'a1',
          examples: [
            {
              value: 'Men har kuni kitob o‘qiyman.',
              usage: 'neutral',
            },
          ],
        },
      ],
    },
    {
      value: 'suv',
      pos: 'Ot',
      ipa: '/suv/',
      meanings: [
        {
          shortValue: 'water',
          value: 'Ichimlik suyuqligi.',
          cefrLevel: 'a1',
          examples: [
            {
              value: 'Iltimos, menga suv bering.',
              usage: 'neutral',
            },
          ],
        },
      ],
    },
  ],

  tech: [
    {
      value: 'database',
      pos: 'Noun',
      ipa: '/ˈdeɪ.tə.beɪs/',
      meanings: [
        {
          shortValue: "ma'lumotlar bazasi",
          value: "Tartibli saqlanadigan ma'lumotlar to'plami.",
          cefrLevel: 'b2',
          examples: [
            {
              value: 'The database stores all user records.',
              usage: 'neutral',
            },
          ],
        },
      ],
    },
    {
      value: 'server',
      pos: 'Noun',
      ipa: '/ˈsɜː.vər/',
      meanings: [
        {
          shortValue: 'server',
          value: 'Boshqa kompyuterlarga xizmat ko‘rsatadigan kompyuter.',
          cefrLevel: 'b1',
          examples: [
            {
              value: 'The server is running.',
              usage: 'neutral',
            },
          ],
        },
      ],
    },
  ],
};

// ======================================================
// 5. RESET
// Auth jadvallari bu yerda tozalanmaydi.
// Superadmin saqlanib qoladi.
// ======================================================

const CONTENT_TABLES = [
  'examples',
  'meanings',
  'pronunciations',
  'words',
  'dictionaries',
  'pos_property_categories',
  'properties',
  'property_categories',
  'parts_of_speech',
  'pronunciation_categories',
  'languages',
];

async function reset(prisma: PrismaService) {
  await prisma.$executeRawUnsafe(
    `TRUNCATE TABLE ${CONTENT_TABLES.join(', ')} RESTART IDENTITY CASCADE`,
  );

  console.log('Content jadvallari tozalandi.');
}

// ======================================================
// 6. AUTH SEED
// Superadmin yaratilmaydi.
// ======================================================

async function seedAuth(prisma: PrismaService) {
  await prisma.permission.createMany({
    data: ALL_PERMISSIONS.map((permission) => {
      const [resource, action] = permission.split(':');

      return {
        resource: resource!,
        action: action!,
      };
    }),
    skipDuplicates: true,
  });

  const permissions = await prisma.permission.findMany({
    select: {
      id: true,
      resource: true,
      action: true,
    },
  });

  const permissionMap = new Map(
    permissions.map((permission) => [
      `${permission.resource}:${permission.action}`,
      permission.id,
    ]),
  );

  const roleMap = new Map<string, number>();

  for (const roleData of ROLES) {
    const role = await prisma.role.upsert({
      where: {
        title: roleData.title,
      },
      update: {
        description: roleData.description,
      },
      create: {
        title: roleData.title,
        description: roleData.description,
      },
    });

    roleMap.set(roleData.title, role.id);

    await prisma.rolePermission.deleteMany({
      where: {
        roleId: role.id,
      },
    });

    await prisma.rolePermission.createMany({
      data: roleData.permissions.map((permission) => {
        const permissionId = permissionMap.get(permission);

        if (!permissionId) {
          throw new Error(`Permission topilmadi: ${permission}`);
        }

        return {
          roleId: role.id,
          permissionId,
        };
      }),
      skipDuplicates: true,
    });
  }

  // Test userlar.
  for (const userData of USERS) {
    const roleId = roleMap.get(userData.role);

    if (!roleId) {
      throw new Error(`Role topilmadi: ${userData.role}`);
    }

    // Har bir user paroli Crypt.hash() orqali hash qilinadi.
    const hashedPassword = await Crypt.hash(userData.password);

    const user = await prisma.user.upsert({
      where: {
        username: userData.username,
      },
      update: {
        firstName: userData.firstName,
        lastName: userData.lastName,
        profileImage: '',
        gender: userData.gender,
        birthDate: new Date(userData.birthDate),
        phoneNumber: userData.phoneNumber,
        password: hashedPassword,
      },
      create: {
        username: userData.username,
        firstName: userData.firstName,
        lastName: userData.lastName,
        profileImage: '',
        gender: userData.gender,
        birthDate: new Date(userData.birthDate),
        phoneNumber: userData.phoneNumber,
        password: hashedPassword,
      },
    });

    await prisma.userRole.deleteMany({
      where: {
        userId: user.id,
      },
    });

    await prisma.userRole.create({
      data: {
        userId: user.id,
        roleId,
      },
    });
  }
}

// ======================================================
// 7. REFERENCE SEED
// ======================================================

type References = {
  languages: Map<string, number>;
  partsOfSpeech: Map<string, number>;
  pronunciationCategories: Map<string, number>;
};

async function seedReferences(prisma: PrismaService): Promise<References> {
  const refs: References = {
    languages: new Map(),
    partsOfSpeech: new Map(),
    pronunciationCategories: new Map(),
  };

  // Languages
  for (const languageData of LANGUAGES) {
    const language =
      (await prisma.language.findFirst({
        where: {
          shortCode: languageData.shortCode,
        },
      })) ??
      (await prisma.language.create({
        data: languageData,
      }));

    refs.languages.set(languageData.shortCode, language.id);
  }

  // Parts of speech
  for (const [languageCode, list] of Object.entries(PARTS_OF_SPEECH)) {
    const languageId = refs.languages.get(languageCode);

    if (!languageId) {
      throw new Error(`Language topilmadi: ${languageCode}`);
    }

    for (const [index, posData] of list.entries()) {
      const pos =
        (await prisma.partOfSpeech.findFirst({
          where: {
            languageId,
            title: posData.title,
          },
        })) ??
        (await prisma.partOfSpeech.create({
          data: {
            ...posData,
            languageId,
            position: index + 1,
          },
        }));

      refs.partsOfSpeech.set(`${languageCode}:${posData.title}`, pos.id);
    }
  }

  // Property categories, properties and POS relations
  for (const categoryData of PROPERTY_CATEGORIES) {
    const languageId = refs.languages.get(categoryData.language);

    if (!languageId) {
      throw new Error(`Language topilmadi: ${categoryData.language}`);
    }

    const category =
      (await prisma.propertyCategory.findFirst({
        where: {
          languageId,
          title: categoryData.title,
        },
      })) ??
      (await prisma.propertyCategory.create({
        data: {
          languageId,
          title: categoryData.title,
          isMutuallyExclusive: categoryData.exclusive,
          position: 1,
        },
      }));

    for (const [index, value] of categoryData.properties.entries()) {
      const exists = await prisma.property.findFirst({
        where: {
          categoryId: category.id,
          value,
        },
      });

      if (!exists) {
        await prisma.property.create({
          data: {
            categoryId: category.id,
            value,
            position: index + 1,
          },
        });
      }
    }

    for (const posTitle of categoryData.pos) {
      const partOfSpeechId = refs.partsOfSpeech.get(
        `${categoryData.language}:${posTitle}`,
      );

      if (!partOfSpeechId) {
        throw new Error(`PartOfSpeech topilmadi: ${posTitle}`);
      }

      await prisma.posPropertyCategory.createMany({
        data: [
          {
            partOfSpeechId,
            propertyCategoryId: category.id,
          },
        ],
        skipDuplicates: true,
      });
    }
  }

  // Pronunciation categories
  for (const categoryData of PRONUNCIATION_CATEGORIES) {
    const languageId = refs.languages.get(categoryData.language);

    if (!languageId) {
      throw new Error(`Language topilmadi: ${categoryData.language}`);
    }

    const category =
      (await prisma.pronunciationCategory.findFirst({
        where: {
          languageId,
          title: categoryData.title,
        },
      })) ??
      (await prisma.pronunciationCategory.create({
        data: {
          languageId,
          title: categoryData.title,
          description: categoryData.description,
          position: 1,
        },
      }));

    refs.pronunciationCategories.set(
      `${categoryData.language}:${categoryData.title}`,
      category.id,
    );
  }

  return refs;
}

// ======================================================
// 8. DICTIONARY, WORD, MEANING, EXAMPLE, PRONUNCIATION
// ======================================================

async function seedDictionaries(prisma: PrismaService, refs: References) {
  for (const dictionaryData of DICTIONARIES) {
    const sourceLanguageId = refs.languages.get(dictionaryData.source);
    const targetLanguageId = refs.languages.get(dictionaryData.target);

    if (!sourceLanguageId || !targetLanguageId) {
      throw new Error(`Dictionary language topilmadi: ${dictionaryData.key}`);
    }

    const dictionary =
      (await prisma.dictionary.findFirst({
        where: {
          title: dictionaryData.title,
          sourceLanguageId,
          targetLanguageId,
        },
      })) ??
      (await prisma.dictionary.create({
        data: {
          title: dictionaryData.title,
          description: dictionaryData.description,
          sourceLanguageId,
          targetLanguageId,
          isActive: dictionaryData.isActive,
        },
      }));

    const words = WORDS[dictionaryData.key];

    if (!words) continue;

    for (const wordData of words) {
      const partOfSpeechId = refs.partsOfSpeech.get(
        `${dictionaryData.source}:${wordData.pos}`,
      );

      if (!partOfSpeechId) {
        throw new Error(`PartOfSpeech topilmadi: ${wordData.pos}`);
      }

      const normalizedValue = normalize(wordData.value);

      const exists = await prisma.word.findFirst({
        where: {
          dictionaryId: dictionary.id,
          partOfSpeechId,
          normalizedValue,
        },
      });

      if (exists) continue;

      const ipaCategoryId = refs.pronunciationCategories.get(
        `${dictionaryData.source}:IPA`,
      );

      if (!ipaCategoryId) {
        throw new Error('IPA pronunciation category topilmadi.');
      }

      await prisma.word.create({
        data: {
          dictionaryId: dictionary.id,
          partOfSpeechId,
          value: wordData.value,
          normalizedValue,

          pronunciations: {
            create: [
              {
                categoryId: ipaCategoryId,
                value: wordData.ipa,
                audio: null,
              },
            ],
          },

          meanings: {
            create: wordData.meanings.map((meaning, index) => ({
              shortValue: meaning.shortValue,
              value: meaning.value,
              normalizedValue: normalize(meaning.value),
              cefrLevel: meaning.cefrLevel,
              notes: null,
              position: index + 1,

              examples: {
                create: meaning.examples.map((example) => ({
                  value: example.value,
                  usage: example.usage,
                })),
              },
            })),
          },
        },
      });
    }

    const wordCount = await prisma.word.count({
      where: {
        dictionaryId: dictionary.id,
      },
    });

    await prisma.dictionary.update({
      where: {
        id: dictionary.id,
      },
      data: {
        wordCount,
      },
    });
  }
}

// ======================================================
// 9. SUMMARY
// ======================================================

async function summary(prisma: PrismaService) {
  const counts = {
    permissions: await prisma.permission.count(),
    roles: await prisma.role.count(),
    users: await prisma.user.count(),
    userRoles: await prisma.userRole.count(),
    rolePermissions: await prisma.rolePermission.count(),
    languages: await prisma.language.count(),
    partsOfSpeech: await prisma.partOfSpeech.count(),
    propertyCategories: await prisma.propertyCategory.count(),
    properties: await prisma.property.count(),
    posPropertyCategories: await prisma.posPropertyCategory.count(),
    pronunciationCategories: await prisma.pronunciationCategory.count(),
    dictionaries: await prisma.dictionary.count(),
    words: await prisma.word.count(),
    meanings: await prisma.meaning.count(),
    examples: await prisma.example.count(),
    pronunciations: await prisma.pronunciation.count(),
  };

  console.log('\nDATABASE SEED SUMMARY');
  console.table(counts);

  console.log('\nTEST USERS');
  console.table(
    USERS.map((user) => ({
      username: user.username,
      role: user.role,
    })),
  );
}

// ======================================================
// 10. SEED RUNNER
// ======================================================

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn'],
  });

  const prisma = app.get(PrismaService);

  try {
    if (
      process.env.NODE_ENV === 'production' &&
      process.env.SEED_FORCE !== 'true'
    ) {
      throw new Error(
        'Production muhitida seed ishlamaydi. SEED_FORCE=true talab qilinadi.',
      );
    }

    if (process.env.SEED_RESET === 'true') {
      await reset(prisma);
    }

    await seedAuth(prisma);

    const refs = await seedReferences(prisma);

    await seedDictionaries(prisma, refs);

    await summary(prisma);
  } catch (error) {
    console.error('SEED ERROR:', error);
    process.exitCode = 1;
  } finally {
    await app.close();
  }
}

seed();
