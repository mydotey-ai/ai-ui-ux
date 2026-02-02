// Mock数据库
export const mockData = {
  stores: [
    {
      id: 1,
      name: '川香园(世纪大道店)',
      image: 'https://picsum.photos/400/300?random=1',
      rating: 4.8,
      distance: '500m',
      deliveryTime: '30分钟',
      minPrice: 20,
      tags: ['川菜', '快餐'],
      description: '正宗川菜，麻辣鲜香',
      phone: '021-12345678',
      address: '浦东新区世纪大道1000号',
      businessHours: '09:00-22:00',
      notice: '本店支持堂食和外卖，欢迎光临！'
    },
    {
      id: 2,
      name: '粤味轩(陆家嘴店)',
      image: 'https://picsum.photos/400/300?random=2',
      rating: 4.6,
      distance: '800m',
      deliveryTime: '40分钟',
      minPrice: 30,
      tags: ['粤菜', '海鲜'],
      description: '地道粤菜，新鲜海鲜',
      phone: '021-87654321',
      address: '浦东新区陆家嘴环路500号',
      businessHours: '10:00-23:00',
      notice: '新店开业，全场8折优惠！'
    },
    {
      id: 3,
      name: '老北京炸酱面',
      image: 'https://picsum.photos/400/300?random=3',
      rating: 4.5,
      distance: '1.2km',
      deliveryTime: '35分钟',
      minPrice: 15,
      tags: ['面食', '快餐'],
      description: '传统北京小吃',
      phone: '021-11223344',
      address: '浦东新区张江路200号',
      businessHours: '08:00-21:00',
      notice: '本店使用优质食材，放心食用'
    }
  ],

  categories: [
    { id: 1, name: '热销', icon: 'fire-o' },
    { id: 2, name: '新品', icon: 'gift-o' },
    { id: 3, name: '主食', icon: 'shopping-cart-o' },
    { id: 4, name: '小吃', icon: 'smile-o' },
    { id: 5, name: '饮品', icon: 'coffee-o' },
    { id: 6, name: '套餐', icon: 'bag-o' }
  ],

  dishes: [
    // 热销
    {
      id: 1,
      storeId: 1,
      categoryId: 1,
      name: '水煮鱼',
      image: 'https://picsum.photos/300/300?random=11',
      price: 68.00,
      originalPrice: 78.00,
      sales: 1234,
      description: '精选草鱼，麻辣鲜香，配料丰富',
      tags: ['招牌', '辣'],
      stock: 50
    },
    {
      id: 2,
      storeId: 1,
      categoryId: 1,
      name: '宫保鸡丁',
      image: 'https://picsum.photos/300/300?random=12',
      price: 38.00,
      sales: 856,
      description: '川菜经典，鸡肉嫩滑，花生酥脆',
      tags: ['经典', '微辣'],
      stock: 100
    },
    {
      id: 3,
      storeId: 1,
      categoryId: 1,
      name: '麻婆豆腐',
      image: 'https://picsum.photos/300/300?random=13',
      price: 28.00,
      sales: 678,
      description: '家常豆腐，麻辣可口',
      tags: ['素菜', '辣'],
      stock: 80
    },
    // 新品
    {
      id: 4,
      storeId: 1,
      categoryId: 2,
      name: '蒜香小龙虾',
      image: 'https://picsum.photos/300/300?random=14',
      price: 88.00,
      sales: 234,
      description: '时令新品，肉质鲜美',
      tags: ['新品', '海鲜'],
      stock: 30
    },
    {
      id: 5,
      storeId: 1,
      categoryId: 2,
      name: '酸菜鱼',
      image: 'https://picsum.photos/300/300?random=15',
      price: 58.00,
      sales: 156,
      description: '酸辣开胃，鱼肉细嫩',
      tags: ['新品', '微辣'],
      stock: 40
    },
    // 主食
    {
      id: 6,
      storeId: 1,
      categoryId: 3,
      name: '扬州炒饭',
      image: 'https://picsum.photos/300/300?random=16',
      price: 18.00,
      sales: 567,
      description: '粒粒分明，配料丰富',
      tags: ['主食'],
      stock: 100
    },
    {
      id: 7,
      storeId: 1,
      categoryId: 3,
      name: '担担面',
      image: 'https://picsum.photos/300/300?random=17',
      price: 22.00,
      sales: 445,
      description: '四川特色面食，香辣美味',
      tags: ['主食', '辣'],
      stock: 80
    },
    {
      id: 8,
      storeId: 1,
      categoryId: 3,
      name: '米饭',
      image: 'https://picsum.photos/300/300?random=18',
      price: 3.00,
      sales: 999,
      description: '优质大米，松软可口',
      tags: ['主食'],
      stock: 200
    },
    // 小吃
    {
      id: 9,
      storeId: 1,
      categoryId: 4,
      name: '口水鸡',
      image: 'https://picsum.photos/300/300?random=19',
      price: 32.00,
      sales: 423,
      description: '鸡肉鲜嫩，酱汁浓郁',
      tags: ['凉菜'],
      stock: 60
    },
    {
      id: 10,
      storeId: 1,
      categoryId: 4,
      name: '夫妻肺片',
      image: 'https://picsum.photos/300/300?random=20',
      price: 35.00,
      sales: 334,
      description: '经典川味凉菜',
      tags: ['凉菜', '辣'],
      stock: 50
    },
    // 饮品
    {
      id: 11,
      storeId: 1,
      categoryId: 5,
      name: '鲜榨橙汁',
      image: 'https://picsum.photos/300/300?random=21',
      price: 15.00,
      sales: 567,
      description: '新鲜橙子现榨，维C丰富',
      tags: ['饮品'],
      stock: 100
    },
    {
      id: 12,
      storeId: 1,
      categoryId: 5,
      name: '柠檬茶',
      image: 'https://picsum.photos/300/300?random=22',
      price: 12.00,
      sales: 678,
      description: '清爽解腻，酸甜可口',
      tags: ['饮品'],
      stock: 100
    },
    {
      id: 13,
      storeId: 1,
      categoryId: 5,
      name: '可乐',
      image: 'https://picsum.photos/300/300?random=23',
      price: 6.00,
      sales: 890,
      description: '经典饮品',
      tags: ['饮品'],
      stock: 200
    },
    // 套餐
    {
      id: 14,
      storeId: 1,
      categoryId: 6,
      name: '双人套餐',
      image: 'https://picsum.photos/300/300?random=24',
      price: 128.00,
      originalPrice: 158.00,
      sales: 234,
      description: '水煮鱼+宫保鸡丁+2份米饭+2杯饮料',
      tags: ['套餐', '优惠'],
      stock: 30
    },
    {
      id: 15,
      storeId: 1,
      categoryId: 6,
      name: '单人商务套餐',
      image: 'https://picsum.photos/300/300?random=25',
      price: 48.00,
      originalPrice: 58.00,
      sales: 456,
      description: '主菜+米饭+小菜+饮料',
      tags: ['套餐', '快餐'],
      stock: 50
    }
  ],

  orders: []
}

// 生成订单号
export const generateOrderNo = () => {
  return 'ORD' + Date.now() + Math.floor(Math.random() * 1000)
}

// 模拟网络延迟
export const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms))
