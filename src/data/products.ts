export interface Product {
  id: number
  name: string
  englishName: string
  description: string
  price: string
  year?: number
  image: string
  category: 'classic' | 'vintage' | 'limited' | 'custom'
  specs: {
    alcohol: string
    volume: string
    origin: string
    storage: string
  }
}

export const products: Product[] = [
  {
    id: 1,
    name: '飞天茅台',
    englishName: 'Feitian Moutai',
    description: '国酒之魂，历经千年工艺传承，采用传统固态发酵法酿制，酒液清澈透明，酱香突出，幽雅细腻，酒体醇厚，回味悠长。',
    price: '¥2,899',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=premium%20chinese%20maotai%20liquor%20bottle%20elegant%20golden%20packaging%20luxury%20presentation&image_size=square',
    category: 'classic',
    specs: {
      alcohol: '53% vol',
      volume: '500ml',
      origin: '贵州茅台镇',
      storage: '阴凉干燥处保存'
    }
  },
  {
    id: 2,
    name: '五星茅台',
    englishName: 'Five-Star Moutai',
    description: '传承经典，匠心独运。五星茅台作为茅台酒的经典系列，以其卓越的品质和独特的口感，成为中国白酒的标杆之作。',
    price: '¥2,699',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20five%20star%20maotai%20chinese%20liquor%20bottle%20premium%20red%20gold%20packaging&image_size=square',
    category: 'classic',
    specs: {
      alcohol: '53% vol',
      volume: '500ml',
      origin: '贵州茅台镇',
      storage: '阴凉干燥处保存'
    }
  },
  {
    id: 3,
    name: '茅台王子酒',
    englishName: 'Moutai Prince',
    description: '王子风范，亲民之选。茅台王子酒秉承茅台酒传统工艺，口感醇厚，价格亲民，是日常品鉴和宴请宾客的理想选择。',
    price: '¥399',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=maotai%20prince%20chinese%20liquor%20bottle%20elegant%20blue%20gold%20design&image_size=square',
    category: 'classic',
    specs: {
      alcohol: '53% vol',
      volume: '500ml',
      origin: '贵州茅台镇',
      storage: '阴凉干燥处保存'
    }
  },
  {
    id: 4,
    name: '茅台迎宾酒',
    englishName: 'Moutai Welcome',
    description: '迎宾之道，礼尚往来。茅台迎宾酒以其温和的口感和适中的价位，成为商务宴请和家庭聚会的首选佳酿。',
    price: '¥299',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=maotai%20welcome%20chinese%20liquor%20bottle%20traditional%20red%20packaging&image_size=square',
    category: 'classic',
    specs: {
      alcohol: '53% vol',
      volume: '500ml',
      origin: '贵州茅台镇',
      storage: '阴凉干燥处保存'
    }
  },
  {
    id: 5,
    name: '15年陈年茅台',
    englishName: '15-Year Aged Moutai',
    description: '时光沉淀，岁月留香。15年陈年茅台酒，历经十五年的窖藏陈化，酒体更加醇厚丰满，口感更加细腻优雅，是收藏与品鉴的珍品。',
    price: '¥8,999',
    year: 15,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=15%20year%20aged%20maotai%20premium%20chinese%20liquor%20vintage%20wooden%20box%20luxury&image_size=square',
    category: 'vintage',
    specs: {
      alcohol: '53% vol',
      volume: '500ml',
      origin: '贵州茅台镇',
      storage: '专业酒窖收藏'
    }
  },
  {
    id: 6,
    name: '30年陈年茅台',
    englishName: '30-Year Aged Moutai',
    description: '三十年磨一剑，匠心铸就传奇。30年陈年茅台酒，酒体金黄透亮，酱香馥郁持久，口感醇厚细腻，余韵悠长，是白酒中的极品。',
    price: '¥28,999',
    year: 30,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=30%20year%20aged%20maotai%20ultra%20premium%20chinese%20liquor%20golden%20ceramic%20bottle&image_size=square',
    category: 'vintage',
    specs: {
      alcohol: '53% vol',
      volume: '500ml',
      origin: '贵州茅台镇',
      storage: '专业酒窖收藏'
    }
  },
  {
    id: 7,
    name: '50年陈年茅台',
    englishName: '50-Year Aged Moutai',
    description: '半世传奇，稀世珍藏。50年陈年茅台酒，历经五十年的岁月洗礼，酒体如琥珀般晶莹剔透，口感如丝般顺滑，是白酒收藏界的皇冠明珠。',
    price: '¥99,999',
    year: 50,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=50%20year%20aged%20maotai%20legendary%20chinese%20liquor%20amber%20crystal%20luxury%20collection&image_size=square',
    category: 'vintage',
    specs: {
      alcohol: '53% vol',
      volume: '500ml',
      origin: '贵州茅台镇',
      storage: '专业酒窖收藏'
    }
  },
  {
    id: 8,
    name: '茅台生肖纪念酒',
    englishName: 'Moutai Zodiac Collection',
    description: '十二生肖，岁岁珍藏。茅台生肖纪念酒系列，以中国传统十二生肖为主题，每年限量发行，集文化价值与收藏价值于一身。',
    price: '¥4,999',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=maotai%20zodiac%20collection%20chinese%20liquor%20limited%20edition%20artistic%20design&image_size=square',
    category: 'limited',
    specs: {
      alcohol: '53% vol',
      volume: '500ml',
      origin: '贵州茅台镇',
      storage: '专业收藏'
    }
  },
  {
    id: 9,
    name: '茅台定制酒',
    englishName: 'Customized Moutai',
    description: '专属定制，尊贵独享。茅台定制酒服务，为您打造独一无二的专属佳酿，从包装设计到酒体选择，彰显您的尊贵品味。',
    price: '¥5,999起',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=customized%20maotai%20chinese%20liquor%20personalized%20luxury%20engraved%20bottle&image_size=square',
    category: 'custom',
    specs: {
      alcohol: '53% vol',
      volume: '500ml',
      origin: '贵州茅台镇',
      storage: '阴凉干燥处保存'
    }
  }
]

export const heroSlides = [
  {
    id: 1,
    title: '国酒茅台',
    subtitle: '千年匠心 · 传世佳酿',
    description: '源自贵州茅台镇，历经千年工艺传承，以独特的酱香风味享誉世界',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20maotai%20liquor%20brand%20hero%20banner%20golden%20chinese%20style%20elegant%20atmosphere&image_size=landscape_16_9',
    productId: 1
  },
  {
    id: 2,
    title: '陈年珍藏',
    subtitle: '岁月沉淀 · 历久弥香',
    description: '15年、30年、50年陈年茅台酒，时光赋予的珍贵礼物',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vintage%20aged%20maotai%20liquor%20collection%20premium%20chinese%20wine%20cellar&image_size=landscape_16_9',
    productId: 5
  },
  {
    id: 3,
    title: '文化传承',
    subtitle: '东方神韵 · 国酒之魂',
    description: '承载中华千年酒文化，茅台不仅是美酒，更是文化的象征',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20chinese%20wine%20culture%20maotai%20heritage%20ancient%20craftsmanship&image_size=landscape_16_9',
    productId: 2
  }
]
