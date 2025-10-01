// index.js


// 获取应用实例
const app = getApp()

Page({
  data: {
    info:'hello world',
    imgSrc: 'http://www.itheima.com/images/logo.png',
    randomNum:Math.random()*10,
    randomNum:Math.random().toFixed(2),
    count:0,
    type:1,
    msg:'你好',
    flag:true,
    userlist:[
      {id:1,name:'小红'},
      {id:2,name:'小黄'}
    ]
  },
  get(){
    wx.request({
      url: 'https://www.escook.cn/api/get',
      method:'GET',
      data:{
        name:'zs',
        age:23
      },
      success:(res)=>{
        console.log(res)
      }
    })
  }
  
  // countc(){
  //   this.setData({
  //     count:this.data.count + 1,
  //   })
  // },
  // iptn(e){
  //   this.setData({
  //     msg:e.detail.value
  //   })
  // }
      }
    )
  