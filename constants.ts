import { Hero, HeroId, Scene } from './types';

// ==========================================
// HERO DATA
// ==========================================

export const HEROES: Record<HeroId, Hero> = {
  [HeroId.VITALIK]: {
    id: HeroId.VITALIK,
    name: 'Виталик',
    description: 'Арт-директор жизни. Снимает каждый твой позор на камеру. Любит нефильтрованное.',
    avatar: 'assets/heroes/vitalik.jpg',
    traits: ['camera', 'long_night'],
  },
  [HeroId.SHAPA]: {
    id: HeroId.SHAPA,
    name: 'Шапа',
    description: 'Уличный самурай с баллончиком. Работает во ВкусВилле, знает коды от домофонов.',
    avatar: 'assets/heroes/shapa.jpg',
    traits: ['discount', 'moped'],
  },
  [HeroId.KOSTYA]: {
    id: HeroId.KOSTYA,
    name: 'Костя',
    description: 'Безбашенный машинист, знает про всех абсолютно всё, режем жмём, давим.',
    avatar: 'assets/heroes/kostya.jpg',
    traits: ['connections', 'wife_risk'],
  },
  [HeroId.NIKITA]: {
    id: HeroId.NIKITA,
    name: 'Никита',
    description: 'Цифровой призрак. Пьет вино по Zoom из Молдовы. Любит шутить над твоими проблемами.',
    avatar: 'assets/heroes/nikita.jpg',
    traits: ['remote', 'wine_expert'],
  },
  [HeroId.BORIS]: {
    id: HeroId.BORIS,
    name: 'Борис',
    description: 'Машина разрушения. В его крови больше коньяка, чем крови. +10 к дракам.',
    avatar: 'assets/heroes/boris.jpg',
    traits: ['fighter', 'hard_liquor'],
  },
  [HeroId.DIMA]: {
    id: HeroId.DIMA,
    name: 'Дима',
    description: 'Алхимик-пивовар. Варит пиво, от которого слепнут или прозревают. Рано уходит домой.',
    avatar: 'assets/heroes/dima.jpg',
    traits: ['free_beer', 'early_leaver'],
  },
  [HeroId.TSOKER]: {
    id: HeroId.TSOKER,
    name: 'Цокер',
    description: 'Спонсор вечеринки. Платит за всё, пока коллекторы не найдут его. Вечно в долгах.',
    avatar: 'assets/heroes/tsoker.jpg',
    traits: ['rich', 'debt'],
  },
  [HeroId.ILIK]: {
    id: HeroId.ILIK,
    name: 'Илик',
    description: 'Добрый самаритянин. Но если наберет Олегу, начнется ад. Любит Нексус и Липки.',
    avatar: 'assets/heroes/ilik.jpg',
    traits: ['generous', 'call_oleg'],
  },
  [HeroId.TRO]: {
    id: HeroId.TRO,
    name: 'Тро',
    description: 'Генератор мемов. Смешно шутит, пока не уснет в сугробе. Фанат футбола.',
    avatar: 'assets/heroes/tro.jpg',
    traits: ['funny', 'football'],
  },
  [HeroId.SMETANA]: {
    id: HeroId.SMETANA,
    name: 'Сметана',
    description: 'Велосипедный демон. Не знает слова "стоп". Гуляет до самого утра.',
    avatar: 'assets/heroes/smetana.jpg',
    traits: ['bike', 'late_night'],
  },
  [HeroId.LYOHA]: {
    id: HeroId.LYOHA,
    name: 'Лёха',
    description: 'Связной с космосом. Знает, где портал на Нибиру. Сам не пьёт, но спаивает других.',
    avatar: 'assets/heroes/lyoha.jpg',
    traits: ['aliens', 'home_party'],
  },
  [HeroId.OLEG]: {
    id: HeroId.OLEG,
    name: 'Олег',
    description: 'Металлист. Считает, что группа "Ария" — это лекарство от всех болезней.',
    avatar: 'assets/heroes/oleg.jpg',
    traits: ['aria', 'call_ilik'],
  },
  [HeroId.TOLYAN]: {
    id: HeroId.TOLYAN,
    name: 'Толян',
    description: 'Шаман дыма. Знает короткую дорогу через 4-е измерение. Любит велики.',
    avatar: 'assets/heroes/tolyan.jpg',
    traits: ['smoker', 'bike'],
  },
  [HeroId.MISHA]: {
    id: HeroId.MISHA,
    name: 'Миша',
    description: 'Весельчак под прицелом. Жена следит за ним через спутник. Может откупить от ментов.',
    avatar: 'assets/heroes/misha.jpg',
    traits: ['rich', 'wife_risk_high'],
  },
};

// Helper function to check if main locations are visited to enable endgame
const countLocationsVisited = (history: string[]) => {
  const significantLocations = ['enthusiast', 'white_wall', 'shop', 'chinar', 'depot_start', 'roof_start', 'lipki'];
  const visited = significantLocations.filter(loc => history.includes(loc));
  return visited.length;
};

// ==========================================
// SCENES & STORY
// ==========================================

