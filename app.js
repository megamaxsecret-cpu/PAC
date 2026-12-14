/* Инвест-портфель — демо-прототип для производителя автокомпонентов.
   Данные хранятся в localStorage браузера. */

const STORAGE_KEY = 'autocomp_invest_projects_v1';

const DIRECTIONS = [
  'Новая продукция',
  'Модернизация',
  'Автоматизация',
  'Цифровизация',
  'Энергоэффективность',
  'Инфраструктура'
];

const STAGES = [
  'Квалификация проекта',
  'Инвестиционный комитет',
  'Подготовка производства',
  'Выход на серийное производство'
];

const LEGACY_STAGES = {
  'Инициация': 'Квалификация проекта',
  'Оценка': 'Квалификация проекта',
  'Инвесткомитет': 'Инвестиционный комитет',
  'Реализация': 'Подготовка производства',
  'Завершение': 'Выход на серийное производство'
};

const STATUSES = [
  'Черновик',
  'На рассмотрении',
  'Утверждён',
  'В работе',
  'Приостановлен',
  'Завершён',
  'Отклонён'
];

const PRIORITIES = ['Высокий', 'Средний', 'Низкий'];

const FUNDING_OPTIONS = [
  'Собственные средства',
  'Кредит',
  'Льготный займ ФРП',
  'Смешанное (ФРП + собственные)',
  'Кредит + собственные',
  'Лизинг'
];

const CUSTOMERS = [
  'Автоваз',
  'Хавал',
  'АГР',
  'DFT',
  'Соллерс',
  'НКА',
  'НЛА',
  'Белджи'
];

const ENTERPRISES = [
  'Шасси Системс',
  'СТЛ',
  'УЛАВКО',
  'Пластимат',
  'ТТ',
  'Новая'
];

const CUSTOMER_LOGOS = {
  'Автоваз': 'assets/logos/avtovaz.jpg',
  'Хавал': 'assets/logos/haval.png',
  'АГР': 'assets/logos/agr.png',
  'DFT': 'assets/logos/dft.webp',
  'Соллерс': 'assets/logos/sollers.png',
  'НКА': 'assets/logos/nka.jpg',
  'НЛА': 'assets/logos/volga.jpg',
  'Белджи': 'assets/logos/belgee.svg'
};

const CRM_REQUESTS = [
  {
    id: 'req-0001',
    code: 'REQ-0001',
    subject: 'Подтвердить годовой объём корпусов ГБЦ на 2028 год',
    client: 'Автоваз',
    projectId: 'p-2027-01',
    status: 'В работе',
    priority: 'Высокий',
    owner: 'Смирнов А. В.',
    createdAt: '2026-11-18',
    dueDate: '2027-01-20'
  },
  {
    id: 'req-0002',
    code: 'REQ-0002',
    subject: 'Согласовать требования к квалификации сплава',
    client: 'Хавал',
    projectId: 'p-2027-01',
    status: 'На согласовании',
    priority: 'Высокий',
    owner: 'Кузнецова Е. С.',
    createdAt: '2026-11-25',
    dueDate: '2026-12-18'
  },
  {
    id: 'req-0003',
    code: 'REQ-0003',
    subject: 'Уточнить график остановки линии на монтаж',
    client: 'Автоваз',
    projectId: 'p-2026-07',
    status: 'В работе',
    priority: 'Средний',
    owner: 'Кузнецова Е. С.',
    createdAt: '2026-12-01',
    dueDate: '2026-12-22'
  },
  {
    id: 'req-0004',
    code: 'REQ-0004',
    subject: 'Запросить образцы окраски бамперов в цвет кузова',
    client: 'Автоваз',
    projectId: 'p-2026-11',
    status: 'Новый',
    priority: 'Высокий',
    owner: 'Фролов Д. Н.',
    createdAt: '2026-12-10',
    dueDate: '2026-12-15'
  },
  {
    id: 'req-0005',
    code: 'REQ-0005',
    subject: 'Согласовать программу валидации второй окрасочной камеры',
    client: 'Автоваз',
    projectId: 'p-2026-11',
    status: 'На согласовании',
    priority: 'Средний',
    owner: 'Фролов Д. Н.',
    createdAt: '2026-12-03',
    dueDate: '2027-02-10'
  },
  {
    id: 'req-0006',
    code: 'REQ-0006',
    subject: 'Подключить MES к контуру ERP заказчика',
    client: 'Автоваз',
    projectId: 'p-2027-03',
    status: 'Новый',
    priority: 'Средний',
    owner: 'Белова М. А.',
    createdAt: '2026-12-08',
    dueDate: '2026-12-28'
  },
  {
    id: 'req-0007',
    code: 'REQ-0007',
    subject: 'Передать исполнительную документацию по роботизированной сварке',
    client: 'Автоваз',
    projectId: 'p-2024-09',
    status: 'Закрыт',
    priority: 'Низкий',
    owner: 'Громов И. П.',
    createdAt: '2026-10-20',
    dueDate: '2026-11-30'
  },
  {
    id: 'req-0008',
    code: 'REQ-0008',
    subject: 'Подтвердить доступную площадь кровли для солнечных панелей',
    client: 'АГР',
    projectId: 'p-2027-02',
    status: 'В работе',
    priority: 'Средний',
    owner: 'Титова О. В.',
    createdAt: '2026-11-15',
    dueDate: '2026-12-11'
  },
  {
    id: 'req-0009',
    code: 'REQ-0009',
    subject: 'Подтвердить объём заказа бамперов на 2027 год',
    client: 'Хавал',
    projectId: 'p-2026-04',
    status: 'В работе',
    priority: 'Высокий',
    owner: 'Смирнов А. В.',
    createdAt: '2026-11-02',
    dueDate: '2026-12-09'
  },
  {
    id: 'req-0010',
    code: 'REQ-0010',
    subject: 'Согласовать конструкцию пресс-формы',
    client: 'Хавал',
    projectId: 'p-2026-04',
    status: 'На согласовании',
    priority: 'Высокий',
    owner: 'Смирнов А. В.',
    createdAt: '2026-12-05',
    dueDate: '2027-01-15'
  },
  {
    id: 'req-0011',
    code: 'REQ-0011',
    subject: 'Запросить альтернативное предложение по логистическому хабу',
    client: 'Соллерс',
    projectId: 'p-2027-05',
    status: 'Отклонён',
    priority: 'Низкий',
    owner: 'Фролов Д. Н.',
    createdAt: '2026-10-25',
    dueDate: '2026-11-20'
  },
  {
    id: 'req-0012',
    code: 'REQ-0012',
    subject: 'Запрос на локализацию кронштейнов подвески',
    client: 'DFT',
    projectId: null,
    status: 'Новый',
    priority: 'Средний',
    owner: 'Белова М. А.',
    createdAt: '2026-12-12',
    dueDate: '2026-12-19'
  },
  {
    id: 'req-0013',
    code: 'REQ-0013',
    subject: 'Запрос на литьё кронштейнов из алюминиевого сплава',
    client: 'НКА',
    projectId: null,
    status: 'Новый',
    priority: 'Высокий',
    owner: 'Титова О. В.',
    createdAt: '2026-12-13',
    dueDate: '2026-12-14'
  }
];

const CRM_REQUEST_STATUS_CLASS = {
  'Новый': 'status--review',
  'В работе': 'status--active',
  'На согласовании': 'status--approved',
  'Закрыт': 'status--done',
  'Отклонён': 'status--rejected'
};

const CRM_REQUEST_STATUS_ORDER = {
  'Новый': 0,
  'В работе': 1,
  'На согласовании': 2,
  'Закрыт': 3,
  'Отклонён': 4
};

const RISK_OPTIONS = [
  { value: 'low', label: 'Низкий' },
  { value: 'medium', label: 'Средний' },
  { value: 'high', label: 'Высокий' }
];

const PRIORITY_CRITERIA = [
  {
    id: 'monopoly',
    label: 'Монополия ПАК',
    shortLabel: 'Монополия ПАК',
    weight: 30,
    description: 'Проект формирует уникальную компетенцию или монопольное положение по продукту в ПАК.'
  },
  {
    id: 'financing',
    label: 'Льготное финансирование',
    shortLabel: 'Льготное финансирование',
    weight: 20,
    description: 'Доступно льготное финансирование: ФРП, субсидии или специальные программы поддержки.'
  },
  {
    id: 'technology',
    label: 'Технологичный продукт',
    shortLabel: 'Технологичный продукт',
    weight: 10,
    description: 'Продукт технологичный, с высоким переделом и потенциалом развития компетенций.'
  },
  {
    id: 'volgaTooling',
    label: 'Бюджет на оснастку Волга',
    shortLabel: 'Бюджет на оснастку Волга',
    weight: 20,
    description: 'В бюджете проекта предусмотрено финансирование оснастки для площадки Волга.'
  },
  {
    id: 'volgaPriority',
    label: 'Приоритет Волги',
    shortLabel: 'Приоритет Волги',
    weight: 20,
    description: 'Проект входит в приоритетную повестку программы развития Волги.'
  }
];

const PRIORITY_CRITERIA_BY_ID = Object.fromEntries(PRIORITY_CRITERIA.map((criterion) => [criterion.id, criterion]));

const STATUS_META = {
  'Черновик': { class: 'status--draft' },
  'На рассмотрении': { class: 'status--review' },
  'Утверждён': { class: 'status--approved' },
  'В работе': { class: 'status--active' },
  'Приостановлен': { class: 'status--paused' },
  'Завершён': { class: 'status--done' },
  'Отклонён': { class: 'status--rejected' }
};

const DIRECTION_META = {
  'Новая продукция': { class: 'dir--new' },
  'Модернизация': { class: 'dir--modern' },
  'Автоматизация': { class: 'dir--auto' },
  'Цифровизация': { class: 'dir--digital' },
  'Энергоэффективность': { class: 'dir--energy' },
  'Инфраструктура': { class: 'dir--infra' }
};

const PRIORITY_META = {
  'Высокий': { class: 'priority--high' },
  'Средний': { class: 'priority--medium' },
  'Низкий': { class: 'priority--low' }
};

const RISK_META = {
  high: {
    label: 'Высокий',
    class: 'risk-tag--high',
    description: 'Есть существенные угрозы срокам или экономике. Требуется решение инвестиционного комитета и план мероприятий.'
  },
  medium: {
    label: 'Средний',
    class: 'risk-tag--medium',
    description: 'Риски управляемы, но требуют регулярного контроля на ближайших этапах проекта.'
  },
  low: {
    label: 'Низкий',
    class: 'risk-tag--low',
    description: 'Ключевые риски ограничены, проект находится в зоне комфорта по срокам и доходности.'
  }
};

const MILESTONE_META = {
  'Выполнено': { class: 'status--done', marker: 'done' },
  'В работе': { class: 'status--review', marker: 'active' },
  'Просрочено': { class: 'status--paused', marker: 'late' },
  'Предстоит': { class: 'status--draft', marker: 'upcoming' }
};

