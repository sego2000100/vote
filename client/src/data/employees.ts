export interface Employee {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface Nomination {
  id: string;
  title: string;
  description: string;
  gemColor: string;
  candidates: Employee[];
}

import img1 from '@assets/stock_images/diverse_professional_ff611a1c.jpg';
import img2 from '@assets/stock_images/diverse_professional_8447e1ce.jpg';
import img3 from '@assets/stock_images/diverse_professional_6a3ab786.jpg';
import img4 from '@assets/stock_images/diverse_professional_43b240d1.jpg';
import img5 from '@assets/stock_images/diverse_professional_8fd9914f.jpg';
import img6 from '@assets/stock_images/diverse_professional_62fad63d.jpg';
import img7 from '@assets/stock_images/diverse_professional_1f4c670a.jpg';
import img8 from '@assets/stock_images/diverse_professional_5bf5caf4.jpg';
import img9 from '@assets/stock_images/diverse_professional_13309647.jpg';
import img10 from '@assets/stock_images/diverse_professional_fd12e073.jpg';

const allImages = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10];

const firstNames = ["Елена", "Дмитрий", "Сара", "Майкл", "Джессика", "Дэвид", "Анна", "Джеймс", "Мария", "Роберт", "Алекс", "Ольга", "Джон", "Линда", "Питер"];
const lastNames = ["Воронова", "Волков", "Чен", "Росс", "Пирсон", "Ким", "Соколова", "Уилсон", "Гарсия", "Фокс", "Иванов", "Петрова", "Смит", "Джонс", "Ли"];
const roles = [
  "Старший Дизайнер", 
  "Менеджер Проектов", 
  "Руководитель Маркетинга", 
  "Технический Лидер", 
  "Операционный Директор", 
  "Разработчик", 
  "HR Директор", 
  "Руководитель Продаж", 
  "Креативный Директор", 
  "Владелец Продукта"
];

// Helper to generate random candidates
function generateCandidates(count: number, startIndex: number): Employee[] {
  return Array.from({ length: count }).map((_, i) => {
    const idx = (startIndex + i) % allImages.length;
    const nameIdx = (startIndex + i) % firstNames.length;
    return {
      id: `emp-${startIndex}-${i}`,
      name: `${firstNames[nameIdx]} ${lastNames[nameIdx]}`,
      role: roles[idx % roles.length],
      image: allImages[idx]
    };
  });
}

export const nominations: Nomination[] = [
  {
    id: "n1",
    title: "Наставник года",
    description: "За активную помощь новичкам, коллегам, готовность делиться знаниями и опытом",
    gemColor: "from-emerald-400 to-green-600", // Emerald for growth/mentorship
    candidates: generateCandidates(6, 0)
  },
  {
    id: "n2",
    title: "Гений эффективности",
    description: "За оптимизацию процессов и внедрение идей, которые сэкономили время и ресурсы компании",
    gemColor: "from-blue-100 to-blue-300", // Diamond/Clear for efficiency/clarity
    candidates: generateCandidates(6, 6)
  },
  {
    id: "n3",
    title: "Миссия выполнима",
    description: "За безупречное выполнение самого сложного и амбициозного проекта года",
    gemColor: "from-red-500 to-rose-700", // Ruby for ambition/action
    candidates: generateCandidates(6, 12)
  },
  {
    id: "n4",
    title: "Мастер коммуникации",
    description: "За умение выстраивать диалог между отделами и находить общий язык с любым коллегой и клиентом",
    gemColor: "from-gray-200 to-white", // Quartz for transparency/communication
    candidates: generateCandidates(6, 18)
  },
  {
    id: "n5",
    title: "Самый клиент ориентированный сервис",
    description: "За исключительную работу с клиентами, получившую самые восторженные отзывы",
    gemColor: "from-blue-600 to-indigo-700", // Sapphire for trust/service
    candidates: generateCandidates(6, 24)
  },
  {
    id: "n6",
    title: "Железная логика",
    description: "За сотрудника, чье аналитическое мышление и структурированный подход помогли принять ключевое решение",
    gemColor: "from-gray-700 to-slate-900", // Onyx/Iron for logic/strength
    candidates: generateCandidates(6, 30)
  },
  {
    id: "n7",
    title: "Эксперт года",
    description: "За специалиста, чья техническая или экспертная работа всегда безупречна",
    gemColor: "from-purple-400 to-violet-600", // Amethyst for expertise/royalty
    candidates: generateCandidates(6, 36)
  },
  {
    id: "n8",
    title: "Герой невидимого фронта",
    description: "За сотрудника бэк-офиса, чья техническая работа часто остается «за кадром», но критически важна для всех",
    gemColor: "from-cyan-300 to-blue-400", // Aquamarine for unseen depth
    candidates: generateCandidates(6, 42)
  },
  {
    id: "n9",
    title: "Хранитель знаний",
    description: "За сотрудника, к которому все обращаются за советом, и который всегда помнит, «как мы это делали в прошлый раз»",
    gemColor: "from-yellow-400 to-orange-500", // Topaz/Amber for history/preservation
    candidates: generateCandidates(6, 48)
  },
  {
    id: "n10",
    title: "Сердце компании",
    description: "За невероятную душевность, заботу о коллегах и создание теплой атмосферы в коллективе",
    gemColor: "from-pink-300 to-rose-300", // Opal/Rose for heart/warmth
    candidates: generateCandidates(6, 54)
  }
];
