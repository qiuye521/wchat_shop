// app.js
App({
  onLaunch () {
    //设置当前登录状态是未登录
    wx.setStorageSync('isLogin', false);

    //设置购物车商品的选中的状态为false
    var cartListData = wx.getStorageSync('cartListData')||[];
    console.log(cartListData)
    cartListData.forEach(v => {
      if(v.checked){
        v.checked = false;
      }
    })
    wx.setStorageSync('cartListData', cartListData)
    },
    globalData:{
      userInfo:null
    }
  })