const SEED_PROJECTS = [
  {
    id: 'p-2027-01',
    code: 'AP-2027-01',
    name: 'Литьё алюминиевых корпусов ГБЦ',
    direction: 'Новая продукция',
    stage: 'Инвесткомитет',
    status: 'На рассмотрении',
    priority: 'Высокий',
    riskLevel: 'high',
    owner: 'Смирнов А. В.',
    customer: 'АвтоВАЗ, Haval (локализация)',
    site: 'Тольятти, площадка №1',
    funding: 'Смешанное (ФРП + собственные)',
    budget: 840,
    spent: 12.4,
    effect: 245,
    npv: 312,
    irr: 24.8,
    payback: 38,
    pp719Score: 78,
    startDate: '2027-02-01',
    endDate: '2028-06-30',
    goal: 'Локализовать производство алюминиевых корпусов ГБЦ для двигателей 1.6–2.0 л и закрыть импортную зависимость по ключевому компоненту.',
    description: 'Установка двух литейных комплексов HPDC 2500 тс, участка мехобработки и системы вакуумирования. Планируемый объём — 1,2 млн корпусов в год с выходом на двух OEM-клиентов. Экономика проекта обеспечена долгосрочными контрактами и снижением логистических затрат.',
    updatedAt: '2026-12-08T10:20:00',
    milestones: [
      { title: 'Защита концепции на инвестиционном комитете', date: '2026-12-18', status: 'В работе' },
      { title: 'Подписание долгосрочных контрактов с OEM', date: '2027-02-15', status: 'Предстоит' },
      { title: 'Поставка и монтаж литейных комплексов', date: '2027-08-30', status: 'Предстоит' },
      { title: 'Выход на серийное производство', date: '2028-06-30', status: 'Предстоит' }
    ],
    risks: [
      { title: 'Задержка поставки импортного оборудования', probability: 'Высокая', impact: 'Высокое', mitigation: 'Резервирование второго поставщика, поэтапная приёмка и штрафные условия в контракте.' },
      { title: 'Валютный риск по импортным контрактам', probability: 'Средняя', impact: 'Высокое', mitigation: 'Хеджирование 70% валютной экспозиции и фиксация цены на момент закупки.' },
      { title: 'Квалификация сплава у заказчика', probability: 'Средняя', impact: 'Среднее', mitigation: 'Пилотные партии, совместные испытания и ранняя валидация технологии.' }
    ]
  },
  {
    id: 'p-2026-07',
    code: 'AP-2026-07',
    name: 'Автоматизация линии штамповки дверей',
    direction: 'Модернизация',
    stage: 'Реализация',
    status: 'В работе',
    priority: 'Высокий',
    riskLevel: 'medium',
    owner: 'Кузнецова Е. С.',
    customer: 'Внутреннее производство',
    site: 'Тольятти, площадка №2',
    funding: 'Собственные средства',
    budget: 365,
    spent: 214,
    effect: 96,
    npv: 128,
    irr: 21.2,
    payback: 31,
    pp719Score: 64,
    startDate: '2026-03-01',
    endDate: '2027-09-30',
    goal: 'Снизить цикл штамповки дверей на 18% и высвободить 24 оператора.',
    description: 'Замена четырёх механических прессов на автоматизированный комплекс с роботизированной передачей. Включает систему быстрой переналадки и цифровой мониторинг загрузки оборудования.',
    updatedAt: '2026-12-05T14:10:00',
    milestones: [
      { title: 'Технико-экономическое обоснование', date: '2026-02-20', status: 'Выполнено' },
      { title: 'Контрактация поставщика', date: '2026-05-15', status: 'Выполнено' },
      { title: 'Монтаж и интеграция комплекса', date: '2027-02-28', status: 'В работе' },
      { title: 'Пусконаладка и обучение персонала', date: '2027-07-31', status: 'Предстоит' },
      { title: 'Завершение проекта', date: '2027-09-30', status: 'Предстоит' }
    ],
    risks: [
      { title: 'Остановка действующей линии на время монтажа', probability: 'Средняя', impact: 'Высокое', mitigation: 'Поэтапный ввод, резервный буфер запаса и работа второй линии в две смены.' },
      { title: 'Нехватка квалифицированных наладчиков', probability: 'Средняя', impact: 'Среднее', mitigation: 'Раннее обучение персонала и шеф-монтаж со стороны поставщика.' }
    ]
  },
  {
    id: 'p-2026-11',
    code: 'AP-2026-11',
    name: 'Расширение мощностей окраски пластика',
    direction: 'Модернизация',
    stage: 'Реализация',
    status: 'В работе',
    priority: 'Высокий',
    riskLevel: 'medium',
    owner: 'Фролов Д. Н.',
    customer: 'АвтоВАЗ, УАЗ',
    site: 'Тольятти, площадка №2',
    funding: 'Кредит + собственные',
    budget: 512,
    spent: 88,
    effect: 128,
    npv: 174,
    irr: 19.5,
    payback: 42,
    pp719Score: 71,
    startDate: '2026-09-01',
    endDate: '2028-03-31',
    goal: 'Увеличить мощность окраски пластиковых деталей на 40% и освоить окраску бамперов в цвет кузова.',
    description: 'Строительство второй окрасочной камеры, установка роботов-распылителей и модернизация системы вентиляции. Проект синхронизирован с запуском новой модели.',
    updatedAt: '2026-12-03T09:30:00',
    milestones: [
      { title: 'Проектирование и выбор оборудования', date: '2026-08-15', status: 'Выполнено' },
      { title: 'Строительство камеры и монтаж роботов', date: '2027-04-30', status: 'В работе' },
      { title: 'Валидация технологии окраски', date: '2027-10-31', status: 'Предстоит' },
      { title: 'Выход на проектную мощность', date: '2028-03-31', status: 'Предстоит' }
    ],
    risks: [
      { title: 'Срыв сроков строительных работ', probability: 'Средняя', impact: 'Высокое', mitigation: 'Независимый строительный контроль и еженедельный контроль графика.' },
      { title: 'Несоответствие цвета по партиям', probability: 'Низкая', impact: 'Среднее', mitigation: 'Спектрофотометрический контроль и входной контроль сырья.' }
    ]
  },
  {
    id: 'p-2027-03',
    code: 'AP-2027-03',
    name: 'MES для сборочных производств',
    direction: 'Цифровизация',
    stage: 'Оценка',
    status: 'На рассмотрении',
    priority: 'Средний',
    riskLevel: 'low',
    owner: 'Белова М. А.',
    customer: 'Сборочные производства',
    site: 'Все площадки',
    funding: 'Собственные средства',
    budget: 96,
    spent: 4.2,
    effect: 41,
    npv: 87,
    irr: 34.1,
    payback: 22,
    pp719Score: 42,
    startDate: '2027-04-01',
    endDate: '2027-12-31',
    goal: 'Сократить простои сборочных линий на 12% за счёт прозрачного управления заказами и качеством.',
    description: 'Внедрение MES на двух сборочных площадках: оперативный учёт, электронные чек-листы, прослеживаемость и интеграция с ERP. Пилотный контур запускается на площадке №1.',
    updatedAt: '2026-11-28T16:45:00',
    milestones: [
      { title: 'Предпроектное обследование', date: '2026-11-20', status: 'Выполнено' },
      { title: 'Защита бизнес-кейса', date: '2027-01-25', status: 'В работе' },
      { title: 'Пилот на площадке №1', date: '2027-07-31', status: 'Предстоит' },
      { title: 'Тиражирование на все площадки', date: '2027-12-31', status: 'Предстоит' }
    ],
    risks: [
      { title: 'Сопротивление изменениям на уровне цехов', probability: 'Средняя', impact: 'Среднее', mitigation: 'Работа с лидерами участков, обучение и ранние quick wins.' }
    ]
  },
  {
    id: 'p-2024-09',
    code: 'AP-2024-09',
    name: 'Роботизация сварки силовых каркасов',
    direction: 'Автоматизация',
    stage: 'Завершение',
    status: 'Завершён',
    priority: 'Высокий',
    riskLevel: 'low',
    owner: 'Громов И. П.',
    customer: 'Внутреннее производство',
    site: 'Тольятти, площадка №1',
    funding: 'Собственные средства',
    budget: 278,
    spent: 271,
    effect: 74,
    npv: 141,
    irr: 26.9,
    payback: 27,
    pp719Score: 83,
    startDate: '2024-06-01',
    endDate: '2026-03-31',
    goal: 'Заменить ручную сварку силовых каркасов на 12 роботизированных постов и обеспечить стабильность геометрии.',
    description: 'Проект завершён с выходом на проектную мощность. Стабильность геометрии улучшена на 22%, доля ручных операций снижена на 68%.',
    updatedAt: '2026-11-20T11:00:00',
    milestones: [
      { title: 'Инициация проекта', date: '2024-06-01', status: 'Выполнено' },
      { title: 'Поставка и монтаж роботов', date: '2025-03-31', status: 'Выполнено' },
      { title: 'Пусконаладка', date: '2025-11-30', status: 'Выполнено' },
      { title: 'Завершение и передача в эксплуатацию', date: '2026-03-31', status: 'Выполнено' }
    ],
    risks: [
      { title: 'Точность сборки оснастки', probability: 'Низкая', impact: 'Среднее', mitigation: 'Контроль геометрии на каждом этапе и финальная аттестация.' }
    ]
  },
  {
    id: 'p-2027-02',
    code: 'AP-2027-02',
    name: 'Солнечная генерация на площадке №2',
    direction: 'Энергоэффективность',
    stage: 'Инициация',
    status: 'Черновик',
    priority: 'Низкий',
    riskLevel: 'low',
    owner: 'Титова О. В.',
    customer: 'Энергетическая служба',
    site: 'Тольятти, площадка №2',
    funding: 'Льготный займ ФРП',
    budget: 210,
    spent: 0,
    effect: 38,
    npv: 64,
    irr: 16.8,
    payback: 54,
    pp719Score: 35,
    startDate: '2027-05-01',
    endDate: '2028-11-30',
    goal: 'Покрыть до 18% потребления площадки собственной генерацией и снизить углеродный след.',
    description: 'Предварительная проработка установки солнечных панелей на крышах производственных корпусов. Требуется уточнение доступной площади и схемы подключения.',
    updatedAt: '2026-11-15T08:50:00',
    milestones: [
      { title: 'Предварительное техническое обследование', date: '2027-02-28', status: 'В работе' }
    ],
    risks: [
      { title: 'Изменение тарифов на электроэнергию', probability: 'Средняя', impact: 'Среднее', mitigation: 'Сценарный расчёт экономики и фиксация параметров проекта.' }
    ]
  },
  {
    id: 'p-2026-04',
    code: 'AP-2026-04',
    name: 'Пресс-форма для бамперов нового поколения',
    direction: 'Новая продукция',
    stage: 'Реализация',
    status: 'Приостановлен',
    priority: 'Высокий',
    riskLevel: 'high',
    owner: 'Смирнов А. В.',
    customer: 'Haval (локализация)',
    site: 'Тольятти, площадка №2',
    funding: 'Смешанное (ФРП + собственные)',
    budget: 148,
    spent: 63,
    effect: 32,
    npv: 39,
    irr: 14.2,
    payback: 47,
    pp719Score: 69,
    startDate: '2026-02-01',
    endDate: '2027-03-31',
    goal: 'Освоить производство пресс-формы и серийных бамперов для нового кроссовера.',
    description: 'Проект приостановлен до подтверждения объёмов заказчиком. Контракт на пресс-форму подписан, часть оснастки изготовлена. Возобновление возможно после подписания take-or-pay.',
    updatedAt: '2026-12-01T13:15:00',
    milestones: [
      { title: 'Контракт на пресс-форму', date: '2026-04-15', status: 'Выполнено' },
      { title: 'Изготовление оснастки', date: '2026-09-30', status: 'В работе' },
      { title: 'Согласование объёмов с заказчиком', date: '2026-10-15', status: 'Просрочено' },
      { title: 'Выход на серийное производство', date: '2027-03-31', status: 'Предстоит' }
    ],
    risks: [
      { title: 'Неподтверждённый объём заказа', probability: 'Высокая', impact: 'Высокое', mitigation: 'Не начинать серийную оснастку до подписания take-or-pay.' },
      { title: 'Рост стоимости инструментальной стали', probability: 'Средняя', impact: 'Высокое', mitigation: 'Фиксация цены у поставщика и резерв в бюджете проекта.' }
    ]
  },
  {
    id: 'p-2027-05',
    code: 'AP-2027-05',
    name: 'Логистический хаб готовой продукции',
    direction: 'Инфраструктура',
    stage: 'Инвесткомитет',
    status: 'Отклонён',
    priority: 'Низкий',
    riskLevel: 'medium',
    owner: 'Фролов Д. Н.',
    customer: 'Логистика',
    site: 'Тольятти, площадка №2',
    funding: 'Собственные средства',
    budget: 430,
    spent: 0,
    effect: 44,
    npv: 52,
    irr: 12.4,
    payback: 61,
    pp719Score: 28,
    startDate: '2027-01-15',
    endDate: '2028-12-31',
    goal: 'Создать буферный хаб на 4 500 паллетомест для снижения простоев отгрузки.',
    description: 'Отклонён на инвестиционном комитете из-за недостаточной доходности и наличия альтернативного предложения по аренде. Возможен пересмотр в 2027 году.',
    updatedAt: '2026-10-30T15:25:00',
    milestones: [
      { title: 'Концепция и оценка площадки', date: '2026-09-30', status: 'Выполнено' },
      { title: 'Рассмотрение на инвестиционном комитете', date: '2026-11-28', status: 'Выполнено' }
    ],
    risks: [
      { title: 'Недостаточная загрузка хаба', probability: 'Средняя', impact: 'Высокое', mitigation: 'Не требуется: проект отклонён, рассматривается аренда.' }
    ]
  }
];

const SEED_CRITERIA = {
  'p-2027-01': { monopoly: true, financing: true, technology: true, volgaTooling: true, volgaPriority: true },
  'p-2026-07': { monopoly: false, financing: false, technology: true, volgaTooling: true, volgaPriority: true },
  'p-2026-11': { monopoly: false, financing: true, technology: true, volgaTooling: true, volgaPriority: true },
  'p-2027-03': { monopoly: false, financing: false, technology: true, volgaTooling: false, volgaPriority: false },
  'p-2024-09': { monopoly: false, financing: false, technology: true, volgaTooling: false, volgaPriority: false },
  'p-2027-02': { monopoly: false, financing: true, technology: true, volgaTooling: false, volgaPriority: false },
  'p-2026-04': { monopoly: false, financing: true, technology: true, volgaTooling: true, volgaPriority: true },
  'p-2027-05': { monopoly: false, financing: false, technology: false, volgaTooling: false, volgaPriority: false }
};

const SEED_PP719_SCORE = {
  'p-2027-01': 78,
  'p-2026-07': 64,
  'p-2026-11': 71,
  'p-2027-03': 42,
  'p-2024-09': 83,
  'p-2027-02': 35,
  'p-2026-04': 69,
  'p-2027-05': 28
};

const SEED_CUSTOMERS = {
  'p-2027-01': ['Автоваз', 'Хавал'],
  'p-2026-07': ['Автоваз'],
  'p-2026-11': ['Автоваз'],
  'p-2027-03': ['Автоваз'],
  'p-2024-09': ['Автоваз'],
  'p-2027-02': ['АГР'],
  'p-2026-04': ['Хавал'],
  'p-2027-05': ['Соллерс']
};

const SEED_ENTERPRISE = {
  'p-2027-01': 'Шасси Системс',
  'p-2026-07': 'СТЛ',
  'p-2026-11': 'Пластимат',
  'p-2027-03': 'ТТ',
  'p-2024-09': 'Шасси Системс',
  'p-2027-02': 'Новая',
  'p-2026-04': 'Пластимат',
  'p-2027-05': 'УЛАВКО'
};

SEED_PROJECTS.forEach((project, index) => {
  project.number = index + 1;
  project.criteria = { ...(SEED_CRITERIA[project.id] || {}) };
  project.customers = [...(SEED_CUSTOMERS[project.id] || [])];
  project.enterprise = SEED_ENTERPRISE[project.id] || '';
  delete project.customer;
  delete project.site;
});

const SEED_NUMBER_BY_ID = Object.fromEntries(SEED_PROJECTS.map((project) => [project.id, project.number]));

const ICONS = {
  logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V9l5 3V9l5 3V5h6v15H4Z"/><path d="M8 16h.01M12 16h.01M16 16h.01"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>',
  columns: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 3 18 18"/><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a17.7 17.7 0 0 1-3.2 4.2"/><path d="M6.6 6.6C3.6 8.4 2 12 2 12s3.5 7 10 7c1.1 0 2.1-.2 3-.5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>',
  edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"/></svg>',
  arrowLeft: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  arrowRight: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/></svg>',
  inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1Z"/></svg>',
  grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7.5V6a2 2 0 0 1 2-2h11"/><rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M16 12h2"/></svg>',
  trend: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 17 6-6 4 4 8-9"/><path d="M15 6h6v6"/></svg>',
  alert: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.3 3.9 2.5 18a2 2 0 0 0 1.8 3h15.4a2 2 0 0 0 1.8-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>',
  car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 14 1.7-5.2A2 2 0 0 1 7.6 7.5h8.8a2 2 0 0 1 1.9 1.3L20 14"/><path d="M3 14h18v4h-2.2"/><path d="M5.2 18H3v-4"/><circle cx="7.5" cy="18" r="1.5"/><circle cx="16.5" cy="18" r="1.5"/><path d="M9 18h6"/></svg>'
};

const MONTHS = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const numberFmt = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });

const COLUMN_WIDTHS_KEY = 'autocomp_project_column_widths_v1';
const CRITERIA_VISIBLE_KEY = 'autocomp_priority_criteria_visible_v1';
const COLUMN_MIN_WIDTH = 56;
const COLUMN_MAX_WIDTH = 900;
const COLUMN_DEFAULT_WIDTHS = {
  projectId: 64,
  project: 300,
  customers: 170,
  stage: 150,
  status: 140,
  capex: 105,
  npv: 100,
  irr: 70,
  payback: 105,
  pp719: 104,
  'crit-monopoly': 108,
  'crit-financing': 118,
  'crit-technology': 112,
  'crit-volgaTooling': 122,
  'crit-volgaPriority': 108,
  'priority-total': 128
};

const state = {
  projects: [],
  filters: { q: '', status: 'all', direction: 'all', stage: 'all' },
  activeTab: 'overview',
  scheduleEditing: false,
  currentProjectId: null,
  lastProjectId: null,
  editingId: null,
  overviewProjectId: null,
  riskProjectId: null,
  columnWidths: {},
  criteriaVisible: false,
  crmQuery: '',
  crmStatus: 'all'
};

const app = document.getElementById('app');
const dialog = document.getElementById('project-dialog');
const form = document.getElementById('project-form');
const overviewDialog = document.getElementById('overview-dialog');
const overviewForm = document.getElementById('overview-form');
const riskDialog = document.getElementById('risk-dialog');
const riskForm = document.getElementById('risk-form');
const mediaDrafts = { product: [] };
let riskDrafts = [];
let toastTimer = null;
let columnResizeTimer = null;

/* ---------- Utilities ---------- */

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function uid() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'p-' + Date.now() + '-' + Math.random().toString(16).slice(2);
}

function fmtNum(value) {
  const n = Number(value);
  return numberFmt.format(Number.isFinite(n) ? n : 0);
}

function fmtMoney(value) {
  return fmtNum(value) + ' млн ₽';
}

