// index.js
//导入自己封装的请求方法
import { request } from "../../request/index"

Page({
  /**
   * 页面的初始数据
   */
  data: {
    swiperData:[],//存放轮播图数据
    catitemsData:[],//存放导航图表数据
    floorData:[] //存放商品分类数据
  },
/**
 * 生命周期函数--监听页面加载
 */
  onLoad:function(options){
    //调用函数，this指向最大的对象Page
    this.getSwiperData();
    this.getCatitems();
    this.getFloorDada();
  },
  //获取轮播图数据的函数
  //getSwiperData:function(){}
   getSwiperData(){
    // //发送网络请求
    // wx.request({
    //   url:'https://api-hmugo-web.itheima.net/api/public/v1/home/swiperdata',
    //   success:(res)=>{
    //     console.log("请求成功==》",res)
    //     //数据更新，响应式更新页面数据
    //     this.setData({
    //       swiperData:res.data.message
    //     })
    //     // console.log(this.data.swiperData)
    //   },
    //   fail:(err)=>{
    //     console.log("请求失败==》",err)
    //   }
    // })
    request({url:"/home/swiperdata"})
    .then(res=>{
      console.log("res==>",res)
      //数据更新，响应式更新页面数据
      this.setData({
        swiperData:res
      })
    })
  
  // request({url:"/home/swiperdata"}).then(res =>{
  //   console.log("轮播图res==>",res)
  //   //数据更新，响应式更新页面数据
  //   this.setData({
  //     swiperData:res
  //   })
  // })
},
  //获取导航图标函数
  getCatitems(){
    //发送网络请求
    // wx.request({
    //   url:'https://api-hmugo-web.itheima.net/api/public/v1/home/catitems',
    //   success:(res)=>{
    //     console.log("请求成功==》",res)
    //     //数据更新，响应式更新页面数据
    //     this.setData({
    //       catitemsData:res.data.message
    //     })
    //     console.log("导航数据==》",this.data.catitemsData)
    //   },
    //   fail:(err)=>{
    //     console.log("请求失败==》",err)
    //   }
    // })
    request({url:"/home/catitems"})
    .then(res=>{
      console.log("res==>",res)
      //数据更新，响应式更新页面数据
      this.setData({
        catitemsData:res
      })
    })
  },
  //获取商品分类数据函数
  getFloorDada(){
    // wx.request({
    //   url:'https://api-hmugo-web.itheima.net/api/public/v1/home/floordata',
    //   success:(res)=>{
    //     console.log("请求成功1==》",res)
    //     //数据更新，响应式更新页面数据
    //     this.setData({
    //       floorData:res.data.message
    //     })
    //     console.log("商品分类==》",this.data.floorData)
    //   },
    //   fail:(err)=>{
    //     console.log("请求失败==》",err)
    //   }
    // })
    request({url:"/home/floordata"})
    .then(res=>{
      console.log("res==>",res)
      //数据更新，响应式更新页面数据
      this.setData({
        floorData:res
      })
    })
  },
});
