export interface Store {
  id: number
  name: string
  address: string
  phone: string
  hours: string
  city: string
  province: string
  latitude: number
  longitude: number
  type: 'experience' | 'retail' | 'vip'
  features: string[]
  image: string
}

export const stores: Store[] = [
  {
    id: 1,
    name: '茅台文化体验中心（北京旗舰店）',
    address: '北京市朝阳区建国门外大街1号国贸大厦A座1层',
    phone: '010-88888888',
    hours: '10:00 - 22:00',
    city: '北京',
    province: '北京市',
    latitude: 39.9042,
    longitude: 116.4074,
    type: 'experience',
    features: ['产品展示', '品鉴体验', 'VIP服务', '文化展览', '定制服务'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20maotai%20culture%20experience%20center%20beijing%20flagship%20store%20elegant%20interior&image_size=square'
  },
  {
    id: 2,
    name: '茅台文化体验馆（上海陆家嘴店）',
    address: '上海市浦东新区陆家嘴环路1000号恒生银行大厦1层',
    phone: '021-88888888',
    hours: '10:00 - 22:00',
    city: '上海',
    province: '上海市',
    latitude: 31.2304,
    longitude: 121.4737,
    type: 'experience',
    features: ['产品展示', '品鉴体验', 'VIP服务', '文化展览', '商务洽谈'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20luxury%20maotai%20experience%20store%20shanghai%20lujiazui%20premium%20interior&image_size=square'
  },
  {
    id: 3,
    name: '茅台专卖店（广州天河店）',
    address: '广东省广州市天河区天河路385号太古汇商场L2层',
    phone: '020-88888888',
    hours: '10:00 - 22:00',
    city: '广州',
    province: '广东省',
    latitude: 23.1291,
    longitude: 113.2644,
    type: 'retail',
    features: ['产品销售', '正品保证', '礼品包装', '会员服务'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=maotai%20retail%20store%20guangzhou%20modern%20shopping%20mall%20elegant%20display&image_size=square'
  },
  {
    id: 4,
    name: '茅台VIP品鉴中心（深圳南山店）',
    address: '广东省深圳市南山区科技园南路华润城万象天地L1层',
    phone: '0755-88888888',
    hours: '10:00 - 22:00',
    city: '深圳',
    province: '广东省',
    latitude: 22.5431,
    longitude: 114.0579,
    type: 'vip',
    features: ['VIP专属服务', '高端品鉴', '私人定制', '收藏咨询', '会员活动'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vip%20maotai%20tasting%20center%20shenzhen%20luxury%20private%20lounge&image_size=square'
  },
  {
    id: 5,
    name: '茅台文化体验馆（成都春熙路店）',
    address: '四川省成都市锦江区春熙路东段1号IFS国际金融中心L2层',
    phone: '028-88888888',
    hours: '10:00 - 22:00',
    city: '成都',
    province: '四川省',
    latitude: 30.5728,
    longitude: 104.0668,
    type: 'experience',
    features: ['产品展示', '品鉴体验', '文化展览', '川酒文化交流', '会员服务'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=maotai%20culture%20experience%20hall%20chengdu%20chinese%20traditional%20modern%20fusion&image_size=square'
  },
  {
    id: 6,
    name: '茅台专卖店（杭州西湖店）',
    address: '浙江省杭州市上城区湖滨路1号杭州湖滨银泰in77A区1层',
    phone: '0571-88888888',
    hours: '10:00 - 22:00',
    city: '杭州',
    province: '浙江省',
    latitude: 30.2741,
    longitude: 120.1551,
    type: 'retail',
    features: ['产品销售', '正品保证', '礼品包装', '旅游纪念'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=maotai%20store%20hangzhou%20west%20lake%20elegant%20chinese%20style%20interior&image_size=square'
  },
  {
    id: 7,
    name: '茅台文化体验中心（贵阳旗舰店）',
    address: '贵州省贵阳市南明区中华南路1号贵阳国贸广场1层',
    phone: '0851-88888888',
    hours: '10:00 - 22:00',
    city: '贵阳',
    province: '贵州省',
    latitude: 26.6470,
    longitude: 106.6302,
    type: 'experience',
    features: ['品牌总部展示', '原产地体验', '深度品鉴', '工艺展示', 'VIP服务'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=maotai%20headquarters%20experience%20center%20guiyang%20premium%20guizhou%20culture&image_size=square'
  },
  {
    id: 8,
    name: '茅台VIP品鉴中心（南京新街口店）',
    address: '江苏省南京市秦淮区中山南路2号南京新街口金鹰国际购物中心L1层',
    phone: '025-88888888',
    hours: '10:00 - 22:00',
    city: '南京',
    province: '江苏省',
    latitude: 32.0603,
    longitude: 118.7969,
    type: 'vip',
    features: ['VIP专属服务', '高端品鉴', '私人定制', '收藏咨询', '商务会所'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20vip%20maotai%20club%20nanjing%20premium%20business%20lounge&image_size=square'
  }
]

export const cities = ['北京', '上海', '广州', '深圳', '成都', '杭州', '贵阳', '南京', '重庆', '武汉', '西安', '天津']

export const storeTypes = [
  { id: 'all', name: '全部门店', icon: 'store' },
  { id: 'experience', name: '文化体验中心', icon: 'museum' },
  { id: 'retail', name: '授权专卖店', icon: 'shop' },
  { id: 'vip', name: 'VIP品鉴中心', icon: 'diamond' }
]
