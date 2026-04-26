export interface TimelineItem {
  id: number
  year: string
  title: string
  description: string
  image?: string
  type: 'milestone' | 'award' | 'event' | 'innovation'
}

export const timelineData: TimelineItem[] = [
  {
    id: 1,
    year: '公元前135年',
    title: '茅台之始',
    description: '据《史记》记载，汉武帝时期，唐蒙出使南越，带回产自仁怀的"枸酱酒"，汉武帝饮后盛赞"甘美之"，这是关于茅台镇酿酒历史的最早记载。',
    type: 'milestone'
  },
  {
    id: 2,
    year: '唐宋时期',
    title: '酿酒兴盛',
    description: '唐宋时期，茅台镇酿酒业已十分兴盛，所产"风曲法酒"被列为贡品。北宋著名诗人黄庭坚曾写下"杨柳春风一杯酒，江湖夜雨十年灯"的名句，盛赞仁怀美酒。',
    type: 'event'
  },
  {
    id: 3,
    year: '1704年',
    title: '"茅台"命名',
    description: '清康熙四十三年，茅台镇"偈盛烧房"将其产酒正式定名为"茅台酒"，茅台酒的品牌名称由此诞生，并沿用至今。',
    type: 'milestone'
  },
  {
    id: 4,
    year: '1862年',
    title: '成义烧房创立',
    description: '华联辉在茅台镇创办"成义烧房"，恢复中断的茅台酒生产，这是近代茅台酒规模化生产的开端，为日后茅台酒的发展奠定了基础。',
    type: 'innovation'
  },
  {
    id: 5,
    year: '1915年',
    title: '巴拿马万国博览会金奖',
    description: '茅台酒参加在美国旧金山举办的巴拿马万国博览会，以"怒掷酒瓶震国威"的传奇故事，一举夺得金奖，从此蜚声国际，成为世界名酒。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=1915%20panama%20pacific%20international%20exposition%20gold%20medal%20maotai%20liquor%20vintage%20photo&image_size=square',
    type: 'award'
  },
  {
    id: 6,
    year: '1951年',
    title: '国营茅台酒厂成立',
    description: '贵州省人民政府将茅台镇的成义、荣和、恒兴三家私营烧房合并，成立国营贵州省茅台酒厂，茅台酒迎来了新的发展时期。',
    type: 'milestone'
  },
  {
    id: 7,
    year: '1952年',
    title: '首届评酒会"国家名酒"',
    description: '在第一届全国评酒会上，茅台酒被评为"国家名酒"，名列八大名酒之首，确立了其在中国白酒行业的领军地位。',
    type: 'award'
  },
  {
    id: 8,
    year: '1975年',
    title: '"国酒"称号',
    description: '茅台酒被确定为中国国宴用酒，成为中国外交礼宾的重要组成部分，被誉为"外交酒"、"和平酒"，见证了众多重要历史时刻。',
    type: 'milestone'
  },
  {
    id: 9,
    year: '1996年',
    title: '贵州茅台酒厂集团成立',
    description: '经贵州省人民政府批准，贵州茅台酒厂改制为贵州茅台酒厂集团有限责任公司，开启了茅台酒集团化、现代化的发展新篇章。',
    type: 'innovation'
  },
  {
    id: 10,
    year: '2001年',
    title: '茅台酒传统工艺入选非遗',
    description: '茅台酒传统酿造技艺被列入首批国家级非物质文化遗产代表作名录，这一独特的传统工艺得到国家层面的保护和传承。',
    type: 'award'
  },
  {
    id: 11,
    year: '2011年',
    title: '贵州茅台集团成立',
    description: '中国贵州茅台酒厂有限责任公司更名为中国贵州茅台酒厂（集团）有限责任公司，进一步确立了其在白酒行业的龙头地位。',
    type: 'milestone'
  },
  {
    id: 12,
    year: '2024年',
    title: '新的征程',
    description: '茅台集团继续坚持"质量第一"的发展理念，深化改革创新，推动高质量发展，向着"打造世界一流企业，树立民族品牌典范"的目标不断迈进。',
    type: 'milestone'
  }
]

export const brandStory = {
  title: '国酒茅台，千年匠心',
  subtitle: 'MAOTAI: A LEGACY OF EXCELLENCE',
  introduction: `茅台酒，产自中国贵州省仁怀市茅台镇，是中国酱香型白酒的典型代表，被誉为"国酒"。茅台镇独特的地理环境、气候条件和微生物群落，为茅台酒的酿造提供了得天独厚的自然条件。

茅台酒的酿造工艺传承千年，采用"12987"传统工艺：即一年一个生产周期，两次投料，九次蒸煮，八次发酵，七次取酒。整个生产过程严格遵循传统工艺，不添加任何外来物质，完全依靠自然发酵和时间沉淀。

茅台酒不仅是一种美酒，更是中华文化的重要载体。自汉代"枸酱酒"至今，茅台酒见证了中国两千多年的历史变迁，承载着中华民族的智慧与情感。从1915年巴拿马万国博览会金奖到今天的世界知名品牌，茅台酒以其卓越的品质和深厚的文化底蕴，赢得了世人的尊重与喜爱。`,
  values: [
    {
      title: '品质至上',
      description: '坚持传统工艺，严格质量标准，每一瓶茅台酒都经过数年陈酿，确保卓越品质。'
    },
    {
      title: '传承创新',
      description: '传承千年酿造技艺，同时不断创新发展，让古老的茅台酒焕发新的生机。'
    },
    {
      title: '社会责任',
      description: '积极履行企业社会责任，推动地方经济发展，保护生态环境，回馈社会。'
    }
  ]
}