export const SCENES: Record<string, Scene> = {
  // --- START & SETUP ---
  'start': {
    id: 'start',
    type: 'story',
    locationName: 'Дом',
    image: 'assets/locations/home.jpg',
    text: 'Ты просыпаешься. Голова гудит, но вечер обещает быть легендарным. Район Вешняки уже погрузился в сумерки. В кармане косарь, в телефоне 10% зарядки. Звонок.',
    choices: [
      {
        text: 'Ответить (Начнется замес)',
        nextSceneId: 'call_roulette'
      },
      {
        text: 'Сбросить и допить вчерашнее пиво (+3 опьянения)',
        nextSceneId: 'call_roulette', // Still calls back
        action: (s) => ({ inventory: { ...s.inventory, drunkLevel: s.inventory.drunkLevel + 3 } })
      },
      {
        text: 'Залипнуть в стену (Скучная смерть)',
        nextSceneId: 'go_sleep_boring'
      }
    ]
  },
  'balcony_event': {
    id: 'balcony_event',
    type: 'story',
    locationName: 'Балкон 9 этаж',
    image: 'assets/locations/balcony.jpg',
    text: 'Сверху район выглядит как микросхема. Внизу у подъезда кто-то орет матом. Романтика. Телефон не унимается.',
    choices: [
      { text: 'Взять трубку', nextSceneId: 'call_roulette' },
      { text: 'Крикнуть "Лохи!" вниз', nextSceneId: 'go_fight_club' },
      { text: 'Выпить содержимое пепельницы (Ты болен?)', nextSceneId: 'go_bad_shawarma', action: (s) => ({ inventory: { ...s.inventory, drunkLevel: 20 } }) }
    ]
  },
  'call_roulette': {
    id: 'call_roulette',
    type: 'story',
    locationName: 'Звонок',
    image: 'assets/locations/phone.jpg',
    text: '...определяется входящий вызов.',
    choices: [] // Handled programmatically
  },
  
  // --- HUB: STREET START ---
  'street_start': {
    id: 'street_start',
    type: 'story',
    locationName: 'Улица Юности',
    image: 'assets/locations/street_start.jpg',
    text: 'Вы стоите посреди улицы. Ветер гоняет пакеты из Пятерочки. Куда направимся? Нужно обойти район, чтобы найти приключения.',
    choices: [
      // Locations disappear if visited to prevent loops
      { text: 'К "Энтузиасту"', nextSceneId: 'enthusiast', condition: (s) => !s.history.includes('enthusiast') },
      { text: 'На "Белую стену"', nextSceneId: 'white_wall', condition: (s) => !s.history.includes('white_wall') },
      { text: 'В Магазин "24 часа"', nextSceneId: 'shop', condition: (s) => !s.history.includes('shop') },
      { text: 'В Депо (Опасно)', nextSceneId: 'depot_start', condition: (s) => !s.history.includes('depot_start') },
      { text: 'На Нексус (Перепутье)', nextSceneId: 'nexus' },
      
      // Endgame trigger
      { text: 'На "вписку" к Лёхе (ФИНАЛ)', nextSceneId: 'lyoha_party_final', condition: (s) => countLocationsVisited(s.history) >= 3 },
      
      // Hero Specifics
      { text: 'Лёха: "Я чувствую вибрации..."', nextSceneId: 'lyoha_telepath_contact', condition: (s) => s.hero?.id === HeroId.LYOHA && !s.history.includes('lyoha_telepath_contact') }
    ]
  },

  // --- NEXUS HUB ---
  'nexus': {
    id: 'nexus',
    type: 'story',
    locationName: 'Нексус',
    image: 'assets/locations/nexus.jpg',
    text: 'Мрачное перепутье дорог. Отсюда можно попасть куда угодно.',
    choices: [
      { text: 'В Липки (Парк)', nextSceneId: 'lipki', condition: (s) => !s.history.includes('lipki') },
      { text: 'К Кафе "Чинар"', nextSceneId: 'chinar', condition: (s) => !s.history.includes('chinar') },
      { text: 'Залезть на крышу высотки', nextSceneId: 'roof_start', condition: (s) => !s.history.includes('roof_start') },
      { text: 'Вернуться на улицу Юности', nextSceneId: 'street_start' },
      { text: 'Проверить кусты', nextSceneId: 'bushes_discovery', condition: (s) => !s.history.includes('bushes_discovery') }
    ]
  },

  // --- NEW LOCATION: ROOF ---
  'roof_start': {
    id: 'roof_start',
    type: 'story',
    locationName: 'Крыша',
    image: 'assets/locations/roof.jpg',
    text: 'Вы взломали замок и вылезли на крышу. Весь район как на ладони. Тут холодно, но красиво.',
    choices: [
      { text: 'Пить, глядя на закат (+Душевность)', nextSceneId: 'nexus', action: (s) => ({ inventory: { ...s.inventory, drunkLevel: s.inventory.drunkLevel + 4 } }) },
      { text: 'Кидать капитошки вниз', nextSceneId: 'go_police_vandalism' },
      { text: 'Сделать селфи на краю', nextSceneId: 'roof_selfie_risk' }
    ]
  },
  'roof_selfie_risk': {
    id: 'roof_selfie_risk',
    type: 'story',
    locationName: 'Край',
    image: 'assets/locations/roof_edge.jpg',
    text: 'Ветер усилился. Телефон выскальзывает из рук.',
    choices: [
      { text: 'Ловить телефон (Риск)', nextSceneId: 'go_fall_fence' }, // Reusing fall ending
      { text: 'Черт с ним, с телефоном', nextSceneId: 'nexus', action: (s) => ({ inventory: { ...s.inventory, hasCamera: false } }) }
    ]
  },

  // --- NEW LOCATION: DEPOT ---
  'depot_start': {
    id: 'depot_start',
    type: 'story',
    locationName: 'Ж/Д Депо',
    image: 'assets/locations/depot.jpg',
    text: 'Зона отчуждения. Ржавые вагоны, запах мазута и лай сторожевых псов вдалеке.',
    choices: [
      { text: 'Пролезть в вагон', nextSceneId: 'depot_wagon' },
      { text: 'Костя: "Я знаю расписание!" (Загадка)', nextSceneId: 'quiz_kostya', condition: (s) => s.hero?.id === HeroId.KOSTYA },
      { text: 'Уйти от греха', nextSceneId: 'street_start' }
    ]
  },
  'depot_wagon': {
    id: 'depot_wagon',
    type: 'story',
    locationName: 'Вагон',
    image: 'assets/locations/train_inside.jpg',
    text: 'Внутри вагона сидят местные сталкеры. Они пьют что-то синее.',
    choices: [
      { text: 'Выпить с ними', nextSceneId: 'go_bad_shawarma', action: (s) => ({ inventory: { ...s.inventory, drunkLevel: 25 } }) }, // Poison
      { text: 'Спросить дорогу', nextSceneId: 'depot_fight' }
    ]
  },
  'depot_fight': {
    id: 'depot_fight',
    type: 'story',
    locationName: 'Драка в депо',
    image: 'assets/locations/fight_dark.jpg',
    text: 'Сталкерам не понравился твой тон. Достали арматуру.',
    choices: [
      { text: 'Борис: Уничтожить их', nextSceneId: 'win_boris_money', condition: (s) => s.hero?.id === HeroId.BORIS },
      { text: 'Бежать!', nextSceneId: 'street_start' },
      { text: 'Принять бой', nextSceneId: 'go_fight_club' }
    ]
  },

  // --- ENTRANCE PUZZLE ---
  'entrance_start': {
    id: 'entrance_start',
    type: 'story',
    locationName: 'Подъезд Пентагона',
    image: 'assets/locations/entrance.jpg',
    text: 'Дверь закрыта. Домофон мигает красным глазом. На стене написано: "Код — это количество пальцев у Фредди Крюгера + число грехов + 1".',
    choices: [
      { text: 'Ввести "666"', nextSceneId: 'entrance_fail' },
      { text: 'Ввести "1234"', nextSceneId: 'entrance_fail' },
      { text: 'Ввести "13"', nextSceneId: 'entrance_fail' },
      { text: 'Ввести "12"', nextSceneId: 'entrance_success' }, 
      { text: 'Шапа: "Ща открою универсальным ключом"', nextSceneId: 'entrance_success', condition: (s) => s.hero?.id === HeroId.SHAPA }
    ]
  },
  'entrance_fail': {
    id: 'entrance_fail',
    type: 'story',
    locationName: 'Ошибка',
    image: 'assets/locations/entrance_fail.jpg',
    text: 'Домофон противно запищал. Из динамика раздался голос бабки: "Я щас милицию вызову, наркоманы!"',
    choices: [
      { text: 'Бежать к магазину', nextSceneId: 'shop' },
      { text: 'Орать на бабку', nextSceneId: 'go_police_basic' }
    ]
  },
  'entrance_success': {
    id: 'entrance_success',
    type: 'story',
    locationName: 'Теплый подъезд',
    image: 'assets/locations/entrance_inside.jpg',
    text: 'Дверь пискнула и открылась. Внутри тепло. На подоконнике стоит недопитая бутылка.',
    choices: [
      { text: 'Допить (Халява!)', nextSceneId: 'drunk_check_hard', action: (s) => ({ inventory: { ...s.inventory, drunkLevel: s.inventory.drunkLevel + 4 } }) },
      { text: 'Выйти обратно', nextSceneId: 'nexus' }
    ]
  },

  // --- SHOP BRANCH ---
  'shop': {
    id: 'shop',
    type: 'story',
    locationName: 'Магазин "24 Часа"',
    image: 'assets/locations/shop.jpg',
    text: 'Полки ломятся от соблазнов. Охранник смотрит на тебя как на врага народа. Что берем?',
    choices: [
      {
        text: 'Жигулёвское (Классика) -200р',
        nextSceneId: 'street_start',
        action: (s) => ({ inventory: { ...s.inventory, beer: s.inventory.beer + 2, drunkLevel: s.inventory.drunkLevel + 3, money: s.inventory.money - 200 } }),
        condition: (s) => s.inventory.money >= 200
      },
      {
        text: 'Водка "Каждый День" -300р',
        nextSceneId: 'shop_vodka_shot',
        action: (s) => ({ inventory: { ...s.inventory, drunkLevel: s.inventory.drunkLevel + 6, money: s.inventory.money - 300 } }),
        condition: (s) => s.inventory.money >= 300
      },
      {
        text: 'Коньяк "Арарат" -500р',
        nextSceneId: 'shop_brandy_shot',
        action: (s) => ({ inventory: { ...s.inventory, drunkLevel: s.inventory.drunkLevel + 8, money: s.inventory.money - 500 } }),
        condition: (s) => s.inventory.money >= 500
      },
      {
        text: 'Никита: "Выбери вино!" (Тест)',
        nextSceneId: 'quiz_nikita',
        condition: (s) => s.hero?.id === HeroId.NIKITA
      },
      {
        text: 'Цокер: "Я всё оплачу!" (Загадка)',
        nextSceneId: 'quiz_tsoker',
        condition: (s) => s.hero?.id === HeroId.TSOKER
      },
      {
        text: 'Украсть коньяк (Риск)',
        nextSceneId: 'go_police_shoplifting'
      }
    ]
  },
  'shop_vodka_shot': {
    id: 'shop_vodka_shot',
    type: 'story',
    locationName: 'За углом магазина',
    image: 'assets/locations/shop_corner.jpg',
    text: 'Теплая водка обожгла горло. Мир стал ярче, но горизонт завалился.',
    choices: [
      { text: 'Идти дальше', nextSceneId: 'street_start' },
      { text: 'Повторить!', nextSceneId: 'go_drunk_bench', action: (s) => ({ inventory: { ...s.inventory, drunkLevel: s.inventory.drunkLevel + 5 } }) }
    ]
  },
  'shop_brandy_shot': {
    id: 'shop_brandy_shot',
    type: 'story',
    locationName: 'Аристократия',
    image: 'assets/locations/brandy_drink.jpg',
    text: 'Коньяк льется как песня. Ты чувствуешь себя бароном Вешняков. Правда, ноги заплетаются.',
    choices: [
      { text: 'Гулять красиво', nextSceneId: 'nexus' },
      { text: 'Звонить бывшей (Ошибка)', nextSceneId: 'go_drunk_bench' }
    ]
  },
  'drunk_check_hard': {
    id: 'drunk_check_hard',
    type: 'story',
    locationName: 'Вертолеты',
    image: 'assets/locations/dizzy.jpg',
    text: 'Земля уходит из-под ног. Ты чувствуешь себя космонавтом без скафандра.',
    choices: [
      { text: 'Держаться за стену', nextSceneId: 'street_start', condition: (s) => s.inventory.drunkLevel < 18 },
      { text: 'Упасть лицом в салат', nextSceneId: 'go_drunk_bench', condition: (s) => s.inventory.drunkLevel >= 18 },
      { text: '(БЕЗУМИЕ) Вызвать Сатану на дуэль', nextSceneId: 'insane_satan_duel', condition: (s) => s.inventory.drunkLevel >= 15 }
    ]
  },

  // --- WHITE WALL ---
  'white_wall': {
    id: 'white_wall',
    type: 'story',
    locationName: 'Белая Стена',
    image: 'assets/locations/white_wall.jpg',
    text: 'Стена, покрытая слоями граффити. Здесь пахнет краской и дешевым табаком.',
    choices: [
      { text: 'Присоединиться к панкам', nextSceneId: 'nexus' },
      { text: 'Виталик: Снять арт-хаус', nextSceneId: 'quiz_vitalik', condition: (s) => s.hero?.id === HeroId.VITALIK },
      { text: 'Шапа: "Смотри квест!" (Загадка)', nextSceneId: 'quiz_shapa', condition: (s) => s.hero?.id === HeroId.SHAPA },
      { text: 'Борис: Найти драку', nextSceneId: 'boris_fight_punks', condition: (s) => s.hero?.id === HeroId.BORIS },
      { text: 'Илик: "Спорим про технологии?"', nextSceneId: 'quiz_ilik', condition: (s) => s.hero?.id === HeroId.ILIK },
      { text: '(БЕЗУМИЕ) Лизать стену', nextSceneId: 'insane_wall_lick', condition: (s) => s.inventory.drunkLevel > 12 }
    ]
  },
  'insane_wall_lick': {
    id: 'insane_wall_lick',
    type: 'game_over',
    locationName: 'Психдиспансер',
    image: 'assets/locations/hospital_room.jpg',
    text: 'Ты утверждал, что стена имеет вкус клубники. Приехали санитары. Тебе дали рубашку с длинными рукавами.',
    choices: [{ text: 'Вкусно...', nextSceneId: 'start' }]
  },
  'boris_fight_punks': {
    id: 'boris_fight_punks',
    type: 'story',
    locationName: 'Потасовка',
    image: 'assets/locations/fight_street.jpg',
    text: 'Борис раскидал панков как кегли. Но приехали менты.',
    choices: [
      { text: 'Бежать!', nextSceneId: 'police_chase' },
      { text: 'Драться с ментами (Борис)', nextSceneId: 'go_prison_legend' }
    ]
  },
  'go_prison_legend': {
    id: 'go_prison_legend',
    type: 'game_over',
    locationName: 'Тюрьма',
    image: 'assets/locations/jail.jpg',
    text: 'Вы с Борисом положили наряд ППС. Вас показали в новостях. Ты сел на 5 лет, но стал легендой района.',
    choices: [{ text: 'АУЕ (Осуждаю)', nextSceneId: 'start' }]
  },

  // --- BUSHES & VALERA ---
  'bushes_discovery': {
    id: 'bushes_discovery',
    type: 'story',
    locationName: 'Кусты',
    image: 'assets/locations/bushes.jpg',
    text: 'Ты натыкаешься на спящего бомжа Валеру. Он открывает один глаз. "Чтобы пройти, ответь на загадку, путник."',
    choices: [
      { text: 'Слушать загадку', nextSceneId: 'valera_riddle' },
      { text: 'Дать пива', nextSceneId: 'win_valera_friendship', action: (s) => ({ inventory: { ...s.inventory, beer: Math.max(0, s.inventory.beer - 1) } }) },
      { text: 'Убежать в ужасе', nextSceneId: 'nexus' }
    ]
  },
  'valera_riddle': {
    id: 'valera_riddle',
    type: 'story',
    locationName: 'Загадка Сфинкса',
    image: 'assets/locations/hobo.jpg',
    text: 'Валера хрипит: "Есть у меня стена, но нет крыши. Я белый, но серый. Я молчу, но на мне все пишут. Кто я?"',
    choices: [
      { text: 'Белый Дом', nextSceneId: 'valera_wrong' },
      { text: 'Белая Стена', nextSceneId: 'valera_correct' },
      { text: 'Твоя совесть, Валера', nextSceneId: 'valera_wrong' }
    ]
  },
  'valera_wrong': {
    id: 'valera_wrong',
    type: 'story',
    locationName: 'Гнев Валеры',
    image: 'assets/locations/hobo_angry.jpg',
    text: '"Неверно!" - кричит Валера и кидает в тебя пустой бутылкой. Попадание критическое.',
    choices: [
      { text: 'Ай!', nextSceneId: 'go_fight_club' }
    ]
  },
  'valera_correct': {
    id: 'valera_correct',
    type: 'story',
    locationName: 'Мудрость',
    image: 'assets/locations/hobo_happy.jpg',
    text: 'Валера кивает. "Ты знаешь район, сынок. Держи на опохмел". Он дает тебе смятые купюры.',
    choices: [
      { text: 'Спасибо (+200р)', nextSceneId: 'street_start', action: (s) => ({ inventory: { ...s.inventory, money: s.inventory.money + 200 } }) }
    ]
  },

  'lyoha_telepath_contact': {
    id: 'lyoha_telepath_contact',
    type: 'story',
    locationName: 'Связь',
    image: 'assets/locations/ufo_light.jpg',
    text: 'Лёха замер. "Они говорят, нам нужно пиво. Это топливо для корабля."',
    choices: [
      { text: 'В магазин!', nextSceneId: 'shop' },
      { text: 'Начать ритуал', nextSceneId: 'lyoha_ritual' }
    ]
  },
  'lyoha_ritual': {
    id: 'lyoha_ritual',
    type: 'story',
    locationName: 'Круг призыва',
    image: 'assets/locations/ritual.jpg',
    text: 'Лёха чертит мелом знаки на асфальте. Прохожие крестятся.',
    choices: [
      { text: 'Помогать ему', nextSceneId: 'win_abduction', condition: (s) => s.inventory.drunkLevel > 10 },
      { text: 'Вызвать санитаров', nextSceneId: 'go_friend_betrayal' }
    ]
  },
  'go_friend_betrayal': {
    id: 'go_friend_betrayal',
    type: 'game_over',
    locationName: 'Одиночество',
    image: 'assets/locations/window_rain.jpg',
    text: 'Лёху увезли. Ты остался один, трезвый и с тяжестью на душе. Предатель.',
    choices: [{ text: 'Стыдно', nextSceneId: 'start' }]
  },

  // --- LIPKI & QUIZZES ---
  'lipki': {
    id: 'lipki',
    type: 'story',
    locationName: 'Парк Липки',
    image: 'assets/locations/lipki.jpg',
    text: 'Темнота. Шорохи. Маньяки или белки?',
    choices: [
      { text: 'Вглубь леса', nextSceneId: 'deep_forest' },
      { text: 'На лавочку (Пить)', nextSceneId: 'bench_talk' },
      { text: 'Сметана: Гонка смерти (Загадка)', nextSceneId: 'quiz_smetana', condition: (s) => s.hero?.id === HeroId.SMETANA },
      { text: '(БЕЗУМИЕ) Искать Лешего', nextSceneId: 'insane_leshy', condition: (s) => s.inventory.drunkLevel > 14 }
    ]
  },
  'bench_talk': {
    id: 'bench_talk',
    type: 'story',
    locationName: 'Лавочка',
    image: 'assets/locations/bench.jpg',
    text: 'Вы сидите, пьете и смотрите на звезды. В такой момент хочется поговорить.',
    choices: [
      { text: 'Вернуться к Нексусу', nextSceneId: 'nexus' },
      { text: 'Дима: "Секреты пивовара" (Тест)', nextSceneId: 'quiz_dima', condition: (s) => s.hero?.id === HeroId.DIMA },
      { text: 'Олег: "Истинный Метал" (Тест)', nextSceneId: 'quiz_oleg', condition: (s) => s.hero?.id === HeroId.OLEG },
      { text: 'Тро: "Футбольная викторина"', nextSceneId: 'quiz_tro', condition: (s) => s.hero?.id === HeroId.TRO }
    ]
  },

  // --- COMPLEX HERO RIDDLES ---

  // 1. VITALIK
  'quiz_vitalik': {
    id: 'quiz_vitalik',
    type: 'story',
    locationName: 'Фото-тест',
    image: 'assets/heroes/vitalik.jpg',
    text: 'Виталик: "Тут темно. Какое ISO ставим, чтобы было видно, но не "зернило" как в Minecraft?"',
    choices: [
      { text: 'ISO 100', nextSceneId: 'quiz_fail_generic' },
      { text: 'ISO 1600', nextSceneId: 'quiz_success_generic' },
      { text: 'ISO 25600', nextSceneId: 'quiz_fail_generic' },
      { text: 'Включи вспышку, дурак', nextSceneId: 'quiz_fail_generic' }
    ]
  },
  
  // 2. SHAPA
  'quiz_shapa': {
    id: 'quiz_shapa',
    type: 'story',
    locationName: 'Тест улиц',
    image: 'assets/heroes/shapa.jpg',
    text: 'Шапа: "Как называется насадка на баллон для самых толстых линий?"',
    choices: [
      { text: 'Skinny Cap', nextSceneId: 'quiz_fail_generic' },
      { text: 'Fat Cap', nextSceneId: 'quiz_success_generic' },
      { text: 'Banana Cap', nextSceneId: 'quiz_fail_generic' }
    ]
  },

  // 3. KOSTYA (LOGIC HARD)
  'quiz_kostya': {
    id: 'quiz_kostya',
    type: 'story',
    locationName: 'Логистика',
    image: 'assets/heroes/kostya.jpg',
    text: 'Костя: "Слушай задачу. Электричка до Петушков едет 2 часа. Если мы выпьем 0.5 водки за час, а потом уснем на 40 минут, мы проедем свою станцию или нет?"',
    choices: [
      { text: 'Проедем', nextSceneId: 'quiz_success_generic' },
      { text: 'Нет, успеем выйти', nextSceneId: 'quiz_fail_generic' },
      { text: 'Москва-Петушки это поэма!', nextSceneId: 'win_valera_friendship' } // Easter egg
    ]
  },

  // 4. BORIS (MATH HARD)
  'quiz_boris': {
    id: 'quiz_boris',
    type: 'story',
    locationName: 'Математика Бориса',
    image: 'assets/heroes/boris.jpg',
    text: 'Борис: "Я купил 3 бутылки коньяка "5 звезд" и 2 бутылки "3 звезды". Сколько всего звезд я выпью?"',
    choices: [
      { text: '8 звезд', nextSceneId: 'quiz_fail_generic' },
      { text: '21 звезда', nextSceneId: 'quiz_success_generic' }, // 3*5 + 2*3 = 15 + 6 = 21
      { text: 'Ты умрешь столько пить', nextSceneId: 'go_fight_club' }
    ]
  },

  // 5. NIKITA (WINE HARD)
  'quiz_nikita': {
    id: 'quiz_nikita',
    type: 'story',
    locationName: 'Винный этикет',
    image: 'assets/heroes/nikita.jpg',
    text: 'Никита по Zoom: "Какой регион НЕ относится к винам Нового Света?"',
    choices: [
      { text: 'Чили', nextSceneId: 'quiz_fail_generic' },
      { text: 'ЮАР', nextSceneId: 'quiz_fail_generic' },
      { text: 'Бордо (Франция)', nextSceneId: 'quiz_success_generic' },
      { text: 'Австралия', nextSceneId: 'quiz_fail_generic' }
    ]
  },

  // 6. TSOKER (FINANCE HARD)
  'quiz_tsoker': {
    id: 'quiz_tsoker',
    type: 'story',
    locationName: 'Кредитная яма',
    image: 'assets/heroes/tsoker.jpg',
    text: 'Цокер: "Я взял микрозайм 5000р под 2% в день. Прошло 10 дней. Я отдал 1000р. Сколько я еще должен (без учета сложных % для простоты)?"',
    choices: [
      { text: '5000р', nextSceneId: 'quiz_success_generic' }, // 5000 + (5000*0.02*10) = 6000. Paid 1000. Left 5000.
      { text: '4000р', nextSceneId: 'quiz_fail_generic' },
      { text: '6000р', nextSceneId: 'quiz_fail_generic' }
    ]
  },

  // 7. ILIK (TECH)
  'quiz_ilik': {
    id: 'quiz_ilik',
    type: 'story',
    locationName: 'Гаджеты',
    image: 'assets/heroes/ilik.jpg',
    text: 'Илик: "Какое стандартное разрешение у видео 4K?"',
    choices: [
      { text: '1920x1080', nextSceneId: 'quiz_fail_generic' },
      { text: '3840x2160', nextSceneId: 'quiz_success_generic' },
      { text: '2560x1440', nextSceneId: 'quiz_fail_generic' }
    ]
  },

  // 8. TRO (FOOTBALL)
  'quiz_tro': {
    id: 'quiz_tro',
    type: 'story',
    locationName: 'Футбик',
    image: 'assets/heroes/tro.jpg',
    text: 'Тро: "Чем Акинфеев отбил пенальти от испанцев в 2018 году?"',
    choices: [
      { text: 'Рукой', nextSceneId: 'quiz_fail_generic' },
      { text: 'Головой', nextSceneId: 'quiz_fail_generic' },
      { text: 'Ногой', nextSceneId: 'quiz_success_generic' }
    ]
  },

  // 9. SMETANA (BIKES)
  'quiz_smetana': {
    id: 'quiz_smetana',
    type: 'story',
    locationName: 'Вело',
    image: 'assets/heroes/smetana.jpg',
    text: 'Сметана: "У велосипеда Fixed Gear есть тормоза?"',
    choices: [
      { text: 'Обычно нет, тормозят ногами', nextSceneId: 'quiz_success_generic' },
      { text: 'Конечно есть, гидравлика', nextSceneId: 'quiz_fail_generic' }
    ]
  },

  // 10. DIMA (BEER)
  'quiz_dima': {
    id: 'quiz_dima',
    type: 'story',
    locationName: 'Пивовар',
    image: 'assets/heroes/dima.jpg',
    text: 'Дима: "Что такое IPA?"',
    choices: [
      { text: 'International Pale Ale', nextSceneId: 'quiz_fail_generic' },
      { text: 'Indian Pale Ale', nextSceneId: 'quiz_success_generic' },
      { text: 'Irish Pale Ale', nextSceneId: 'quiz_fail_generic' }
    ]
  },
  
   // 11. OLEG (METAL)
  'quiz_oleg': {
    id: 'quiz_oleg',
    type: 'story',
    locationName: 'Метал-тест',
    image: 'assets/heroes/oleg.jpg',
    text: 'Олег: "Кто был первым вокалистом Арии?"',
    choices: [
      { text: 'Беркут', nextSceneId: 'quiz_fail_generic' },
      { text: 'Кипелов', nextSceneId: 'quiz_success_generic' },
      { text: 'Холстинин', nextSceneId: 'quiz_fail_generic' }
    ]
  },


  'quiz_success_generic': {
    id: 'quiz_success_generic',
    type: 'story',
    locationName: 'Успех',
    image: 'assets/locations/success.jpg',
    text: 'Правильно! Тебя зауважали. Держи бонус (Монеты +500).',
    choices: [
      { text: 'Отлично', nextSceneId: 'street_start', action: (s) => ({ inventory: { ...s.inventory, money: s.inventory.money + 500, drunkLevel: s.inventory.drunkLevel + 2 } }) }
    ]
  },
  'quiz_fail_generic': {
    id: 'quiz_fail_generic',
    type: 'story',
    locationName: 'Провал',
    image: 'assets/locations/fail.jpg',
    text: 'Мимо. Над тобой смеются даже голуби.',
    choices: [
      { text: 'Обидно', nextSceneId: 'street_start', action: (s) => ({ inventory: { ...s.inventory, drunkLevel: s.inventory.drunkLevel + 1 } }) }
    ]
  },

  // --- CHINAR & ENTHUSIAST ---
  'chinar': {
    id: 'chinar',
    type: 'story',
    locationName: 'Кафе Чинар',
    image: 'assets/locations/chinar.jpg',
    text: 'Запах шашлыка и шансона. Здесь опасно, но вкусно.',
    choices: [
      { text: 'Шаурма (300р)', nextSceneId: 'shawarma_roulette', condition: (s) => s.inventory.money >= 300, action: (s) => ({ inventory: { ...s.inventory, money: s.inventory.money - 300 } }) },
      { text: 'Борис: Армрестлинг (Загадка)', nextSceneId: 'quiz_boris', condition: (s) => s.hero?.id === HeroId.BORIS },
      { text: 'Цокер: Казино (Загадка)', nextSceneId: 'quiz_tsoker', condition: (s) => s.hero?.id === HeroId.TSOKER },
      { text: 'Вернуться на Нексус', nextSceneId: 'nexus' }
    ]
  },
  'enthusiast': {
    id: 'enthusiast',
    type: 'story',
    locationName: 'К/Т Энтузиаст',
    image: 'assets/locations/enthusiast.jpg',
    text: 'Местные гопники грызут семки. Полиция патрулирует.',
    choices: [
      { text: 'Пить на лавке', nextSceneId: 'police_check_random', action: (s) => ({ inventory: { ...s.inventory, drunkLevel: s.inventory.drunkLevel + 2 } }) },
      { text: 'Тро: Анекдот (Загадка)', nextSceneId: 'quiz_tro', condition: (s) => s.hero?.id === HeroId.TRO },
      { text: 'Уйти в Депо', nextSceneId: 'depot_start' },
      { text: 'Вернуться на Улицу', nextSceneId: 'street_start' }
    ]
  },

  // --- EVENTS ---
  'shawarma_roulette': {
    id: 'shawarma_roulette',
    type: 'story',
    locationName: 'Гастрономия',
    image: 'assets/locations/shawarma.jpg',
    text: 'Ты ешь. Вкус странный. Это курица или голубь?',
    choices: [
      { text: 'Вкусно! (+Здоровье)', nextSceneId: 'nexus', action: (s) => ({ inventory: { ...s.inventory, drunkLevel: Math.max(0, s.inventory.drunkLevel - 2) } }) },
      { text: 'Ой ёй...', nextSceneId: 'go_bad_shawarma' },
      { text: '(БЕЗУМИЕ) Увидеть Бога', nextSceneId: 'win_prophet', condition: (s) => s.inventory.drunkLevel > 18 }
    ]
  },
  'police_check_random': {
    id: 'police_check_random',
    type: 'story',
    locationName: 'ППС',
    image: 'assets/locations/police.jpg',
    text: 'Сержант Петренко. "Почему нарушаем?"',
    choices: [
      { text: 'Бежать!', nextSceneId: 'police_chase' },
      { text: 'Откупиться (500р)', nextSceneId: 'street_start', condition: (s) => s.inventory.money >= 500, action: (s) => ({ inventory: { ...s.inventory, money: s.inventory.money - 500 } }) }
    ]
  },
  'police_chase': {
    id: 'police_chase',
    type: 'story',
    locationName: 'Погоня',
    image: 'assets/locations/chase.jpg',
    text: 'Беги, Форрест, беги!',
    choices: [
      { text: 'Прыгать через забор!', nextSceneId: 'go_fall_fence' },
      { text: 'Спрятаться в гаражах', nextSceneId: 'garage_start' }
    ]
  },

  // GARAGE MAZE
  'garage_start': {
    id: 'garage_start',
    type: 'story',
    locationName: 'Гаражи: Вход',
    image: 'assets/locations/garages.jpg',
    text: 'Лабиринт бетонных коробок.',
    choices: [
      { text: 'Налево', nextSceneId: 'garage_dead_end' },
      { text: 'Направо', nextSceneId: 'garage_dogs' }
    ]
  },
  'garage_dead_end': {
    id: 'garage_dead_end',
    type: 'story',
    locationName: 'Тупик',
    image: 'assets/locations/dead_end.jpg',
    text: 'Тупик. Сирены ближе.',
    choices: [
        { text: 'Назад', nextSceneId: 'garage_start' },
        { text: 'Лезть на крышу', nextSceneId: 'roof_start' }
    ]
  },
  'garage_dogs': {
    id: 'garage_dogs',
    type: 'story',
    locationName: 'Собаки',
    image: 'assets/locations/dogs.jpg',
    text: 'Стая дворняг.',
    choices: [
        { text: 'Кинуть шаурмой', nextSceneId: 'win_escape_moped' }, 
        { text: 'Бежать обратно', nextSceneId: 'garage_start' }
    ]
  },
  'deep_forest': {
    id: 'deep_forest',
    type: 'story',
    locationName: 'Чаща',
    image: 'assets/locations/forest_dark.jpg',
    text: 'Тропинка исчезла.',
    choices: [
      { text: 'Идти на свет', nextSceneId: 'nexus' },
      { text: 'Кричать', nextSceneId: 'go_police_basic' }
    ]
  },

  // ==========================================
  // GAME OVERS
  // ==========================================
  'go_sleep_boring': {
    id: 'go_sleep_boring',
    type: 'game_over',
    locationName: 'Кровать',
    image: 'assets/locations/sleep.jpg',
    text: 'Скука. Ты проспал лучшие годы своей жизни.',
    choices: [{ text: 'Рестарт', nextSceneId: 'start' }]
  },
  'go_police_basic': {
    id: 'go_police_basic',
    type: 'game_over',
    locationName: 'Обезьянник',
    image: 'assets/locations/jail_cell.jpg',
    text: 'Ночь в клетке. Соседи — приятные люди (нет).',
    choices: [{ text: 'Заново', nextSceneId: 'start' }]
  },
  'go_police_vandalism': {
    id: 'go_police_vandalism',
    type: 'game_over',
    locationName: 'Суд',
    image: 'assets/locations/court.jpg',
    text: 'Вандализм. Мама будет плакать.',
    choices: [{ text: 'Эх', nextSceneId: 'start' }]
  },
  'go_police_beatdown': {
    id: 'go_police_beatdown',
    type: 'game_over',
    locationName: 'Травма',
    image: 'assets/locations/hospital.jpg',
    text: 'Тебя отпиздили. Больно.',
    choices: [{ text: 'Ай', nextSceneId: 'start' }]
  },
  'go_police_shoplifting': {
    id: 'go_police_shoplifting',
    type: 'game_over',
    locationName: 'Подсобка',
    image: 'assets/locations/security.jpg',
    text: 'Поймали с поличным.',
    choices: [{ text: 'Стыд', nextSceneId: 'start' }]
  },
  'go_fight_club': {
    id: 'go_fight_club',
    type: 'game_over',
    locationName: 'Асфальт',
    image: 'assets/locations/knockout.jpg',
    text: 'Вырубили с одного удара. Классика.',
    choices: [{ text: 'Свет выкл', nextSceneId: 'start' }]
  },
  'go_bad_shawarma': {
    id: 'go_bad_shawarma',
    type: 'game_over',
    locationName: 'Инфекционка',
    image: 'assets/locations/drip.jpg',
    text: 'Сальмонеллез — это не весело.',
    choices: [{ text: 'Ой', nextSceneId: 'start' }]
  },
  'go_drunk_bench': {
    id: 'go_drunk_bench',
    type: 'game_over',
    locationName: 'Лавочка утра',
    image: 'assets/locations/morning.jpg',
    text: 'Ты уснул на улице. Тебя обокрали.',
    choices: [{ text: 'Брр', nextSceneId: 'start' }]
  },
  'go_fall_fence': {
    id: 'go_fall_fence',
    type: 'game_over',
    locationName: 'Висим',
    image: 'assets/locations/fence.jpg',
    text: 'Штаны порвались. Ты висишь вниз головой.',
    choices: [{ text: 'Позор', nextSceneId: 'start' }]
  },
  'insane_satan_duel': {
    id: 'insane_satan_duel',
    type: 'story',
    locationName: 'Ад?',
    image: 'assets/locations/hell.jpg',
    text: 'Черт предлагает сыграть в карты.',
    choices: [
      { text: 'Играть', nextSceneId: 'go_soul_lost' },
      { text: 'Налить ему', nextSceneId: 'win_satan_drinking_buddy' }
    ]
  },
  'go_soul_lost': {
     id: 'go_soul_lost',
     type: 'game_over',
     locationName: 'Пустота',
     image: 'assets/locations/void.jpg',
     text: 'Ты проиграл душу.',
     choices: [{ text: 'Конец', nextSceneId: 'start' }]
  },

  // ==========================================
  // WINS
  // ==========================================
  'win_escape_moped': {
    id: 'win_escape_moped',
    type: 'win',
    locationName: 'Форсаж',
    image: 'assets/locations/scooter.jpg',
    text: 'Ушли от погони! Это было легендарно.',
    choices: [{ text: 'Дрифт', nextSceneId: 'start' }]
  },
  'win_viral_video': {
    id: 'win_viral_video',
    type: 'win',
    locationName: 'TikTok',
    image: 'assets/locations/viral.jpg',
    text: 'Миллион просмотров! Ты знаменитость.',
    choices: [{ text: 'Успех', nextSceneId: 'start' }]
  },
  'win_boris_money': {
    id: 'win_boris_money',
    type: 'win',
    locationName: 'Деньги',
    image: 'assets/locations/money.jpg',
    text: 'Борис победил. Вы богаты.',
    choices: [{ text: 'Мажоры', nextSceneId: 'start' }]
  },
  'win_abduction': {
    id: 'win_abduction',
    type: 'win',
    locationName: 'НЛО',
    image: 'assets/locations/aliens.jpg',
    text: 'Зеленый луч забрал вас. Лёха был прав!',
    choices: [{ text: 'Поехали!', nextSceneId: 'start' }]
  },
  'win_valera_friendship': {
    id: 'win_valera_friendship',
    type: 'win',
    locationName: 'Мудрость',
    image: 'assets/locations/wisdom.jpg',
    text: 'Вы познали дзен с Валерой.',
    choices: [{ text: 'Интеллектуал', nextSceneId: 'start' }]
  },
  'win_prophet': {
    id: 'win_prophet',
    type: 'win',
    locationName: 'Просветление',
    image: 'assets/locations/god.jpg',
    text: 'Ты понял смысл жизни в шаурме.',
    choices: [{ text: 'Аминь', nextSceneId: 'start' }]
  },
  'win_satan_drinking_buddy': {
    id: 'win_satan_drinking_buddy',
    type: 'win',
    locationName: 'Адская кухня',
    image: 'assets/locations/hell_party.jpg',
    text: 'Черт оказался нормальным мужиком.',
    choices: [{ text: 'Горько!', nextSceneId: 'start' }]
  },
  
  // FINAL PARTY
  'lyoha_party_final': {
    id: 'lyoha_party_final',
    type: 'win',
    locationName: 'Вписка у Лёхи',
    image: 'assets/locations/party_home.jpg',
    text: 'Вы обошли весь район, выжили и добрались до хаты. Пиво есть, музыка играет, друзья рядом. Это была отличная ночь.',
    choices: [{ text: 'Легендарно', nextSceneId: 'start' }]
  }
};