function fmtPercent(value) {
  return fmtNum(value) + '%';
}

function fmtDate(value) {
  if (!value) return '—';
  const date = new Date(String(value).slice(0, 10) + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return '—';
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function timestamp(value) {
  if (!value) return 0;
  const date = new Date(String(value).slice(0, 10) + 'T00:00:00');
  return Number.isNaN(date.getTime()) ? 0 : date.getTime();
}

function initials(name) {
  return String(name || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase() || '—';
}

function formatProjectNumber(number) {
  return String(Number(number) || 0).padStart(4, '0');
}

function statusPill(status) {
  const meta = STATUS_META[status] || STATUS_META['Черновик'];
  return `<span class="pill ${meta.class}">${esc(status)}</span>`;
}

function riskPill(level) {
  const meta = RISK_META[level] || RISK_META.medium;
  return `<span class="pill pill--plain ${meta.class}">Риск: ${meta.label.toLowerCase()}</span>`;
}

function priorityPill(level) {
  const meta = PRIORITY_META[level] || PRIORITY_META['Средний'];
  return `<span class="pill pill--plain ${meta.class}">Уровень: ${esc(String(level || 'Средний').toLowerCase())}</span>`;
}

/* ---------- Storage ---------- */

const storage = {
  get() {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
  },
  set(value) {
    try { localStorage.setItem(STORAGE_KEY, value); } catch { /* file:// or private mode */ }
  },
  remove() {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* no-op */ }
  }
};

function normalizeCustomer(value) {
  const normalized = String(value || '').trim().toLowerCase().replace(/ё/g, 'е');
  if (!normalized) return '';
  if (normalized.includes('автоваз')) return 'Автоваз';
  if (normalized.includes('haval') || normalized.includes('хавал')) return 'Хавал';
  if (normalized.includes('белджи')) return 'Белджи';
  if (normalized.includes('dft')) return 'DFT';
  if (normalized.includes('соллерс')) return 'Соллерс';
  if (normalized.includes('агр')) return 'АГР';
  if (normalized.includes('нла')) return 'НЛА';
  if (normalized.includes('нка')) return 'НКА';
  return '';
}

function normalizeCustomers(project) {
  const values = Array.isArray(project?.customers)
    ? project.customers
    : String(project?.customer || '').split(/[,+/]/);

  const customers = [];
  values.forEach((value) => {
    const customer = normalizeCustomer(value);
    if (customer && !customers.includes(customer)) customers.push(customer);
  });
  return customers;
}

function normalizeProductItems(project) {
  const rawItems = Array.isArray(project?.productItems) ? project.productItems : [];
  const items = rawItems.map((item) => {
    if (typeof item === 'string') return { image: item, caption: '' };
    return {
      image: typeof item?.image === 'string' ? item.image : '',
      caption: typeof item?.caption === 'string' ? item.caption : ''
    };
  }).filter((item) => item.image.startsWith('data:image/'));

  if (!items.length) {
    const legacyImages = Array.isArray(project?.productImages)
      ? project.productImages
      : (project?.productImage ? [project.productImage] : []);
    legacyImages
      .filter((image) => typeof image === 'string' && image.startsWith('data:image/'))
      .forEach((image, index) => {
        items.push({
          image,
          caption: index === 0 ? (project?.productDescription || '') : ''
        });
      });
  }

  return items.slice(0, 5);
}

function normalizePp719Score(project) {
  const value = Number(project?.pp719Score);
  if (Number.isFinite(value) && value >= 0) return Math.round(value);
  const seeded = SEED_PP719_SCORE[project?.id];
  return Number.isFinite(seeded) ? seeded : 0;
}

function normalizeStage(stage) {
  if (STAGES.includes(stage)) return stage;
  return LEGACY_STAGES[stage] || STAGES[0];
}

function normalizeEnterprise(project) {
  const current = String(project?.enterprise || '').trim();
  if (ENTERPRISES.includes(current)) return current;

  const seeded = SEED_ENTERPRISE[project?.id];
  if (seeded) return seeded;

  const oldSite = String(project?.site || '').toLowerCase();
  if (oldSite.includes('площадка №1')) return 'Шасси Системс';
  if (oldSite.includes('площадка №2')) return 'Пластимат';
  if (oldSite.includes('все площадки')) return 'ТТ';
  return '';
}

function normalizeProjectCriteria(project) {
  const stored = project && project.criteria && typeof project.criteria === 'object'
    ? project.criteria
    : null;
  const hasCurrentSchema = stored && ['monopoly', 'financing', 'volgaTooling', 'volgaPriority']
    .some((key) => Object.prototype.hasOwnProperty.call(stored, key));
  const source = hasCurrentSchema ? stored : (SEED_CRITERIA[project?.id] || {});
  const criteria = {};
  PRIORITY_CRITERIA.forEach((criterion) => {
    criteria[criterion.id] = Boolean(source[criterion.id]);
  });
  const stage = normalizeStage(project.stage);
  const storedMilestones = Array.isArray(project.milestones) ? project.milestones : [];
  const keepMilestones = Number(project.planVersion) >= 2 &&
    storedMilestones.length === STAGES.length &&
    storedMilestones.every((milestone) => milestone.title && milestone.date);

  const normalized = {
    ...project,
    stage,
    customers: normalizeCustomers(project),
    enterprise: normalizeEnterprise(project),
    productItems: normalizeProductItems(project),
    pp719Score: normalizePp719Score(project),
    planVersion: 2,
    milestones: keepMilestones
      ? storedMilestones.map((milestone) => ({ ...milestone }))
      : buildMilestones(project.startDate, project.endDate, stage, project.status),
    criteria
  };
  delete normalized.productImages;
  delete normalized.productDescription;
  delete normalized.productImage;
  return normalized;
}

function getPriorityScore(project) {
  return PRIORITY_CRITERIA.reduce((sum, criterion) => {
    return sum + (project?.criteria?.[criterion.id] ? criterion.weight : 0);
  }, 0);
}

function assignProjectNumbers(projects) {
  const result = projects.map((project) => ({ ...project }));
  const used = new Set();

  result.forEach((project) => {
    const number = Number(project.number);
    if (Number.isInteger(number) && number > 0 && !used.has(number)) {
      used.add(number);
    } else {
      project.number = 0;
    }
  });

  result.forEach((project) => {
    if (project.number) return;
    const seeded = SEED_NUMBER_BY_ID[project.id];
    if (seeded && !used.has(seeded)) {
      project.number = seeded;
      used.add(seeded);
      return;
    }
    let next = 1;
    while (used.has(next)) next += 1;
    project.number = next;
    used.add(next);
  });

  return result;
}

function loadProjects() {
  const raw = storage.get();
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        return assignProjectNumbers(parsed.map(normalizeProjectCriteria));
      }
    } catch { /* fall through to seed */ }
  }
  const seed = assignProjectNumbers(deepClone(SEED_PROJECTS).map(normalizeProjectCriteria));
  storage.set(JSON.stringify(seed));
  return seed;
}

function saveProjects() {
  storage.set(JSON.stringify(state.projects));
}

