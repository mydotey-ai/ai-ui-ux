// Mock数据库
export const mockData = {
  stores: [
    {
      id: 1,
      name: '川香园(世纪大道店)',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=300&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop',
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
    },
    {
      id: 4,
      name: '日式料理小筑',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
      rating: 4.7,
      distance: '600m',
      deliveryTime: '25分钟',
      minPrice: 50,
      tags: ['日料', '寿司'],
      description: '新鲜刺身，精致寿司',
      phone: '021-22334455',
      address: '浦东新区银城中路800号',
      businessHours: '11:00-22:00',
      notice: '每日新鲜空运食材，品质保证'
    },
    {
      id: 5,
      name: '巴蜀麻辣烫',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
      rating: 4.4,
      distance: '300m',
      deliveryTime: '20分钟',
      minPrice: 15,
      tags: ['麻辣烫', '快餐'],
      description: '地道麻辣烫，自选食材',
      phone: '021-33445566',
      address: '浦东新区世纪大道950号',
      businessHours: '10:00-23:00',
      notice: '午餐时段优惠中'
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
      image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=300&h=300&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1603073163308-9fa2b6e6c1b1?w=300&h=300&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1633245412423-548017c2f39c?w=300&h=300&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1559564484-e48c1b4d5bdc?w=300&h=300&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=300&h=300&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=300&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=300&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=300&h=300&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=300&h=300&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=300&h=300&fit=crop',
      price: 35.00,
      sales: 334,
      description: '经典川味凉菜',
      tags: ['凉菜', '辣'],
      stock: 50
    },
    {
      id: 16,
      storeId: 1,
      categoryId: 4,
      name: '香辣鸭脖',
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=300&h=300&fit=crop',
      price: 28.00,
      sales: 380,
      description: '香辣入味，越嚼越香',
      tags: ['小吃', '辣'],
      stock: 70
    },
    {
      id: 17,
      storeId: 1,
      categoryId: 4,
      name: '脆皮春卷',
      image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=300&h=300&fit=crop',
      price: 18.00,
      sales: 290,
      description: '外酥里嫩，馅料丰富',
      tags: ['小吃'],
      stock: 90
    },
    // 饮品
    {
      id: 11,
      storeId: 1,
      categoryId: 5,
      name: '鲜榨橙汁',
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300&h=300&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=300&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=300&h=300&fit=crop',
      price: 6.00,
      sales: 890,
      description: '经典饮品',
      tags: ['饮品'],
      stock: 200
    },
    {
      id: 18,
      storeId: 1,
      categoryId: 5,
      name: '冰镇酸梅汤',
      image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&h=300&fit=crop',
      price: 10.00,
      sales: 520,
      description: '传统饮品，清凉解暑',
      tags: ['饮品'],
      stock: 120
    },
    // 套餐
    {
      id: 14,
      storeId: 1,
      categoryId: 6,
      name: '双人套餐',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&h=300&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300&h=300&fit=crop',
      price: 48.00,
      originalPrice: 58.00,
      sales: 456,
      description: '主菜+米饭+小菜+饮料',
      tags: ['套餐', '快餐'],
      stock: 50
    },
    {
      id: 19,
      storeId: 1,
      categoryId: 6,
      name: '家庭聚餐套餐',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=300&h=300&fit=crop',
      price: 288.00,
      originalPrice: 358.00,
      sales: 145,
      description: '水煮鱼+蒜香小龙虾+宫保鸡丁+麻婆豆腐+4份米饭+4杯饮料',
      tags: ['套餐', '优惠', '家庭装'],
      stock: 20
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
