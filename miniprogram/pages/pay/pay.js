// pages/pay/pay.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
        totaPrice:0, //选择商品的总金额
        totaNum:0, //结算的商品数量
        payListData:[],//结算的商品数据
        address:{} //用户选择的地址，默认是默认地址
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        //在本地缓存获取购物车商品
        var cartData= wx.getStorageSync('cartListData');
        //查找哪些商品是选择支付
        cartData.forEach(v=>{
            if(v.checked){
                this.data.payListData.push(v);
                //累加结算金额和商品数量
                this.data.totaPrice +=v.num*v.goods_price;
                this.data.totaNum++;
            }
        })
        //数据响应，更改页面数据
        this.setData({
            payListData:this.data.payListData,
            totaNum:this.data.totaNum,
            totaPrice:this.data.totaPrice
        })
        console.log(this.data.payListData)
    },
    onShow:function(){
        //获取地址列表
        var addressList = wx.getStorageSync('addressList');

        //存放默认地址
        var defaultAddress = null;
        //存放选择的地址
        var selectAddress = null;

        addressList.forEach(v=>{
            if(v.isDefault){
                //说明当前项的地址是默认地址
                defaultAddress = v;
            }
            if(v.isSelect){
                //说明当前用户选择的地址
                selectAddress = v;
            }
        })
        //判断地址列表里有没有用户选择的地址
        if(selectAddress !=null){
            console.log(111)
            //说明有用户选择的地址
            //数据响应
            this.setData({
                address:selectAddress
            })
        }else{
            //数据响应
        this.setData({
            address:defaultAddress
        })
    }
        
    },
    onUnload:function(){
        //页面结算关闭时，将选择地址取消
        var addressList = wx.getStorageSync('addressList');
        addressList.forEach(v=>{
            if(v.isSelect){
                v.isSelect=false;
            }
        })
        wx.setStorageSync('addressList', addressList)
    },
    //结算按钮的点击事件
    orderPay(){
        //获取购物车的商品数据
        var cartData = wx.getStorageSync('cartListData');
        //声明一个新的数组，存放没有被结算的商品数据
        var newCart = [];
        cartData.forEach(v=>{
            if(!v.checked){//v.checked 为false说明该商品没有被结算，！取反使条件变为真
                newCart.push(v);
            }
        })
        //重新设置本地缓存的数据
        wx.setStorageSync('cartListData',newCart);

        //显示提示框
        wx.showToast({
            title:'支付成功',
            mask:true,
            success:()=>{
                //提示框显示之后，跳转回到购物车页面
                //延迟装置，可以确保页面跳转是在重新设置本地缓存的数据之后
                setTimeout(function(){
                    //返回上一层页面，也就是购物车
                    wx.navigateBack()
                },600)
            }
        })

    }
    
})