function loadColumnWidths() {
  try {
    const raw = localStorage.getItem(COLUMN_WIDTHS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const widths = {};
    Object.entries(parsed).forEach(([column, value]) => {
      const width = Number(value);
      if (Object.prototype.hasOwnProperty.call(COLUMN_DEFAULT_WIDTHS, column) &&
          Number.isFinite(width) &&
          width >= COLUMN_MIN_WIDTH &&
          width <= COLUMN_MAX_WIDTH) {
        widths[column] = Math.round(width);
      }
    });
    return widths;
  } catch {
    return {};
  }
}

function saveColumnWidths() {
  try {
    localStorage.setItem(COLUMN_WIDTHS_KEY, JSON.stringify(state.columnWidths));
  } catch {
    /* localStorage may be unavailable for file:// origins */
  }
}

function loadCriteriaVisible() {
  try {
    return localStorage.getItem(CRITERIA_VISIBLE_KEY) === 'true';
  } catch {
    return false;
  }
}

function saveCriteriaVisible() {
  try {
    localStorage.setItem(CRITERIA_VISIBLE_KEY, state.criteriaVisible ? 'true' : 'false');
  } catch {
    /* localStorage may be unavailable for file:// origins */
  }
}

/* ---------- Calculations ---------- */

function isActive(project) {
  return !['Завершён', 'Отклонён'].includes(project.status);
}

function needsAttention(project) {
  if (!isActive(project)) return false;
  if (project.status === 'Приостановлен' || project.riskLevel === 'high') return true;
  return project.status === 'В работе' && timestamp(project.endDate) > 0 && timestamp(project.endDate) < Date.now();
}

function computeKpis() {
  const active = state.projects.filter(isActive);
  return {
    count: active.length,
    total: state.projects.length,
    capex: active.reduce((sum, p) => sum + (Number(p.budget) || 0), 0),
    npv: active.reduce((sum, p) => sum + (Number(p.npv) || 0), 0),
    attention: active.filter(needsAttention).length
  };
}

function filteredProjects() {
  const q = state.filters.q.trim().toLowerCase();
  return state.projects
    .slice()
    .sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0))
    .filter((p) => {
      if (state.filters.status !== 'all' && p.status !== state.filters.status) return false;
      if (state.filters.direction !== 'all' && p.direction !== state.filters.direction) return false;
      if (state.filters.stage !== 'all' && p.stage !== state.filters.stage) return false;
      if (!q) return true;
      return [formatProjectNumber(p.number), p.name, p.code, p.owner, (p.customers || []).join(' '), p.enterprise, p.goal]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
}

function projectSpentPercent(project) {
  const budget = Number(project.budget) || 0;
  if (!budget) return 0;
  return Math.max(0, Math.min(100, Math.round(((Number(project.spent) || 0) / budget) * 100)));
}

function projectPi(project) {
  const budget = Number(project.budget) || 0;
  if (!budget) return 0;
  return (Number(project.npv) || 0) / budget + 1;
}

function nextMilestone(project) {
  return (project.milestones || [])
    .filter((m) => m.status !== 'Выполнено')
    .slice()
    .sort((a, b) => timestamp(a.date) - timestamp(b.date))[0] || null;
}

/* ---------- Header / footer ---------- */

function header(active) {
  return `
    <header class="topbar${active === 'registry' || active === 'crm' ? ' topbar--wide' : ''}">
      <div class="topbar__inner">
        <button class="brand" type="button" data-action="nav-registry" aria-label="На главную">
          <span class="brand__mark">${ICONS.logo}</span>
          <span>
            <span class="brand__name">ТОЧНЫЕ АВТОКОМПОНЕНТЫ</span>
            <span class="brand__sub">Инвестиционный офис</span>
          </span>
        </button>
        <nav class="topnav" aria-label="Основная навигация">
          <button type="button" class="nav-link ${active === 'registry' ? 'is-active' : ''}" data-action="nav-registry">Реестр проектов</button>
          <button type="button" class="nav-link ${active === 'card' ? 'is-active' : ''}" data-action="nav-card">Карточка проекта</button>
          <button type="button" class="nav-link ${active === 'crm' ? 'is-active' : ''}" data-action="nav-crm">CRM</button>
          <button type="button" class="nav-link ${active === 'dictionaries' ? 'is-active' : ''}" data-action="nav-dictionaries">Справочники</button>
        </nav>
        <div class="user">
          <span class="user__avatar">АС</span>
          <span>
            <span class="user__name">Алексей Смирнов</span>
            <span class="user__role">Директор по развитию</span>
          </span>
        </div>
      </div>
    </header>`;
}

function footer() {
  return `
    <footer class="footer">
      <span>Демо-прототип · данные хранятся локально в браузере</span>
      <button type="button" class="link-btn" data-action="reset-demo">Сбросить демо-данные</button>
    </footer>`;
}

/* ---------- Registry ---------- */

function optionsHtml(items, selected, placeholder) {
  const head = placeholder ? `<option value="">${esc(placeholder)}</option>` : '';
  return head + items.map((item) => {
    const value = typeof item === 'string' ? item : item.value;
    const label = typeof item === 'string' ? item : item.label;
    return `<option value="${esc(value)}" ${value === selected ? 'selected' : ''}>${esc(label)}</option>`;
  }).join('');
}

function columnResizer(column, label) {
  return `<span class="col-resizer" data-resize-col="${column}" role="separator" aria-orientation="vertical" tabindex="0" aria-label="Изменить ширину столбца «${esc(label)}»" title="Потяните, чтобы изменить ширину. Двойной клик — сбросить."></span>`;
}

function criteriaToggleHtml() {
  const visible = state.criteriaVisible;
  return `
    <button type="button" class="btn btn--ghost btn--small criteria-toggle" data-action="toggle-criteria-columns" aria-pressed="${visible}" title="${visible ? 'Скрыть колонки критериев' : 'Показать колонки критериев'}">
      ${visible ? ICONS.eyeOff : ICONS.eye}
      <span>${visible ? 'Скрыть критерии' : 'Показать критерии'}</span>
    </button>`;
}

function renderRegistry() {
  const kpi = computeKpis();
  const attentionLabel = kpi.attention === 0 ? 'рисков не выявлено' : 'приостановлены или высокий риск';

  app.innerHTML = `
    ${header('registry')}
    <main class="page page--wide">
      <div class="page-head">
        <div>
          <h1>Реестр инвестиционных проектов</h1>
          <p class="page-head__sub">Единая точка контроля по проектам развития производства автокомпонентов: экономика, этапы, сроки и ответственные.</p>
        </div>
        <button type="button" class="btn btn--primary" data-action="new-project">${ICONS.plus}Новый проект</button>
      </div>

      <section class="kpi-grid" aria-label="Сводные показатели портфеля">
        <article class="kpi">
          <div class="kpi__top">
            <span class="kpi__label">Активные проекты</span>
            <span class="kpi__icon">${ICONS.grid}</span>
          </div>
          <div class="kpi__value">${kpi.count}</div>
          <div class="kpi__sub">из ${kpi.total} проектов в реестре</div>
        </article>
        <article class="kpi kpi--blue">
          <div class="kpi__top">
            <span class="kpi__label">CAPEX портфеля</span>
            <span class="kpi__icon">${ICONS.wallet}</span>
          </div>
          <div class="kpi__value">${fmtMoney(kpi.capex)}</div>
          <div class="kpi__sub">по активным проектам</div>
        </article>
        <article class="kpi kpi--green">
          <div class="kpi__top">
            <span class="kpi__label">Суммарный NPV</span>
            <span class="kpi__icon">${ICONS.trend}</span>
          </div>
          <div class="kpi__value">${fmtMoney(kpi.npv)}</div>
          <div class="kpi__sub">прогноз по активным проектам</div>
        </article>
        <article class="kpi kpi--amber">
          <div class="kpi__top">
            <span class="kpi__label">Требуют внимания</span>
            <span class="kpi__icon">${ICONS.alert}</span>
          </div>
          <div class="kpi__value">${kpi.attention}</div>
          <div class="kpi__sub">${attentionLabel}</div>
        </article>
      </section>

      <section class="panel" aria-label="Проекты">
        <div class="toolbar">
          <div class="search">
            ${ICONS.search}
            <input id="registry-search" type="search" placeholder="Поиск по названию, коду, заказчику…" value="${esc(state.filters.q)}" aria-label="Поиск проектов">
          </div>
          <select class="select" data-filter="status" aria-label="Фильтр по статусу проекта">
            ${optionsHtml(STATUSES, state.filters.status, 'Все статусы')}
          </select>
          <select class="select" data-filter="direction" aria-label="Фильтр по направлению">
            ${optionsHtml(DIRECTIONS, state.filters.direction, 'Все направления')}
          </select>
          <select class="select" data-filter="stage" aria-label="Фильтр по этапу инвестпроекта">
            ${optionsHtml(STAGES, state.filters.stage, 'Все этапы')}
          </select>
          <div class="toolbar__spacer"></div>
          ${criteriaToggleHtml()}
          <button type="button" class="btn btn--ghost btn--small" data-action="reset-filters">Сбросить</button>
        </div>

        <div class="table-wrap">
          <table class="projects-table">
            <thead>
              <tr>
                <th class="project-id-col" data-col="projectId">ID${columnResizer('projectId', 'ID проекта')}</th>
                <th data-col="project">Проект${columnResizer('project', 'Проект')}</th>
                <th class="customer-col" data-col="customers">Заказчик${columnResizer('customers', 'Заказчик')}</th>
                <th class="stage-col" data-col="stage">Этап инвестпроекта${columnResizer('stage', 'Этап инвестпроекта')}</th>
                <th class="status-col" data-col="status">Статус проекта${columnResizer('status', 'Статус проекта')}</th>
                <th class="num" data-col="capex">CAPEX, млн ₽${columnResizer('capex', 'CAPEX')}</th>
                <th class="num" data-col="npv">NPV, млн ₽${columnResizer('npv', 'NPV')}</th>
                <th class="num" data-col="irr">IRR${columnResizer('irr', 'IRR')}</th>
                <th class="num payback-col" data-col="payback">Окупаемость${columnResizer('payback', 'Окупаемость')}</th>
                <th class="num pp719-col" data-col="pp719">Баллы ПП 719${columnResizer('pp719', 'Баллы ПП 719')}</th>
                ${PRIORITY_CRITERIA.map((criterion, index) => `
                  <th class="criterion-col${index === 0 ? ' criteria-first' : ''}" data-col="crit-${criterion.id}" title="${esc(criterion.label)} — ${criterion.weight}%">
                    <span class="criterion-head">
                      <span>${esc(criterion.shortLabel)}</span>
                      <em>${criterion.weight}%</em>
                    </span>
                    ${columnResizer(`crit-${criterion.id}`, criterion.label)}
                  </th>`).join('')}
                <th class="priority-total-col" data-col="priority-total">Итоговый приоритет${columnResizer('priority-total', 'Итоговый приоритет')}</th>
                <th class="action-col"><span class="sr-only">Действия</span></th>
              </tr>
            </thead>
            <tbody id="registry-rows"></tbody>
          </table>
        </div>

        <div class="table-foot">
          <span id="registry-count"></span>
          <span class="table-foot__right">
            <span id="registry-capex"></span>
            <button type="button" class="link-btn" id="reset-columns" data-action="reset-columns" hidden>Сбросить ширины</button>
          </span>
        </div>
      </section>

      <div class="table-scrollbar" id="table-scrollbar" aria-hidden="true" hidden>
        <div class="table-scrollbar__track" id="table-scrollbar-track"></div>
      </div>

      ${footer()}
    </main>`;

  renderRows();
  initTableScrollbar();
}

function rowHtml(p) {
  const npv = Number(p.npv) || 0;
  const score = getPriorityScore(p);
  return `
    <tr data-project-id="${esc(p.id)}" tabindex="0" aria-label="Открыть проект ${esc(p.name)}">
      <td class="project-id-cell" data-col="projectId">${formatProjectNumber(p.number)}</td>
      <td data-col="project">
        <div class="project-cell">
          <div class="project-name">
            ${p.riskLevel === 'high' ? '<span class="risk-dot" title="Высокий уровень риска"></span>' : ''}
            <span>${esc(p.name)}</span>
          </div>
          <div class="project-code">${esc(p.code)}${p.enterprise ? ` <span>· ${esc(p.enterprise)}</span>` : ''}</div>
        </div>
      </td>
      <td class="customer-col" data-col="customers">${esc((p.customers || []).join(', ') || '—')}</td>
      <td class="stage-col" data-col="stage"><span class="stage-pill">${esc(p.stage)}</span></td>
      <td data-col="status">${statusPill(p.status)}</td>
      <td class="num money money--strong" data-col="capex">${fmtNum(p.budget)}</td>
      <td class="num money ${npv < 0 ? 'money--negative' : 'money--positive'}" data-col="npv">${fmtNum(p.npv)}</td>
      <td class="num irr" data-col="irr">${fmtPercent(p.irr)}</td>
      <td class="num muted payback-col" data-col="payback">${p.payback ? p.payback + ' мес.' : '—'}</td>
      <td class="num pp719-col" data-col="pp719">${fmtNum(p.pp719Score || 0)}</td>
      ${PRIORITY_CRITERIA.map((criterion) => {
        const yes = Boolean(p.criteria?.[criterion.id]);
        return `
          <td class="criterion-cell${yes ? ' is-on' : ''}" data-col="crit-${criterion.id}" title="${esc(criterion.label)}: ${yes ? `да, +${criterion.weight}%` : 'нет'}">
            ${yes
              ? `<span class="criterion-yes">${ICONS.check}<span>${criterion.weight}%</span></span>`
              : '<span class="sr-only">Нет</span>'}
          </td>`;
      }).join('')}
      <td class="priority-total-cell" data-col="priority-total"><span>${score}%</span></td>
      <td class="action-col">
        <button type="button" class="icon-btn" data-edit-id="${esc(p.id)}" title="Редактировать проект" aria-label="Редактировать ${esc(p.name)}">${ICONS.edit}</button>
      </td>
    </tr>`;
}

function renderRows() {
  const rows = document.getElementById('registry-rows');
  if (!rows) return;
  const list = filteredProjects();
  const capex = list.reduce((sum, p) => sum + (Number(p.budget) || 0), 0);

  rows.innerHTML = list.length
    ? list.map(rowHtml).join('')
    : `<tr class="empty-row"><td colspan="16">
        <div class="empty">
          <div class="empty__title">Ничего не найдено</div>
          <div class="empty__sub">Измените поисковый запрос или фильтры. Или создайте новый проект.</div>
          <button type="button" class="btn btn--primary btn--small" data-action="new-project">${ICONS.plus}Новый проект</button>
        </div>
      </td></tr>`;

  const countEl = document.getElementById('registry-count');
  if (countEl) countEl.innerHTML = `Показано <b>${list.length}</b> из <b>${state.projects.length}</b>`;

  const capexEl = document.getElementById('registry-capex');
  if (capexEl) capexEl.innerHTML = `CAPEX по выборке: <b>${fmtMoney(capex)}</b>`;

  applyColumnWidths();
  applyCriterionVisibility();
  updateTableScrollbar();
}

/* ---------- Table scrollbars ---------- */

function updateTableScrollbar() {
  const scrollbar = document.getElementById('table-scrollbar');
  const track = document.getElementById('table-scrollbar-track');
  const tableWrap = document.querySelector('.table-wrap');

  if (!scrollbar || !track || !tableWrap) {
    document.body.classList.remove('has-table-scrollbar');
    return;
  }

  const hasOverflow = tableWrap.scrollWidth > tableWrap.clientWidth + 1;
  scrollbar.hidden = !hasOverflow;
  document.body.classList.toggle('has-table-scrollbar', hasOverflow);
  if (!hasOverflow) return;

  const rect = tableWrap.getBoundingClientRect();
  scrollbar.style.left = `${Math.round(rect.left)}px`;
  scrollbar.style.width = `${Math.round(rect.width)}px`;
  track.style.width = `${tableWrap.scrollWidth}px`;
  scrollbar.scrollLeft = tableWrap.scrollLeft;
}

function initTableScrollbar() {
  const scrollbar = document.getElementById('table-scrollbar');
  const tableWrap = document.querySelector('.table-wrap');
  if (!scrollbar || !tableWrap) return;

  let syncing = false;

  scrollbar.addEventListener('scroll', () => {
    if (syncing) return;
    syncing = true;
    tableWrap.scrollLeft = scrollbar.scrollLeft;
    requestAnimationFrame(() => { syncing = false; });
  });

  tableWrap.addEventListener('scroll', () => {
    if (syncing) return;
    syncing = true;
    scrollbar.scrollLeft = tableWrap.scrollLeft;
    requestAnimationFrame(() => { syncing = false; });
  });

  updateTableScrollbar();
}

/* ---------- Column resizing ---------- */

function applyColumnWidths() {
  const table = document.querySelector('.projects-table');
  if (!table) return;

  if (Object.keys(state.columnWidths).length > 0) {
    let added = false;
    table.querySelectorAll('thead th[data-col]').forEach((th) => {
      const column = th.dataset.col;
      if (state.columnWidths[column]) return;
      const measured = table.classList.contains('is-column-resized') ? 0 : th.getBoundingClientRect().width;
      state.columnWidths[column] = Math.round(measured > 0 ? measured : (COLUMN_DEFAULT_WIDTHS[column] || 120));
      added = true;
    });
    if (added) saveColumnWidths();
  }

  const hasWidths = Object.keys(state.columnWidths).length > 0;
  table.classList.toggle('is-column-resized', hasWidths);

  table.querySelectorAll('[data-col]').forEach((cell) => {
    const width = state.columnWidths[cell.dataset.col];
    cell.style.width = width ? `${width}px` : '';
  });

  table.querySelectorAll('thead th[data-col]').forEach((th) => {
    const handle = th.querySelector('.col-resizer');
    if (!handle) return;
    const width = state.columnWidths[th.dataset.col];
    if (width) handle.setAttribute('aria-valuenow', String(width));
    else handle.removeAttribute('aria-valuenow');
  });

  const resetButton = document.getElementById('reset-columns');
  if (resetButton) resetButton.hidden = !hasWidths;

  syncTableMinWidth(table);
  updateTableScrollbar();
}

function applyCriterionVisibility() {
  const table = document.querySelector('.projects-table');

  if (table) {
    table.querySelectorAll('[data-col^="crit-"]').forEach((cell) => {
      cell.style.display = state.criteriaVisible ? '' : 'none';
    });
  }

  updateCriteriaToggleButton();
  syncTableMinWidth(table);
  updateTableScrollbar();
}

function updateCriteriaToggleButton() {
  const button = document.querySelector('[data-action="toggle-criteria-columns"]');
  if (!button) return;
  const visible = state.criteriaVisible;
  button.innerHTML = `${visible ? ICONS.eyeOff : ICONS.eye}<span>${visible ? 'Скрыть критерии' : 'Показать критерии'}</span>`;
  button.setAttribute('aria-pressed', String(visible));
  button.setAttribute('title', visible ? 'Скрыть колонки критериев' : 'Показать колонки критериев');
}

function toggleCriteriaColumns() {
  state.criteriaVisible = !state.criteriaVisible;
  applyCriterionVisibility();
  saveCriteriaVisible();
}

function syncTableMinWidth(table = document.querySelector('.projects-table')) {
  if (!table) return;
  if (!table.classList.contains('is-column-resized')) {
    table.style.minWidth = '';
    return;
  }

  let total = 0;
  table.querySelectorAll('thead th').forEach((th) => {
    if (th.offsetParent === null) return;
    const saved = th.dataset.col ? state.columnWidths[th.dataset.col] : 0;
    total += saved || th.getBoundingClientRect().width;
  });
  table.style.minWidth = total > 0 ? `${Math.ceil(total)}px` : '';
}

function initializeColumnWidths(table) {
  if (!table || table.classList.contains('is-column-resized')) return;

  table.querySelectorAll('thead th[data-col]').forEach((th) => {
    const column = th.dataset.col;
    const measured = th.offsetParent !== null ? Math.round(th.getBoundingClientRect().width) : 0;
    const width = measured || COLUMN_DEFAULT_WIDTHS[column] || 120;
    if (width >= COLUMN_MIN_WIDTH) state.columnWidths[column] = width;
  });

  applyColumnWidths();
  saveColumnWidths();
}

function setColumnWidth(column, width, table) {
  if (!table || !column) return;
  const next = Math.max(COLUMN_MIN_WIDTH, Math.min(COLUMN_MAX_WIDTH, Math.round(width)));
  state.columnWidths[column] = next;
  table.querySelectorAll(`[data-col="${column}"]`).forEach((cell) => {
    cell.style.width = `${next}px`;
  });
  const handle = table.querySelector(`.col-resizer[data-resize-col="${column}"]`);
  if (handle) handle.setAttribute('aria-valuenow', String(next));
  syncTableMinWidth(table);
  updateTableScrollbar();
}

function resetColumnWidth(column) {
  if (!column) return;
  state.columnWidths[column] = COLUMN_DEFAULT_WIDTHS[column] || 120;
  applyColumnWidths();
  saveColumnWidths();
  showToast('Ширина столбца сброшена');
}

function resetAllColumnWidths() {
  state.columnWidths = {};
  applyColumnWidths();
  saveColumnWidths();
  showToast('Ширины столбцов сброшены');
}

function startColumnResize(event, handle) {
  if (event.button !== undefined && event.button !== 0) return;
  const table = handle.closest('table');
  const th = handle.closest('th');
  const column = handle.dataset.resizeCol;
  if (!table || !th || !column) return;

  event.preventDefault();
  initializeColumnWidths(table);

  const startX = event.clientX;
  const startWidth = th.getBoundingClientRect().width;
  const pointerId = event.pointerId;
  document.body.classList.add('is-column-resizing');
  table.classList.add('is-resizing-columns');

  try { handle.setPointerCapture(pointerId); } catch { /* pointer capture is best-effort */ }

  const onMove = (moveEvent) => {
    if (moveEvent.pointerId !== pointerId) return;
    setColumnWidth(column, startWidth + moveEvent.clientX - startX, table);
  };

  const finish = (upEvent) => {
    if (upEvent && upEvent.pointerId !== undefined && upEvent.pointerId !== pointerId) return;
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', finish);
    window.removeEventListener('pointercancel', finish);
    try {
      if (handle.hasPointerCapture(pointerId)) handle.releasePointerCapture(pointerId);
    } catch { /* no-op */ }
    document.body.classList.remove('is-column-resizing');
    table.classList.remove('is-resizing-columns');
    saveColumnWidths();
    syncTableMinWidth(table);
  };

  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', finish);
  window.addEventListener('pointercancel', finish);
}

/* ---------- Project card ---------- */

function renderCard(project) {
  document.body.classList.remove('has-table-scrollbar');
  const spentPct = projectSpentPercent(project);
  const remaining = Math.max((Number(project.budget) || 0) - (Number(project.spent) || 0), 0);
  const milestones = project.milestones || [];
  const risks = project.risks || [];
  const doneMilestones = milestones.filter((m) => m.status === 'Выполнено').length;

  const tabs = [
    { id: 'overview', label: 'Обзор' },
    { id: 'economics', label: 'Экономика' },
    { id: 'schedule', label: 'План-график', count: milestones.length },
    { id: 'risks', label: 'Риски', count: risks.length }
  ];

  app.innerHTML = `
    ${header('card')}
    <main class="page">
      <a class="back-link" href="#/projects">${ICONS.arrowLeft}Реестр инвестиционных проектов</a>

      <section class="hero">
        <div class="hero__top">
          <div>
            <div class="hero__code">${esc(project.code)}${project.enterprise ? `<span>· ${esc(project.enterprise)}</span>` : ''}</div>
            <h1>${esc(project.name)}</h1>
            <p class="hero__goal">${esc(project.goal || 'Цель проекта пока не описана.')}</p>
            <div class="badges">
              ${statusPill(project.status)}
              ${priorityPill(project.priority)}
              ${riskPill(project.riskLevel)}
            </div>
          </div>
          <div class="hero__actions">
            <button type="button" class="btn btn--primary" data-edit-id="${esc(project.id)}">${ICONS.edit}Редактировать</button>
          </div>
        </div>

        <div class="hero__meta">
          <div><div class="meta__label">Этап инвестпроекта</div><div class="meta__value">${esc(project.stage)}</div></div>
          <div><div class="meta__label">Куратор</div><div class="meta__value">${esc(project.owner)}</div></div>
          <div><div class="meta__label">Заказчики</div><div class="meta__value">${esc((project.customers || []).join(', ') || '—')}</div></div>
          <div><div class="meta__label">Предприятие ПАК</div><div class="meta__value">${esc(project.enterprise || '—')}</div></div>
          <div><div class="meta__label">Финансирование</div><div class="meta__value">${esc(project.funding || '—')}</div></div>
          <div><div class="meta__label">Обновлён</div><div class="meta__value">${fmtDate(project.updatedAt)}</div></div>
        </div>
      </section>

      <section class="metric-grid" aria-label="Ключевые показатели проекта">
        <div class="metric">
          <div class="metric__label">CAPEX</div>
          <div class="metric__value">${fmtNum(project.budget)} <small>млн ₽</small></div>
          <div class="metric__hint">инвестиционный бюджет</div>
        </div>
        <div class="metric">
          <div class="metric__label">Освоено</div>
          <div class="metric__value">${spentPct}%</div>
          <div class="metric__hint">${fmtMoney(project.spent)}</div>
        </div>
        <div class="metric">
          <div class="metric__label">NPV</div>
          <div class="metric__value ${Number(project.npv) < 0 ? 'metric__value--red' : 'metric__value--green'}">${fmtNum(project.npv)} <small>млн ₽</small></div>
          <div class="metric__hint">чистая приведённая стоимость</div>
        </div>
        <div class="metric">
          <div class="metric__label">IRR</div>
          <div class="metric__value">${fmtPercent(project.irr)}</div>
          <div class="metric__hint">внутренняя норма доходности</div>
        </div>
        <div class="metric">
          <div class="metric__label">Окупаемость</div>
          <div class="metric__value">${project.payback || '—'} <small>мес.</small></div>
          <div class="metric__hint">простой срок</div>
        </div>
        <div class="metric">
          <div class="metric__label">Годовой эффект</div>
          <div class="metric__value">${fmtNum(project.effect)} <small>млн ₽</small></div>
          <div class="metric__hint">после выхода на мощность</div>
        </div>
      </section>

      ${priorityCriteriaBlock(project)}

      <div class="tabs" role="tablist" aria-label="Разделы карточки проекта">
        ${tabs.map((tab) => `
          <button type="button" class="tab ${state.activeTab === tab.id ? 'is-active' : ''}" role="tab" aria-selected="${state.activeTab === tab.id}" data-tab="${tab.id}">
            ${tab.label}${typeof tab.count === 'number' ? `<span class="tab__count">${tab.count}</span>` : ''}
          </button>`).join('')}
      </div>
      <div class="tab-panel" id="tab-panel" role="tabpanel">
        ${tabContent(project, state.activeTab, { spentPct, remaining, doneMilestones })}
      </div>

      ${footer()}
    </main>`;
}

function tabContent(project, tab, calc) {
  if (tab === 'economics') return economicsTab(project, calc);
  if (tab === 'schedule') return scheduleTab(project, calc);
  if (tab === 'risks') return risksTab(project);
  return overviewTab(project, calc);
}

function priorityCriteriaBlock(project) {
  const score = getPriorityScore(project);
  return `
    <section class="priority-block" aria-label="Критерии приоритезации">
      <div class="priority-block__head">
        <div>
          <p class="eyebrow">Приоритезация</p>
          <h2>Критерии приоритезации</h2>
          <p class="priority-block__sub">Сумма весов критериев, отмеченных «Да».</p>
        </div>
        <div class="priority-block__score">
          <span>Итоговый приоритет</span>
          <strong>${score}%</strong>
          <small>из 100%</small>
        </div>
      </div>
      <div class="priority-progress"><span style="width:${score}%"></span></div>
      <div class="priority-criteria-list">
        ${PRIORITY_CRITERIA.map((criterion) => {
          const yes = Boolean(project.criteria?.[criterion.id]);
          return `
            <div class="priority-criterion${yes ? ' is-on' : ''}" title="${esc(criterion.description)}">
              <span class="priority-criterion__check">${yes ? ICONS.check : ''}</span>
              <span class="priority-criterion__name">${esc(criterion.label)}</span>
              <span class="priority-criterion__value">${yes ? `+${criterion.weight}%` : ''}</span>
              <span class="sr-only">${yes ? 'Да' : 'Нет'}</span>
            </div>`;
        }).join('')}
      </div>
    </section>`;
}

function customerLogosBlock(project) {
  const customers = project.customers || [];

  return `
    <section class="overview-section customer-logos-block" aria-label="Логотипы заказчиков">
      <div class="customer-logos-head">
        <div>
          <h2>Заказчики</h2>
        </div>
      </div>
      ${customers.length ? `
        <div class="customer-logo-grid">
          ${customers.map((customer) => {
            const logo = CUSTOMER_LOGOS[customer];
            return `
              <div class="customer-logo-card">
                <div class="customer-logo-card__image">
                  ${logo
                    ? `<img src="${esc(logo)}" alt="Логотип ${esc(customer)}" loading="lazy">`
                    : `<span class="customer-logo-card__fallback">${esc(initials(customer))}</span>`}
                </div>
                <span class="customer-logo-card__name">${esc(customer)}</span>
              </div>`;
          }).join('')}
        </div>` : `
        <div class="customer-logos-empty">Заказчики не выбраны</div>`}
    </section>`;
}

function productSection(project) {
  const items = project.productItems || [];

  return `
    <section class="overview-section media-section">
      <h2>Продукт</h2>
      ${items.length ? `
        <div class="media-gallery">
          ${items.map((item, index) => `
            <figure class="media-gallery__item">
              <div class="media-gallery__image">
                <img src="${esc(item.image)}" alt="Продукт: изображение ${index + 1}" loading="lazy">
              </div>
              <figcaption class="media-gallery__caption${item.caption ? '' : ' is-empty'}">${esc(item.caption || 'Без подписи')}</figcaption>
            </figure>`).join('')}
        </div>` : `
        <div class="media-placeholder">
          <span class="media-placeholder__icon">${ICONS.car}</span>
          <strong>Изображения не добавлены</strong>
          <p>Изображения продукта добавляются через кнопку «Редактировать обзор».</p>
        </div>`}
    </section>`;
}

function overviewTab(project, calc) {
  const next = nextMilestone(project);
  const risk = RISK_META[project.riskLevel] || RISK_META.medium;

  const facts = [
    ['Направление', esc(project.direction)],
    ['Этап инвестпроекта', esc(project.stage)],
    ['Уровень приоритета', `<span class="pill pill--plain ${(PRIORITY_META[project.priority] || PRIORITY_META['Средний']).class}">${esc(project.priority)}</span>`],
    ['Уровень риска', `<span class="pill pill--plain ${risk.class}">${risk.label}</span>`],
    ['Баллы по ПП 719', fmtNum(project.pp719Score || 0)],
    ['Заказчики', esc((project.customers || []).join(', ') || '—')],
    ['Предприятие ПАК', esc(project.enterprise || '—')],
    ['Финансирование', esc(project.funding || '—')],
    ['Период', `${fmtDate(project.startDate)} — ${fmtDate(project.endDate)}`]
  ];

  return `
    <div class="overview-actions">
      <button type="button" class="btn btn--ghost btn--small" data-action="edit-overview" data-edit-id="${esc(project.id)}" data-overview-section="about">${ICONS.edit}Редактировать обзор</button>
    </div>
    <div class="content-grid">
      <div class="overview-sections">
        <section class="overview-section">
          <h2>О проекте</h2>
          <p>${esc(project.description || 'Описание проекта пока не заполнено. Добавьте состав работ, мощности и ключевые условия реализации.')}</p>
          <h3>Цель проекта</h3>
          <p>${esc(project.goal || 'Цель проекта пока не сформулирована.')}</p>
        </section>

        ${productSection(project)}
        ${customerLogosBlock(project)}
      </div>

      <aside>
        <div class="side-card">
          <h3>Ближайшая веха</h3>
          ${next ? `
            <div class="next-milestone__date">${ICONS.calendar}${fmtDate(next.date)}</div>
            <div class="next-milestone__title">${esc(next.title)}</div>
            <div style="margin-top:9px">${statusPill(next.status)}</div>
          ` : '<div class="next-milestone__empty">Все вехи выполнены либо ещё не добавлены.</div>'}
        </div>

        <div class="side-card">
          <h3>Паспорт проекта</h3>
          <dl class="facts">
            ${facts.map(([label, value]) => `<div class="fact"><dt>${label}</dt><dd>${value}</dd></div>`).join('')}
          </dl>
        </div>
      </aside>
    </div>`;
}

function economicsTab(project, calc) {
  const pi = projectPi(project);
  const rows = [
    ['NPV', fmtMoney(project.npv)],
    ['IRR', fmtPercent(project.irr)],
    ['Индекс доходности (PI)', fmtNum(pi) + '×'],
    ['Простой срок окупаемости', project.payback ? project.payback + ' мес.' : '—'],
    ['Годовой экономический эффект', fmtMoney(project.effect)],
    ['Остаток бюджета к освоению', fmtMoney(calc.remaining)]
  ];

  return `
    <div class="content-block">
      <h2>Экономика проекта</h2>
    </div>

    <div class="econ-grid">
      <article class="econ-card">
        <div class="econ-card__label">CAPEX</div>
        <div class="econ-card__value">${fmtMoney(project.budget)}</div>
        <div class="econ-card__hint">инвестиционный бюджет</div>
      </article>
      <article class="econ-card">
        <div class="econ-card__label">Освоено</div>
        <div class="econ-card__value">${fmtMoney(project.spent)}</div>
        <div class="econ-card__hint">${calc.spentPct}% бюджета</div>
      </article>
      <article class="econ-card">
        <div class="econ-card__label">Остаток</div>
        <div class="econ-card__value">${fmtMoney(calc.remaining)}</div>
        <div class="econ-card__hint">к освоению</div>
      </article>
      <article class="econ-card">
        <div class="econ-card__label">Годовой эффект</div>
        <div class="econ-card__value">${fmtMoney(project.effect)}</div>
        <div class="econ-card__hint">после выхода на мощность</div>
      </article>
    </div>

    <div class="progress-card">
      <div class="progress-card__top"><span>Освоение бюджета</span><b>${calc.spentPct}%</b></div>
      <div class="progress"><span style="width:${calc.spentPct}%"></span></div>
      <div class="progress-card__meta"><span>${fmtMoney(project.spent)} освоено</span><span>${fmtMoney(project.budget)} всего</span></div>
    </div>

    <table class="econ-table">
      <tbody>
        ${rows.map(([label, value]) => `<tr><th>${label}</th><td>${value}</td></tr>`).join('')}
      </tbody>
    </table>

    <div class="note">
      <span>ⓘ</span>
      <span>Показатели приведены по методике компании. NPV рассчитан при ставке дисконтирования 15%; PI = (NPV + CAPEX) / CAPEX.</span>
    </div>`;
}

function scheduleTab(project, calc) {
  const milestones = project.milestones || [];
  if (!milestones.length) {
    return `
      <div class="content-block"><h2>План-график</h2></div>
      <div class="empty">
        <div class="empty__title">Вехи пока не добавлены</div>
        <div class="empty__sub">План-график будет детализирован на стадии оценки проекта.</div>
      </div>`;
  }

  const editing = state.scheduleEditing;

  return `
    <div class="schedule-head">
      <div>
        <h2>План-график</h2>
        <p class="schedule-sub">Выполнено ${calc.doneMilestones} из ${milestones.length} вех.</p>
      </div>
      <div class="schedule-actions">
        ${editing
          ? `<button type="button" class="btn btn--ghost btn--small" data-action="cancel-schedule">Отмена</button>
             <button type="button" class="btn btn--primary btn--small" data-action="save-schedule">Сохранить даты</button>`
          : `<button type="button" class="btn btn--ghost btn--small" data-action="edit-schedule">${ICONS.edit}Изменить даты</button>`}
      </div>
    </div>
    ${editing ? '<p class="schedule-hint">Укажите даты вех в хронологическом порядке.</p>' : ''}
    <ol class="timeline" style="margin-top:18px">
      ${milestones.map((m, index) => {
        const meta = MILESTONE_META[m.status] || MILESTONE_META['Предстоит'];
        return `
          <li class="timeline-item timeline-item--${meta.marker}">
            <span class="timeline-marker" aria-hidden="true"></span>
            <div>
              <div class="timeline__top">
                <h3 class="timeline__title">${esc(m.title)}</h3>
                <span class="pill ${meta.class}">${esc(m.status)}</span>
              </div>
              ${editing
                ? `<input type="date" class="schedule-date-input" data-milestone-date="${index}" value="${esc(m.date)}" aria-label="Дата вехи «${esc(m.title)}»">`
                : `<p class="timeline__date">${fmtDate(m.date)}</p>`}
            </div>
          </li>`;
      }).join('')}
    </ol>`;
}

function saveScheduleDates() {
  const project = state.projects.find((p) => p.id === state.currentProjectId);
  if (!project) return;

  const inputs = [...document.querySelectorAll('[data-milestone-date]')];
  if (!inputs.length) return;

  const dates = inputs.map((input) => input.value);
  const invalid = inputs.find((input) => !input.value);
  if (invalid) {
    invalid.classList.add('is-invalid');
    invalid.focus();
    showToast('Заполните все даты плана-графика', 'error');
    return;
  }

  for (let index = 1; index < dates.length; index += 1) {
    if (timestamp(dates[index]) < timestamp(dates[index - 1])) {
      inputs[index].classList.add('is-invalid');
      inputs[index].focus();
      showToast('Даты должны идти по порядку', 'error');
      return;
    }
  }

  project.milestones = (project.milestones || []).map((milestone, index) => ({
    ...milestone,
    date: dates[index]
  }));
  project.updatedAt = new Date().toISOString();
  saveProjects();
  state.scheduleEditing = false;
  renderCard(project);
  showToast('Даты плана-графика сохранены');
}

function risksTab(project) {
  const risks = project.risks || [];
  const risk = RISK_META[project.riskLevel] || RISK_META.medium;

  return `
    <div class="schedule-head">
      <div>
        <h2>Риски проекта</h2>
        <p class="schedule-sub">${risks.length ? `Описано рисков: ${risks.length}` : 'Риски пока не описаны'}</p>
      </div>
      <button type="button" class="btn btn--ghost btn--small" data-action="edit-risks" data-edit-id="${esc(project.id)}">${ICONS.edit}${risks.length ? 'Изменить' : 'Добавить'}</button>
    </div>

    <div class="risk-banner">
      <span class="risk-banner__icon">${ICONS.alert}</span>
      <div>
        <h3>Совокупный уровень риска: ${risk.label.toLowerCase()}</h3>
        <p>${risk.description}</p>
      </div>
    </div>

    ${risks.length ? `
      <div class="risk-list">
        ${risks.map((item) => {
          const level = severityRank(item.probability) >= severityRank(item.impact)
            ? severityKey(item.probability)
            : severityKey(item.impact);
          return `
            <article class="risk-card risk-card--${level}">
              <div class="risk-card__top">
                <h3>${esc(item.title)}</h3>
                <div class="risk-card__tags">
                  <span class="pill pill--plain ${riskTagClass(item.probability)}">Вероятность: ${esc(String(item.probability || '—').toLowerCase())}</span>
                  <span class="pill pill--plain ${riskTagClass(item.impact)}">Влияние: ${esc(String(item.impact || '—').toLowerCase())}</span>
                </div>
              </div>
              <p><strong>Мера управления:</strong> ${esc(item.mitigation || 'не назначена')}</p>
            </article>`;
        }).join('')}
      </div>` : `
      <div class="empty">
        <div class="empty__title">Риски не описаны</div>
        <div class="empty__sub">Добавьте ключевые риски и меры управления на этапе оценки проекта.</div>
      </div>`}`;
}

function severityKey(value) {
  const normalized = String(value || '').toLowerCase();
  if (normalized.includes('выс')) return 'high';
  if (normalized.includes('низ')) return 'low';
  return 'medium';
}

function severityRank(value) {
  return { low: 0, medium: 1, high: 2 }[severityKey(value)];
}

function riskTagClass(value) {
  return `risk-tag--${severityKey(value)}`;
}

/* ---------- Modal ---------- */

function fillSelect(select, items, placeholder = '') {
  select.innerHTML = optionsHtml(items, '', placeholder);
}

function initFormOptions() {
  fillSelect(form.elements.direction, DIRECTIONS);
  fillSelect(form.elements.stage, STAGES);
  fillSelect(form.elements.status, STATUSES);
  fillSelect(form.elements.priority, PRIORITIES);
  fillSelect(form.elements.enterprise, ENTERPRISES, 'Выберите предприятие');
  fillSelect(form.elements.funding, FUNDING_OPTIONS);
}

function initRiskForm() {
  fillSelect(riskForm.elements.riskLevel, RISK_OPTIONS);
}

function initCustomerPicker() {
  const picker = document.getElementById('customer-picker');
  if (!picker) return;
  picker.innerHTML = CUSTOMERS.map((customer) => `
    <label class="customer-chip">
      <input type="checkbox" name="customers" value="${esc(customer)}">
      <span>${esc(customer)}</span>
    </label>`).join('');
}

function setCustomerSelection(customers) {
  const selected = new Set(Array.isArray(customers) ? customers : []);
  overviewDialog.querySelectorAll('input[name="customers"]').forEach((input) => {
    input.checked = selected.has(input.value);
  });
}

function initCriteriaForm() {
  const list = document.getElementById('criteria-form-list');
  if (!list) return;
  list.innerHTML = PRIORITY_CRITERIA.map((criterion) => `
    <label class="criterion-toggle" title="${esc(criterion.description)}">
      <input type="checkbox" name="criterion_${criterion.id}" data-criterion-input>
      <span class="criterion-toggle__box">${ICONS.check}</span>
      <span class="criterion-toggle__name">${esc(criterion.label)}</span>
      <span class="criterion-toggle__weight">${criterion.weight}%</span>
    </label>`).join('');
  updateCriteriaTotal();
}

function updateCriteriaTotal() {
  const total = PRIORITY_CRITERIA.reduce((sum, criterion) => {
    const input = form.elements[`criterion_${criterion.id}`];
    return sum + (input?.checked ? criterion.weight : 0);
  }, 0);
  const totalEl = document.getElementById('criteria-total');
  if (totalEl) totalEl.textContent = `${total}%`;
}

function generateProjectCode() {
  const year = new Date().getFullYear();
  const pattern = new RegExp(`^AP-${year}-(\\d+)$`);
  let max = 0;
  state.projects.forEach((p) => {
    const match = String(p.code || '').match(pattern);
    if (match) max = Math.max(max, Number(match[1]) || 0);
  });
  return `AP-${year}-${String(max + 1).padStart(2, '0')}`;
}

function setFormValues(values) {
  Object.entries(values).forEach(([name, value]) => {
    const field = form.elements[name];
    if (field) field.value = value ?? '';
  });
}

function clearFormErrors() {
  document.getElementById('form-error').hidden = true;
  form.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
}

function showFormError(message, fieldName) {
  const error = document.getElementById('form-error');
  error.textContent = message;
  error.hidden = false;
  if (fieldName && form.elements[fieldName]) form.elements[fieldName].focus();
}

function setMediaStatus(kind, message, isError = false) {
  const status = document.getElementById(`${kind}-media-status`);
  if (!status) return;
  status.textContent = message;
  status.classList.toggle('is-error', isError);
}

function renderMediaEditor(kind) {
  const editor = document.getElementById(`${kind}-media-editor`);
  if (!editor) return;

  editor.replaceChildren();
  const items = mediaDrafts[kind] || [];

  if (!items.length) {
    const empty = document.createElement('span');
    empty.className = 'media-gallery-editor__empty';
    empty.textContent = 'Изображения не добавлены';
    editor.append(empty);
  } else {
    items.forEach((item, index) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'media-item-editor';

      const thumb = document.createElement('div');
      thumb.className = 'media-thumb';

      const image = document.createElement('img');
      image.src = item.image;
      image.alt = '';

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'media-thumb__remove';
      remove.dataset.action = 'remove-media';
      remove.dataset.media = kind;
      remove.dataset.index = String(index);
      remove.setAttribute('aria-label', 'Удалить изображение');
      remove.textContent = '×';

      const caption = document.createElement('input');
      caption.type = 'text';
      caption.className = 'media-caption-input';
      caption.dataset.mediaCaption = String(index);
      caption.value = item.caption || '';
      caption.placeholder = 'Подпись к изображению';
      caption.setAttribute('aria-label', `Подпись к изображению ${index + 1}`);

      thumb.append(image, remove);
      wrapper.append(thumb, caption);
      editor.append(wrapper);
    });
  }

  const count = document.getElementById(`${kind}-media-count`);
  if (count) count.textContent = `${items.length} из 5`;

  const addButton = overviewDialog.querySelector(`[data-action="pick-media"][data-media="${kind}"]`);
  if (addButton) addButton.disabled = items.length >= 5;
}

