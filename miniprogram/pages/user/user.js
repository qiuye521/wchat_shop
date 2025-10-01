// pages/user/user.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
        userInfo:{}
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {

    },
    getUserInfo(){
        wx.getUserProfile({
            desc:"用于完善用户资料",
            success:res =>{
                console.log("用户授权成功=》",res)
                //数据响应修改用户信息
                this.setData({
                    userInfo:res.userInfo
                })
                //授权登录成功后在本地缓存中记录
                wx.setStorageSync('isLogin',true)
            },
            fail:err =>{
                console.log("用户拒绝授权==》",err)
            }
        })
    }
})