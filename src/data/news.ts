export interface NewsItem {
  id: number
  title: string
  summary: string
  content: string
  image: string
  date: string
  category: 'company' | 'industry' | 'event' | 'culture'
  views: number
}

export const newsData: NewsItem[] = [
  {
    id: 1,
    title: '茅台集团2024年年度股东大会顺利召开',
    summary: '茅台集团召开年度股东大会，回顾2023年业绩，展望2024年发展战略，董事会成员出席并回答股东提问。',
    content: '茅台集团于今日召开2024年年度股东大会，公司董事长在会上表示，2023年公司实现营业收入同比增长15%，净利润同比增长18%。展望2024年，公司将继续坚持"质量第一"的发展理念，深化供给侧结构性改革，推动高质量发展。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=maotai%20group%20annual%20shareholders%20meeting%20conference%20hall%20professional%20business&image_size=square',
    date: '2024-04-20',
    category: 'company',
    views: 12580
  },
  {
    id: 2,
    title: '茅台荣获"2024年中国酒业年度品牌"称号',
    summary: '在近日举办的中国酒业年度盛典上，茅台凭借卓越的品牌影响力和市场表现，荣获"2024年中国酒业年度品牌"称号。',
    content: '在中国酒业协会主办的2024中国酒业年度盛典上，茅台集团以其深厚的文化底蕴、卓越的产品品质和强大的品牌影响力，成功斩获"2024年中国酒业年度品牌"最高荣誉。评委会表示，茅台作为中国白酒行业的领军品牌，始终坚持品质第一，为行业发展树立了标杆。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=maotai%20winning%20award%20ceremony%20luxury%20golden%20trophy%20celebration&image_size=square',
    date: '2024-04-15',
    category: 'company',
    views: 9865
  },
  {
    id: 3,
    title: '茅台文化体验馆正式落户上海',
    summary: '茅台文化体验馆在上海陆家嘴正式开馆，为消费者提供沉浸式的茅台文化体验，包括历史展示、品鉴体验、文化交流等。',
    content: '茅台文化体验馆上海馆于今日正式开馆，这是茅台在华东地区的首家大型文化体验馆。体验馆位于上海陆家嘴金融中心，占地面积超过2000平方米，集品牌展示、文化传播、品鉴体验、交流互动于一体。馆内设有茅台历史文化馆、产品展示区、品鉴区、VIP会所等多个功能区域。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=maotai%20culture%20experience%20center%20shanghai%20modern%20luxury%20interior%20design&image_size=square',
    date: '2024-04-10',
    category: 'event',
    views: 15320
  },
  {
    id: 4,
    title: '茅台生肖酒（龙年）正式发布',
    summary: '茅台2024龙年生肖纪念酒正式发布，限量发行，以精湛的工艺和独特的设计，成为收藏界新宠。',
    content: '茅台集团今日正式发布2024龙年生肖纪念酒。该款酒以中国传统文化中的龙为主题，瓶身采用精致的龙纹浮雕，包装设计融合了传统与现代元素。龙年生肖酒限量发行，每瓶都配有专属收藏证书，具有极高的收藏价值和文化意义。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=maotai%20dragon%20year%20zodiac%20liquor%20limited%20edition%20golden%20dragon%20design&image_size=square',
    date: '2024-04-05',
    category: 'event',
    views: 21560
  },
  {
    id: 5,
    title: '中国白酒行业发展报告发布，茅台持续领跑',
    summary: '《2023-2024中国白酒行业发展报告》正式发布，报告显示茅台在品牌价值、市场份额、盈利能力等方面继续领跑行业。',
    content: '由中国酒业协会编制的《2023-2024中国白酒行业发展报告》今日正式发布。报告显示，2023年中国白酒行业实现营业收入突破7000亿元，同比增长8.5%。其中，茅台集团以超过1200亿元的营业收入位居行业第一，市场份额达到17.5%，品牌价值评估超过5000亿元，持续领跑中国白酒行业。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20liquor%20industry%20report%20data%20analysis%20business%20charts%20growth&image_size=square',
    date: '2024-04-01',
    category: 'industry',
    views: 8740
  },
  {
    id: 6,
    title: '茅台传统酿造技艺入选国家级非遗名录10周年',
    summary: '今年是茅台酒传统酿造技艺入选国家级非物质文化遗产名录10周年，茅台集团举办系列纪念活动，传承弘扬中华优秀传统文化。',
    content: '2024年是茅台酒传统酿造技艺入选国家级非物质文化遗产名录10周年。茅台集团今日举办系列纪念活动，包括传统酿造技艺展示、非遗传承人座谈、文化论坛等。茅台酒传统酿造技艺包括端午踩曲、重阳投料、九次蒸煮、八次发酵、七次取酒等独特工艺，是中国白酒酿造技艺的杰出代表。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20chinese%20liquor%20brewing%20craftsmanship%20intangible%20cultural%20heritage&image_size=square',
    date: '2024-03-28',
    category: 'culture',
    views: 11230
  }
]

export const newsCategories = [
  { id: 'company', name: '公司动态', icon: 'building' },
  { id: 'industry', name: '行业资讯', icon: 'chart' },
  { id: 'event', name: '活动预告', icon: 'calendar' },
  { id: 'culture', name: '企业文化', icon: 'book' }
]
