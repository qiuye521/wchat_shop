// pages/addresslist/addresslist.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
        addressData:[]
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        console.log("options==>",options)
        //获取从支付页面跳转过来的表示符，存在全局变量上
        this.isPay = options.ispay || "";
    },

    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
        //获取本地缓存的地址列表数据
        var addressList = wx.getStorageSync('addressList') || [];
        console.log(addressList)
        //数据响应
        this.setData({
            addressData:addressList
        })
    },
    //地址列表点击事件
    selectAddress(e){
        if(this.isPay == ""){
            //说明当前页面不是从支付页面跳转过来的
            return;
        } 
        console.log("支付")
        //获取当前点击的地址对应的下标
        var index=e.currentTarget.dataset.index;
        console.log(index)
        this.data.addressData[index].isSelect = true;
        console.log(this.data.addressData[index])
        //重新修改本地缓存数据
        wx.setStorageSync('addressList', this.data.addressData)
        //返回上一个页面就是支付页面
        wx.navigateBack();
    }

})