function setMediaDrafts(project) {
  mediaDrafts.product = (project?.productItems || []).slice(0, 5).map((item) => ({
    image: item.image,
    caption: item.caption || ''
  }));
  renderMediaEditor('product');
  setMediaStatus('product', '');
}

function blankRisk() {
  return { title: '', probability: 'Средняя', impact: 'Среднее', mitigation: '' };
}

function setRiskDrafts(project) {
  riskDrafts = (project?.risks || []).map((risk) => ({
    title: risk.title || '',
    probability: risk.probability || 'Средняя',
    impact: risk.impact || 'Среднее',
    mitigation: risk.mitigation || ''
  }));
  renderRiskEditor();
}

function renderRiskEditor() {
  const editor = document.getElementById('risk-editor');
  if (!editor) return;

  if (!riskDrafts.length) {
    editor.innerHTML = '<div class="risk-editor__empty">Риски пока не добавлены</div>';
  } else {
    editor.innerHTML = riskDrafts.map((risk, index) => `
      <div class="risk-editor__item" data-risk-index="${index}">
        <div class="risk-editor__item-head">
          <span>Риск ${index + 1}</span>
          <button type="button" class="icon-btn" data-action="remove-risk" data-index="${index}" aria-label="Удалить риск">×</button>
        </div>
        <label class="field">
          <span>Название риска</span>
          <input type="text" data-risk-field="title" value="${esc(risk.title)}" placeholder="Например, задержка поставки оборудования">
        </label>
        <div class="risk-editor__grid">
          <label class="field">
            <span>Вероятность</span>
            <select data-risk-field="probability">${optionsHtml(['Низкая', 'Средняя', 'Высокая'], risk.probability)}</select>
          </label>
          <label class="field">
            <span>Влияние</span>
            <select data-risk-field="impact">${optionsHtml(['Низкое', 'Среднее', 'Высокое'], risk.impact)}</select>
          </label>
        </div>
        <label class="field">
          <span>Мера управления</span>
          <textarea data-risk-field="mitigation" rows="2" placeholder="Что делаем для снижения риска">${esc(risk.mitigation)}</textarea>
        </label>
      </div>`).join('');
  }

  const count = document.getElementById('risk-count');
  if (count) count.textContent = `Всего рисков: ${riskDrafts.length}`;
}

