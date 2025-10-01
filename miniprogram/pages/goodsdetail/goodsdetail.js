// pages/goodsdetail/goodsdetail.js
import {request} from "../../request/index";
Page({

    /**
     * 页面的初始数据
     */
    data: {
        goodsDetail:{}
    },
    goodsInfo:{},
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        //console.log(options)
        //调用函数传递商品id
        this.getGoodsDetail(options.goods_id);
    },
    //获取商品详情数据函数
    getGoodsDetail(id){
        console.log(id)
        request({url:"/goods/detail",data:{goods_id:id}})
        .then(res=>{
            // console.log(res)
            //将详情赋值给全局变量info
            this.goodsInfo=res;
            // 数据响应，修改页面数据
            this.setData({
                goodsDetail:{
                    goods_name:res.goods_name,
                    goods_price:res.goods_price,
                    pics:res.pics,
                    goods_introduce:res.goods_introduce
                }
            })
            // console.log(this.data.goodsDetail)
        })
    },
    // 加入购物车事件
    addCartData(){
        //获取用户的登录状态
        var isLogin=wx.getStorageSync('isLogin');
        //isLogin为false,说明用户没有登录，不执行加入购物车操作
        if(!isLogin){
            wx.showToast({
                title:'请先登录',
                icon:"none",
                mask:true
            })
            return; //终止以下所有代码
        }
        // 在本地缓存中获取购物车数据
        // 如果本地缓存没有cartListDaTa数据，则默认返回空数组[]
        var cartData =wx.getStorageSync('cartListData')|| [];
        console.log("cartData==>",cartData)
        console.log("this.goodsInfo==>",this.goodSInfo)
        //标识符，标识该商品是否存在购物车上，-1：表示不存在
        var index=-1;
        //循环遍历购物车的数据，查看当前商品是否存在购物车中，如果存在则商品数量加1，不存在则给购物车添加该商品数据数量加1
        cartData.forEach((v,i)=>{
            //v:表示遍历数组的每一项元素，i:指的是当前项的下标
            console.log(v,i)
            if(this.goodsInfo.goods_id == v.goods_id){
                //条件成立则说明该商品存在购物车中
                index=i;
            }
        })
        if(index == -1){
            this.goodsInfo.num = 1;//商品数量为1
            this.goodsInfo.checked=false; //购物车中是否选择结算，默认不选择
            cartData.push(this.goodsInfo);//添加当前商品数据
        }else{
            cartData[index].num++;//购物车存在该商品，商品数量加1
        }
        //将购物车数据缓存本地缓存中
        wx.setStorageSync('cartListData', cartData)
        }
})