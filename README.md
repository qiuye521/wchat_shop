请求路径说明文档

默认请求头： https://api-hmugo-web.itheima.net/api/public/v1


1. 首页轮播图数据

  url: /home/swiperdata

2. 首页导航图标
   url： /home/catitems

3. 首页商品类

  url：/home/floordata

  4. 分类页商品分类数据
  url: /categories


5. 商品列表数据
    url: /goods/search
    参数：  以下参数都不是必须的
      query:"",     获取的商品关键字
      cid:"",       商品的id
      pagenum:1,    请求到的页码
      pagesize:10   请求到的每页多少条数据

6. 商品详情数据
  url: /goods/detail
    参数：
      goods_id: "    商品的id