function syncRiskDraftsFromEditor() {
  document.querySelectorAll('#risk-editor [data-risk-index]').forEach((item) => {
    const index = Number(item.dataset.riskIndex);
    if (!riskDrafts[index]) return;
    item.querySelectorAll('[data-risk-field]').forEach((field) => {
      riskDrafts[index][field.dataset.riskField] = field.value;
    });
  });
}

function updateRiskDraftFromField(target) {
  const field = target.closest('[data-risk-field]');
  const item = field?.closest('[data-risk-index]');
  if (!field || !item) return;
  const index = Number(item.dataset.riskIndex);
  if (!riskDrafts[index]) return;
  riskDrafts[index][field.dataset.riskField] = field.value;
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Выберите файл изображения.'));
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      reject(new Error('Файл больше 8 МБ.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Не удалось прочитать файл.'));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error('Не удалось распознать изображение.'));
      image.onload = () => {
        const maxWidth = 900;
        const maxHeight = 600;
        const scale = Math.min(1, maxWidth / image.naturalWidth, maxHeight / image.naturalHeight);
        const width = Math.max(1, Math.round(image.naturalWidth * scale));
        const height = Math.max(1, Math.round(image.naturalHeight * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d');
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, width, height);
        context.drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.75));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function processMediaFile(kind, file) {
  if (!file || mediaDrafts[kind].length >= 5) return;
  setMediaStatus(kind, 'Обработка изображения…');
  try {
    const dataUrl = await compressImageFile(file);
    mediaDrafts[kind].push({ image: dataUrl, caption: '' });
    renderMediaEditor(kind);
    setMediaStatus(kind, '');
  } catch (error) {
    setMediaStatus(kind, error.message || 'Не удалось загрузить изображение.', true);
  }
}

function openProjectModal(projectId) {
  const project = projectId ? state.projects.find((p) => p.id === projectId) : null;
  if (projectId && !project) return;

  state.editingId = project ? project.id : null;
  form.reset();
  clearFormErrors();

  if (project) {
    setFormValues(project);
    document.getElementById('modal-title').textContent = 'Редактирование проекта';
    document.getElementById('modal-submit').textContent = 'Сохранить изменения';
  } else {
    const start = new Date();
    const end = new Date();
    end.setFullYear(end.getFullYear() + 1);

    setFormValues({
      code: generateProjectCode(),
      name: '',
      direction: DIRECTIONS[0],
      stage: STAGES[0],
      status: STATUSES[0],
      priority: 'Средний',
      owner: '',
      enterprise: '',
      funding: FUNDING_OPTIONS[0],
      riskLevel: 'medium',
      budget: '',
      spent: 0,
      effect: 0,
      npv: 0,
      irr: 0,
      payback: 0,
      pp719Score: 0,
      startDate: toISODate(start),
      endDate: toISODate(end),
      goal: '',
      description: ''
    });
    document.getElementById('modal-title').textContent = 'Новый проект';
    document.getElementById('modal-submit').textContent = 'Создать проект';
  }

  PRIORITY_CRITERIA.forEach((criterion) => {
    const input = form.elements[`criterion_${criterion.id}`];
    if (input) input.checked = project ? Boolean(project.criteria?.[criterion.id]) : false;
  });
  updateCriteriaTotal();

  document.querySelector('#project-dialog .modal__body').scrollTop = 0;
  dialog.showModal();
  syncModalOpenState();
  requestAnimationFrame(() => form.elements.name.focus());
}

function closeModal() {
  if (dialog.open) dialog.close();
}

function syncModalOpenState() {
  const anyOpen = [dialog, overviewDialog, riskDialog].some((item) => item.open);
  document.body.classList.toggle('modal-open', anyOpen);
}

function closeOverviewModal() {
  if (overviewDialog.open) overviewDialog.close();
}

function closeRiskModal() {
  if (riskDialog.open) riskDialog.close();
}

function scrollDialogSection(dialogElement, fieldset, focusSelector) {
  const body = dialogElement.querySelector('.modal__body');
  if (!body || !fieldset) return;
  const top = fieldset.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop;
  body.scrollTop = Math.max(0, top - 12);
  const target = focusSelector ? fieldset.querySelector(focusSelector) : null;
  target?.focus({ preventScroll: true });
}

function openOverviewModal(projectId, section = 'about') {
  const project = state.projects.find((item) => item.id === projectId);
  if (!project) return;

  state.overviewProjectId = project.id;
  overviewForm.reset();
  overviewForm.elements.goal.value = project.goal || '';
  overviewForm.elements.description.value = project.description || '';
  setCustomerSelection(project.customers || []);
  setMediaDrafts(project);

  overviewDialog.showModal();
  syncModalOpenState();

  requestAnimationFrame(() => {
    const fieldsets = {
      about: ['overview-about-fieldset', 'textarea[name="goal"]'],
      customers: ['overview-customers-fieldset', 'input[name="customers"]'],
      product: ['overview-product-fieldset', '[data-action="pick-media"]']
    };
    const [fieldsetId, selector] = fieldsets[section] || fieldsets.about;
    scrollDialogSection(overviewDialog, document.getElementById(fieldsetId), selector);
  });
}

function saveOverviewFromForm(event) {
  event.preventDefault();
  const project = state.projects.find((item) => item.id === state.overviewProjectId);
  if (!project) return;

  project.goal = overviewForm.elements.goal.value.trim();
  project.description = overviewForm.elements.description.value.trim();
  project.customers = [...overviewDialog.querySelectorAll('input[name="customers"]:checked')].map((input) => input.value);
  project.productItems = mediaDrafts.product.slice(0, 5).map((item) => ({
    image: item.image,
    caption: item.caption || ''
  }));
  project.updatedAt = new Date().toISOString();

  saveProjects();
  closeOverviewModal();
  renderCard(project);
  showToast('Обзор проекта сохранён');
}

function showRiskFormError(message) {
  const error = document.getElementById('risk-form-error');
  if (!error) return;
  error.textContent = message;
  error.hidden = !message;
}

function openRiskModal(projectId) {
  const project = state.projects.find((item) => item.id === projectId);
  if (!project) return;

  state.riskProjectId = project.id;
  riskForm.reset();
  riskForm.elements.riskLevel.value = project.riskLevel || 'medium';
  setRiskDrafts(project);
  showRiskFormError('');

  riskDialog.showModal();
  syncModalOpenState();

  requestAnimationFrame(() => {
    scrollDialogSection(
      riskDialog,
      document.getElementById('risks-fieldset'),
      '[data-risk-field="title"], [data-action="add-risk"]'
    );
  });
}

function saveRisksFromForm(event) {
  event.preventDefault();
  const project = state.projects.find((item) => item.id === state.riskProjectId);
  if (!project) return;

  syncRiskDraftsFromEditor();
  const invalidRiskIndex = riskDrafts.findIndex((risk) =>
    (risk.title.trim() || risk.mitigation.trim()) && !risk.title.trim()
  );
  if (invalidRiskIndex !== -1) {
    showRiskFormError('Укажите название риска.');
    const input = document.querySelector(`#risk-editor [data-risk-index="${invalidRiskIndex}"] [data-risk-field="title"]`);
    if (input) {
      input.classList.add('is-invalid');
      input.focus();
    }
    return;
  }

  project.risks = riskDrafts
    .map((risk) => ({
      title: risk.title.trim(),
      probability: risk.probability,
      impact: risk.impact,
      mitigation: risk.mitigation.trim()
    }))
    .filter((risk) => risk.title || risk.mitigation);
  project.riskLevel = riskForm.elements.riskLevel.value;
  project.updatedAt = new Date().toISOString();

  saveProjects();
  closeRiskModal();
  renderCard(project);
  showToast('Риски проекта сохранены');
}

function parseNumber(name) {
  const raw = String(form.elements[name].value || '').replace(',', '.').trim();
  const value = Number(raw);
  return Number.isFinite(value) ? value : 0;
}

function validateForm() {
  clearFormErrors();

  const code = form.elements.code.value.trim();
  const name = form.elements.name.value.trim();
  const owner = form.elements.owner.value.trim();
  const startDate = form.elements.startDate.value;
  const endDate = form.elements.endDate.value;
  const budget = parseNumber('budget');
  const spent = parseNumber('spent');
  const irr = parseNumber('irr');
  const payback = parseNumber('payback');
  const pp719Score = parseNumber('pp719Score');

  const fail = (message, field) => {
    if (field && form.elements[field]) form.elements[field].classList.add('is-invalid');
    showFormError(message, field);
    return null;
  };

  if (!code) return fail('Укажите код проекта.', 'code');
  if (code.length < 3) return fail('Код проекта должен содержать не менее 3 символов.', 'code');
  if (state.projects.some((p) => p.code.toLowerCase() === code.toLowerCase() && p.id !== state.editingId)) {
    return fail('Проект с таким кодом уже существует. Укажите уникальный код.', 'code');
  }
  if (!name || name.length < 3) return fail('Укажите название проекта (не менее 3 символов).', 'name');
  if (!owner) return fail('Укажите куратора проекта.', 'owner');
  if (!startDate) return fail('Укажите дату старта.', 'startDate');
  if (!endDate) return fail('Укажите дату завершения.', 'endDate');
  if (timestamp(endDate) < timestamp(startDate)) return fail('Дата завершения не может быть раньше даты старта.', 'endDate');
  if (!(budget > 0)) return fail('CAPEX должен быть больше нуля.', 'budget');
  if (spent < 0) return fail('Сумма освоенного бюджета не может быть отрицательной.', 'spent');
  if (irr < 0 || irr > 100) return fail('IRR должен быть в диапазоне от 0 до 100%.', 'irr');
  if (payback < 0) return fail('Срок окупаемости не может быть отрицательным.', 'payback');
  if (pp719Score < 0) return fail('Баллы по ПП 719 не могут быть отрицательными.', 'pp719Score');

  return {
    code,
    name,
    direction: form.elements.direction.value,
    stage: form.elements.stage.value,
    status: form.elements.status.value,
    priority: form.elements.priority.value,
    owner,
    enterprise: form.elements.enterprise.value.trim(),
    funding: form.elements.funding.value,
    budget,
    spent,
    effect: parseNumber('effect'),
    npv: parseNumber('npv'),
    irr,
    payback,
    pp719Score: Math.round(pp719Score),
    startDate,
    endDate,
    criteria: Object.fromEntries(PRIORITY_CRITERIA.map((criterion) => [
      criterion.id,
      Boolean(form.elements[`criterion_${criterion.id}`]?.checked)
    ]))
  };
}

function buildMilestones(startDate, endDate, stage, status) {
  const start = timestamp(startDate);
  const end = timestamp(endDate);
  const span = Math.max(end - start, 86400000);
  const stageIndex = Math.max(0, STAGES.indexOf(normalizeStage(stage)));
  const lastIndex = STAGES.length - 1;

  return STAGES.map((title, index) => {
    let milestoneStatus = 'Предстоит';

    if (status === 'Завершён' || index < stageIndex) {
      milestoneStatus = 'Выполнено';
    } else if (index === stageIndex) {
      milestoneStatus = status === 'Отклонён' ? 'Выполнено' : 'В работе';
    }

    return {
      title,
      date: toISODate(new Date(start + span * (index / lastIndex))),
      status: milestoneStatus
    };
  });
}

function saveProjectFromForm(event) {
  event.preventDefault();
  const data = validateForm();
  if (!data) return;

  const existing = state.editingId
    ? state.projects.find((p) => p.id === state.editingId)
    : null;
  const nextNumber = state.projects.reduce((max, project) => Math.max(max, Number(project.number) || 0), 0) + 1;

  const generatedMilestones = buildMilestones(data.startDate, data.endDate, data.stage, data.status);
  const milestones = existing?.milestones?.length
    ? generatedMilestones.map((milestone, index) => ({
        ...milestone,
        date: existing.milestones[index]?.date || milestone.date
      }))
    : generatedMilestones;

  const project = {
    id: existing ? existing.id : uid(),
    number: existing?.number || nextNumber,
    ...data,
    customers: existing?.customers || [],
    goal: existing?.goal || '',
    description: existing?.description || '',
    productItems: existing?.productItems || [],
    risks: existing?.risks || [],
    riskLevel: existing?.riskLevel || 'medium',
    updatedAt: new Date().toISOString(),
    planVersion: 2,
    milestones
  };

  if (existing) {
    const index = state.projects.findIndex((p) => p.id === existing.id);
    state.projects[index] = project;
  } else {
    state.projects.unshift(project);
  }

  saveProjects();
  closeModal();
  state.lastProjectId = project.id;
  showToast(existing ? 'Изменения сохранены' : 'Проект создан');
  go(`#/projects/${encodeURIComponent(project.id)}`);
}

/* ---------- Toast ---------- */

function showToast(message, type) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.toggle('toast--error', type === 'error');
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
}

/* ---------- Navigation / reset ---------- */

function go(hash) {
  if (location.hash === hash) {
    route();
  } else {
    location.hash = hash;
  }
}

function openDefaultCard() {
  const sorted = state.projects.slice().sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0));
  const last = state.lastProjectId && state.projects.find((p) => p.id === state.lastProjectId);
  const fallback = sorted.find(isActive) || sorted[0];
  const target = last || fallback;
  if (!target) {
    showToast('В реестре пока нет проектов', 'error');
    return;
  }
  go(`#/projects/${encodeURIComponent(target.id)}`);
}

function resetFilters() {
  state.filters = { q: '', status: 'all', direction: 'all', stage: 'all' };
  renderRegistry();
}

function resetDemo() {
  if (!window.confirm('Вернуть демонстрационные данные? Все созданные и изменённые проекты будут удалены.')) return;
  storage.remove();
  state.projects = assignProjectNumbers(deepClone(SEED_PROJECTS).map(normalizeProjectCriteria));
  saveProjects();
  state.filters = { q: '', status: 'all', direction: 'all', stage: 'all' };
  state.lastProjectId = null;
  state.currentProjectId = null;
  state.activeTab = 'overview';
  go('#/projects');
  showToast('Демо-данные восстановлены');
}

/* ---------- Dictionaries ---------- */

function dictionaryCard(title, count, content, wide = false) {
  return `
    <section class="dictionary-card${wide ? ' dictionary-card--wide' : ''}">
      <div class="dictionary-card__head">
        <div>
          <h2>${title}</h2>
          <p class="dictionary-card__hint">Используется в формах, фильтрах и карточках проектов</p>
        </div>
        <span class="dictionary-count">${count}</span>
      </div>
      ${content}
    </section>`;
}

function renderDictionaries() {
  document.body.classList.remove('has-table-scrollbar');

  const customerCards = CUSTOMERS.map((customer) => {
    const logo = CUSTOMER_LOGOS[customer];
    return `
      <div class="dictionary-customer">
        <div class="dictionary-customer__logo">
          ${logo ? `<img src="${esc(logo)}" alt="Логотип ${esc(customer)}" loading="lazy">` : `<span>${esc(initials(customer))}</span>`}
        </div>
        <span>${esc(customer)}</span>
      </div>`;
  }).join('');

  const directionChips = DIRECTIONS.map((direction) => {
    const meta = DIRECTION_META[direction] || DIRECTION_META['Инфраструктура'];
    return `<span class="dictionary-chip dir ${meta.class}"><span class="dir__dot"></span>${esc(direction)}</span>`;
  }).join('');

  const stageList = STAGES.map((stage, index) => `
    <div class="dictionary-stage">
      <span class="dictionary-stage__num">${index + 1}</span>
      <span class="stage-pill">${esc(stage)}</span>
    </div>`).join('');

  const statusList = STATUSES.map((status) => statusPill(status)).join('');
  const fundingList = FUNDING_OPTIONS.map((option) => `<span class="dictionary-chip">${esc(option)}</span>`).join('');
  const riskList = RISK_OPTIONS.map((option) => {
    const meta = RISK_META[option.value];
    return `<span class="pill pill--plain ${meta.class}">${meta.label}</span>`;
  }).join('');
  const priorityList = PRIORITIES.map((priority) => {
    const meta = PRIORITY_META[priority];
    return `<span class="pill pill--plain ${meta.class}">${esc(priority)}</span>`;
  }).join('');
  const criteriaList = PRIORITY_CRITERIA.map((criterion) => `
    <div class="dictionary-criterion">
      <span>${esc(criterion.label)}</span>
      <span class="dictionary-criterion__weight">${criterion.weight}%</span>
      <p>${esc(criterion.description)}</p>
    </div>`).join('');

  app.innerHTML = `
    ${header('dictionaries')}
    <main class="page">
      <div class="page-head">
        <div>
          <h1>Справочники</h1>
          <p class="page-head__sub">Единый источник значений для форм, фильтров и карточек инвестиционных проектов.</p>
        </div>
        <a class="btn btn--ghost" href="#/projects">${ICONS.arrowLeft}В реестр проектов</a>
      </div>

      <div class="dictionary-grid">
        ${dictionaryCard('Заказчики', CUSTOMERS.length, `<div class="dictionary-customers">${customerCards}</div>`, true)}
        ${dictionaryCard('Предприятия ПАК', ENTERPRISES.length, `<div class="dictionary-chips">${ENTERPRISES.map((item) => `<span class="dictionary-chip">${esc(item)}</span>`).join('')}</div>`)}
        ${dictionaryCard('Направления', DIRECTIONS.length, `<div class="dictionary-chips">${directionChips}</div>`)}
        ${dictionaryCard('Этапы инвестпроекта', STAGES.length, `<div class="dictionary-stage-list">${stageList}</div>`)}
        ${dictionaryCard('Статусы проекта', STATUSES.length, `<div class="dictionary-chips">${statusList}</div>`)}
        ${dictionaryCard('Источники финансирования', FUNDING_OPTIONS.length, `<div class="dictionary-chips">${fundingList}</div>`)}
        ${dictionaryCard('Критерии приоритезации', PRIORITY_CRITERIA.length, `<div class="dictionary-criteria">${criteriaList}</div>`, true)}
        ${dictionaryCard('Уровни риска', RISK_OPTIONS.length, `<div class="dictionary-chips">${riskList}</div>`)}
        ${dictionaryCard('Уровни приоритета', PRIORITIES.length, `<div class="dictionary-chips">${priorityList}</div>`)}
      </div>

      ${footer()}
    </main>`;
}

/* ---------- CRM ---------- */

function isCrmRequestOpen(request) {
  return !['Закрыт', 'Отклонён'].includes(request.status);
}

function isCrmRequestOverdue(request) {
  if (!isCrmRequestOpen(request) || !request.dueDate) return false;
  return timestamp(request.dueDate) < timestamp(toISODate(new Date()));
}

function crmRequestStatusPill(status) {
  const className = CRM_REQUEST_STATUS_CLASS[status] || 'status--draft';
  return `<span class="pill ${className}">${esc(status)}</span>`;
}

function crmPriorityPill(priority) {
  const meta = PRIORITY_META[priority] || PRIORITY_META['Средний'];
  return `<span class="pill pill--plain ${meta.class}">${esc(priority)}</span>`;
}

function crmRequestProject(request) {
  if (!request.projectId) return null;
  return state.projects.find((project) => project.id === request.projectId) || null;
}

function filteredCrmRequests() {
  const query = state.crmQuery.trim().toLowerCase();

  return CRM_REQUESTS
    .map((request) => ({ ...request, project: crmRequestProject(request) }))
    .filter((request) => state.crmStatus === 'all' || request.status === state.crmStatus)
    .filter((request) => {
      if (!query) return true;
      return [
        request.code,
        request.subject,
        request.client,
        request.owner,
        request.project?.code,
        request.project?.name
      ].filter(Boolean).join(' ').toLowerCase().includes(query);
    })
    .sort((a, b) => {
      const overdueDiff = Number(isCrmRequestOverdue(b)) - Number(isCrmRequestOverdue(a));
      if (overdueDiff) return overdueDiff;
      const openDiff = Number(isCrmRequestOpen(b)) - Number(isCrmRequestOpen(a));
      if (openDiff) return openDiff;
      const statusDiff = (CRM_REQUEST_STATUS_ORDER[a.status] ?? 9) - (CRM_REQUEST_STATUS_ORDER[b.status] ?? 9);
      if (statusDiff) return statusDiff;
      return timestamp(a.dueDate) - timestamp(b.dueDate);
    });
}

function crmRequestRow(request) {
  const logo = CUSTOMER_LOGOS[request.client];
  const project = request.project;
  const overdue = isCrmRequestOverdue(request);

  return `
    <tr ${project ? `data-crm-project="${esc(project.id)}" tabindex="0" aria-label="Открыть проект ${esc(project.name)}"` : ''}>
      <td>
        <div class="crm-request">
          <span class="crm-request__subject">${esc(request.subject)}</span>
          <span class="crm-request__meta">${esc(request.code)} · создан ${fmtDate(request.createdAt)}</span>
        </div>
      </td>
      <td>
        <div class="crm-client crm-client--inline">
          <span class="crm-client__logo crm-client__logo--sm">
            ${logo ? `<img src="${esc(logo)}" alt="" loading="lazy">` : `<span>${esc(initials(request.client))}</span>`}
          </span>
          <span class="crm-client__name">${esc(request.client)}</span>
        </div>
      </td>
      <td>
        ${project
          ? `<a class="crm-project-link" href="#/projects/${encodeURIComponent(project.id)}">
              <span class="crm-project-link__code">${esc(project.code)}</span>
              <span class="crm-project-link__name">${esc(project.name)}</span>
            </a>`
          : '<span class="crm-empty">Проект не создан</span>'}
      </td>
      <td>${crmRequestStatusPill(request.status)}</td>
      <td>${crmPriorityPill(request.priority)}</td>
      <td class="muted">${esc(request.owner)}</td>
      <td class="${overdue ? 'crm-overdue' : 'muted'}">${request.dueDate ? fmtDate(request.dueDate) : '—'}${overdue ? ' · просрочен' : ''}</td>
      <td class="action-col">${project
        ? `<a class="icon-btn" href="#/projects/${encodeURIComponent(project.id)}" title="Открыть проект" aria-label="Открыть проект ${esc(project.name)}">${ICONS.arrowRight}</a>`
        : '<span class="crm-empty">—</span>'}</td>
    </tr>`;
}

function renderCrmRows() {
  const rows = document.getElementById('crm-rows');
  if (!rows) return;

  const requests = filteredCrmRequests();
  rows.innerHTML = requests.length
    ? requests.map(crmRequestRow).join('')
    : '<tr class="empty-row"><td colspan="8">Запросы не найдены. Измените параметры поиска или фильтр.</td></tr>';

  const count = document.getElementById('crm-count');
  if (count) count.textContent = `Запросов: ${requests.length} из ${CRM_REQUESTS.length}`;

  const openCount = document.getElementById('crm-open-count');
  if (openCount) openCount.textContent = `Открытых: ${requests.filter(isCrmRequestOpen).length}`;
}

function renderCrm() {
  document.body.classList.remove('has-table-scrollbar');

  const openRequests = CRM_REQUESTS.filter(isCrmRequestOpen);
  const newRequests = CRM_REQUESTS.filter((request) => request.status === 'Новый');
  const inWork = CRM_REQUESTS.filter((request) => ['В работе', 'На согласовании'].includes(request.status));
  const overdue = openRequests.filter(isCrmRequestOverdue);

  app.innerHTML = `
    ${header('crm')}
    <main class="page page--wide">
      <div class="page-head">
        <div>
          <h1>CRM</h1>
          <p class="page-head__sub">Запросы клиентов, статусы обработки и связанные инвестиционные проекты.</p>
        </div>
        <a class="btn btn--ghost" href="#/projects">${ICONS.arrowLeft}В реестр проектов</a>
      </div>

      <section class="kpi-grid" aria-label="Сводные показатели CRM">
        <article class="kpi">
          <div class="kpi__top">
            <span class="kpi__label">Запросы в CRM</span>
            <span class="kpi__icon">${ICONS.inbox}</span>
          </div>
          <div class="kpi__value">${CRM_REQUESTS.length}</div>
          <div class="kpi__sub">${openRequests.length} открытых · ${CRM_REQUESTS.length - openRequests.length} закрытых</div>
        </article>
        <article class="kpi kpi--blue">
          <div class="kpi__top">
            <span class="kpi__label">Новые запросы</span>
            <span class="kpi__icon">${ICONS.plus}</span>
          </div>
          <div class="kpi__value">${newRequests.length}</div>
          <div class="kpi__sub">ожидают обработки</div>
        </article>
        <article class="kpi kpi--green">
          <div class="kpi__top">
            <span class="kpi__label">В работе</span>
            <span class="kpi__icon">${ICONS.grid}</span>
          </div>
          <div class="kpi__value">${inWork.length}</div>
          <div class="kpi__sub">в работе и на согласовании</div>
        </article>
        <article class="kpi kpi--amber">
          <div class="kpi__top">
            <span class="kpi__label">Просрочено</span>
            <span class="kpi__icon">${ICONS.alert}</span>
          </div>
          <div class="kpi__value">${overdue.length}</div>
          <div class="kpi__sub">срок ответа истёк</div>
        </article>
      </section>

      <section class="panel" aria-label="Запросы клиентов">
        <div class="toolbar">
          <div class="search">
            ${ICONS.search}
            <input id="crm-search" type="search" data-crm-search placeholder="Поиск по запросу, клиенту, проекту…" value="${esc(state.crmQuery)}" aria-label="Поиск по запросам">
          </div>
          <select class="select" data-crm-status aria-label="Фильтр по статусу запроса">
            <option value="all" ${state.crmStatus === 'all' ? 'selected' : ''}>Все статусы</option>
            ${Object.keys(CRM_REQUEST_STATUS_ORDER).map((status) => `
              <option value="${esc(status)}" ${state.crmStatus === status ? 'selected' : ''}>${esc(status)}</option>`).join('')}
          </select>
          <div class="toolbar__spacer"></div>
          <button type="button" class="btn btn--ghost btn--small" data-action="reset-crm-filters">Сбросить</button>
        </div>
        <div class="table-wrap">
          <table class="crm-table">
            <thead>
              <tr>
                <th>Запрос</th>
                <th>Клиент</th>
                <th>Проект</th>
                <th>Статус</th>
                <th>Приоритет</th>
                <th>Ответственный</th>
                <th>Срок</th>
                <th class="action-col"><span class="sr-only">Действия</span></th>
              </tr>
            </thead>
            <tbody id="crm-rows"></tbody>
          </table>
        </div>
        <div class="table-foot">
          <span id="crm-count"></span>
          <span class="table-foot__right"><span id="crm-open-count"></span></span>
        </div>
      </section>

      ${footer()}
    </main>`;

  renderCrmRows();
}

/* ---------- Router ---------- */

function route() {
  if (location.hash === '#/crm') {
    state.currentProjectId = null;
    renderCrm();
    return;
  }

  if (location.hash === '#/dictionaries') {
    state.currentProjectId = null;
    renderDictionaries();
    return;
  }

  const match = location.hash.match(/^#\/projects\/([^/]+)$/);
  if (match) {
    const id = decodeURIComponent(match[1]);
    const project = state.projects.find((p) => p.id === id);
    if (!project) {
      renderNotFound();
      return;
    }
    if (state.currentProjectId !== project.id) {
      state.activeTab = 'overview';
      state.scheduleEditing = false;
      state.currentProjectId = project.id;
    }
    state.lastProjectId = project.id;
    renderCard(project);
  } else {
    state.currentProjectId = null;
    renderRegistry();
  }
}

function renderNotFound() {
  document.body.classList.remove('has-table-scrollbar');
  app.innerHTML = `
    ${header('')}
    <main class="page">
      <div class="not-found">
        <div>
          <h1>Проект не найден</h1>
          <p>Возможно, он был удалён или ссылка устарела.</p>
          <a class="btn btn--primary" href="#/projects">Вернуться в реестр</a>
        </div>
      </div>
      ${footer()}
    </main>`;
}

/* ---------- Events ---------- */

app.addEventListener('click', (event) => {
  const actionEl = event.target.closest('[data-action]');
  if (actionEl) {
    const action = actionEl.dataset.action;
    if (action === 'nav-registry') {
      event.preventDefault();
      go('#/projects');
      return;
    }
    if (action === 'nav-card') {
      event.preventDefault();
      openDefaultCard();
      return;
    }
    if (action === 'nav-crm') {
      event.preventDefault();
      go('#/crm');
      return;
    }
    if (action === 'nav-dictionaries') {
      event.preventDefault();
      go('#/dictionaries');
      return;
    }
    if (action === 'reset-crm-filters') {
      state.crmQuery = '';
      state.crmStatus = 'all';
      renderCrm();
      return;
    }
    if (action === 'edit-overview') {
      openOverviewModal(actionEl.dataset.editId, actionEl.dataset.overviewSection || 'about');
      return;
    }
    if (action === 'edit-risks') {
      openRiskModal(actionEl.dataset.editId);
      return;
    }
    if (action === 'edit-schedule' || action === 'cancel-schedule') {
      state.scheduleEditing = action === 'edit-schedule';
      const project = state.projects.find((p) => p.id === state.currentProjectId);
      if (project) renderCard(project);
      return;
    }
    if (action === 'save-schedule') {
      saveScheduleDates();
      return;
    }
    if (action === 'new-project') {
      openProjectModal();
      return;
    }
    if (action === 'reset-filters') {
      resetFilters();
      return;
    }
    if (action === 'toggle-criteria-columns') {
      toggleCriteriaColumns();
      return;
    }
    if (action === 'reset-columns') {
      resetAllColumnWidths();
      return;
    }
    if (action === 'reset-demo') {
      resetDemo();
      return;
    }
  }

  const editButton = event.target.closest('[data-edit-id]');
  if (editButton) {
    event.stopPropagation();
    openProjectModal(editButton.dataset.editId);
    return;
  }

  const tab = event.target.closest('[data-tab]');
  if (tab && state.currentProjectId) {
    const project = state.projects.find((p) => p.id === state.currentProjectId);
    if (project) {
      state.activeTab = tab.dataset.tab;
      if (state.activeTab !== 'schedule') state.scheduleEditing = false;
      renderCard(project);
    }
    return;
  }

  const row = event.target.closest('tr[data-project-id]');
  if (row && !event.target.closest('button, a, input, select')) {
    go(`#/projects/${encodeURIComponent(row.dataset.projectId)}`);
  }

  const crmRow = event.target.closest('tr[data-crm-project]');
  if (crmRow && !event.target.closest('button, a, input, select')) {
    go(`#/projects/${encodeURIComponent(crmRow.dataset.crmProject)}`);
  }
});

app.addEventListener('pointerdown', (event) => {
  const handle = event.target.closest('.col-resizer');
  if (handle) startColumnResize(event, handle);
});

app.addEventListener('dblclick', (event) => {
  const handle = event.target.closest('.col-resizer');
  if (handle) {
    event.preventDefault();
    resetColumnWidth(handle.dataset.resizeCol);
  }
});

app.addEventListener('input', (event) => {
  if (event.target.id === 'registry-search') {
    state.filters.q = event.target.value;
    renderRows();
  }
  if (event.target.matches('[data-crm-search]')) {
    state.crmQuery = event.target.value;
    renderCrmRows();
  }
  if (event.target.matches('.schedule-date-input')) {
    event.target.classList.remove('is-invalid');
  }
});

app.addEventListener('change', (event) => {
  const crmStatus = event.target.closest('[data-crm-status]');
  if (crmStatus) {
    state.crmStatus = crmStatus.value;
    renderCrmRows();
    return;
  }

  const filter = event.target.closest('[data-filter]');
  if (filter) {
    state.filters[filter.dataset.filter] = filter.value;
    renderRows();
  }
});

app.addEventListener('keydown', (event) => {
  const resizer = event.target.closest('.col-resizer');
  if (resizer && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
    event.preventDefault();
    const table = resizer.closest('table');
    if (!table) return;
    initializeColumnWidths(table);
    const column = resizer.dataset.resizeCol;
    const current = state.columnWidths[column] || resizer.closest('th').getBoundingClientRect().width;
    const step = event.shiftKey ? 48 : 16;
    const delta = event.key === 'ArrowRight' ? step : -step;
    setColumnWidth(column, current + delta, table);
    saveColumnWidths();
    return;
  }

  const row = event.target.closest('tr[data-project-id]');
  if (row && event.target === row && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    go(`#/projects/${encodeURIComponent(row.dataset.projectId)}`);
    return;
  }

  const crmRow = event.target.closest('tr[data-crm-project]');
  if (crmRow && event.target === crmRow && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    go(`#/projects/${encodeURIComponent(crmRow.dataset.crmProject)}`);
  }
});

dialog.addEventListener('click', (event) => {
  if (event.target.closest('[data-action="modal-close"]')) {
    closeModal();
    return;
  }
  if (event.target === dialog) closeModal();
});

dialog.addEventListener('close', () => {
  state.editingId = null;
  syncModalOpenState();
});

overviewDialog.addEventListener('click', (event) => {
  const pickMedia = event.target.closest('[data-action="pick-media"]');
  if (pickMedia) {
    document.getElementById(`${pickMedia.dataset.media}-image-file`)?.click();
    return;
  }

  const removeMedia = event.target.closest('[data-action="remove-media"]');
  if (removeMedia) {
    const kind = removeMedia.dataset.media;
    const index = Number(removeMedia.dataset.index);
    if (mediaDrafts[kind]) {
      mediaDrafts[kind].splice(index, 1);
      renderMediaEditor(kind);
      setMediaStatus(kind, '');
    }
    return;
  }

  if (event.target.closest('[data-action="close-overview"]')) {
    closeOverviewModal();
    return;
  }
  if (event.target === overviewDialog) closeOverviewModal();
});

overviewDialog.addEventListener('input', (event) => {
  const captionInput = event.target.closest('[data-media-caption]');
  if (!captionInput) return;
  const index = Number(captionInput.dataset.mediaCaption);
  if (mediaDrafts.product[index]) {
    mediaDrafts.product[index].caption = captionInput.value;
  }
});

overviewDialog.addEventListener('change', (event) => {
  const fileInput = event.target.closest('[data-media-file]');
  if (!fileInput) return;
  const file = fileInput.files?.[0];
  fileInput.value = '';
  if (file) processMediaFile(fileInput.dataset.mediaFile, file);
});

overviewDialog.addEventListener('close', () => {
  state.overviewProjectId = null;
  syncModalOpenState();
});

riskDialog.addEventListener('click', (event) => {
  const addRisk = event.target.closest('[data-action="add-risk"]');
  if (addRisk) {
    syncRiskDraftsFromEditor();
    riskDrafts.push(blankRisk());
    renderRiskEditor();
    requestAnimationFrame(() => {
      const inputs = document.querySelectorAll('#risk-editor [data-risk-field="title"]');
      inputs[inputs.length - 1]?.focus();
    });
    return;
  }

  const removeRisk = event.target.closest('[data-action="remove-risk"]');
  if (removeRisk) {
    syncRiskDraftsFromEditor();
    riskDrafts.splice(Number(removeRisk.dataset.index), 1);
    renderRiskEditor();
    return;
  }

  if (event.target.closest('[data-action="close-risks"]')) {
    closeRiskModal();
    return;
  }
  if (event.target === riskDialog) closeRiskModal();
});

riskDialog.addEventListener('close', () => {
  state.riskProjectId = null;
  syncModalOpenState();
});

form.addEventListener('submit', saveProjectFromForm);
overviewForm.addEventListener('submit', saveOverviewFromForm);
riskForm.addEventListener('submit', saveRisksFromForm);

form.addEventListener('input', (event) => {
  if (event.target.classList.contains('is-invalid')) event.target.classList.remove('is-invalid');
  if (event.target.matches('[data-criterion-input]')) updateCriteriaTotal();
});

form.addEventListener('change', (event) => {
  if (event.target.matches('[data-criterion-input]')) updateCriteriaTotal();
});

riskForm.addEventListener('input', (event) => {
  if (event.target.classList.contains('is-invalid')) event.target.classList.remove('is-invalid');
  updateRiskDraftFromField(event.target);
  showRiskFormError('');
});

riskForm.addEventListener('change', (event) => {
  updateRiskDraftFromField(event.target);
});

window.addEventListener('hashchange', route);

window.addEventListener('resize', () => {
  clearTimeout(columnResizeTimer);
  columnResizeTimer = setTimeout(() => {
    syncTableMinWidth();
    updateTableScrollbar();
  }, 100);
});

/* ---------- Init ---------- */

state.projects = loadProjects();
state.columnWidths = loadColumnWidths();
state.criteriaVisible = loadCriteriaVisible();
initFormOptions();
initRiskForm();
initCustomerPicker();
initCriteriaForm();
route();
