// pages/cart/cart.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
        cartData:[], //购物车数据
        totaPrice:0, //选择商品的总金额
        allSelect:false,//是否全选
        totaNum:0 //结算的商品数量
    },
    
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function (options) {
        //判断用户是否有登录
        //获取用户的登录状态
        var isLogin = wx.getStorageSync('isLogin');
        //isLogin为false,说明用户没有登录，不执行加入购物车操作
        if(!isLogin){
            return;//终止以下所有代码
        }
        // 在本地缓存中获取购物车数据
        var cart = wx.getStorageSync('cartListData');
        //调用函数，计算金额
        this.countPrice(cart)
       
        console.log("购物车数据==》",this.data.cartData)
    },
    //单选框选择商品事件
    selectGoods(e){
        //console.log(e)
        //获取当前选中的商品对应下标
        var index=e.currentTarget.dataset.index;
        // console.log(index)
        this.data.cartData[index].checked = !this.data.cartData[index].checked;
        // console.log(this.data.cartData)

        //选择框每次改变时，都要重新计算总金额
        this.countPrice(this.data.cartData)
    },
    //计算结算的总金额
    countPrice(cart){
        //声明初始金额
        var allPrice=0;
        //声明一个变量，假设全选框为选中状态
        var allChange=true;
        //声明一个变量，记录结算的商品数量
        var totaNumber=0;
        cart.forEach( v => {
            //判断当前项的checked是否为true，如果为true则说明该商品是被选择的，所有要累加金额
            if(v.checked){
                allPrice += v.num * v.goods_price;
                totaNumber++;
            }else{
                //else进入则购物车有商品没有被选中，所以全选框处于未选中状态
                allChange=false;
            }
        })
        //当购物车没有商品数据时，全选框值要为false
        allChange=cart.length != 0 ? allChange : false;
        //数据响应
        this.setData({
            totaPrice:allPrice,
            cartData:cart,
            allSelect:allChange,
            totaNum:totaNumber
        })
        //重新修改购物车本缓存数据
        wx.setStorageSync('cartListData', cart)
    },
    //全选框的选择事件
    allSelectChange(e){
        console.log(e)
        //获取全选框当前的选中状态
        //!取反
        this.data.allSelect = !this.data.allSelect;
        //修改购物车的所有商品数据的选择状态与全选择框一致
        this.data.cartData.forEach(v=>{
            v.checked=this.data.allSelect
        })
        console.log(this.data.cartData)
        //调用函数计算金额
        this.countPrice(this.data.cartData)
    },
    //商品数量更改按钮的点击事件
    goodsNumChange(e){
        //console.log(e)
        //获取当前点击的商品对应下标
        var index= e.currentTarget.dataset.index;
        //获取当前是自加商品还是自减商品的状态值
        var msg=e.currentTarget.dataset.msg;

        console.log(index,msg)

        //如果当前商品数量为1，状态值还是-1，则询问用户是否要删除商品
        if (this.data.cartData[index].num == 1 && msg == -1){
            wx.showModal({
              title:"提示",
              content:"是否确认删除商品",
              success:res =>{
                  console.log(res.confirm)
                  if(res.confirm){//说明用户点击的删除
                    //splice():数组的添加删除替换元素api
                    this.data.cartData.splice(index,1);
                    //调用函数，重新计算总金额
                    this.countPrice(this.data.cartData);
                    console.log(this.data.cartData)
                  }
              }
            })
        }else{
            //根据状态值重新累加商品数量
            this.data.cartData[index].num += msg;
            //调用函数，重新计算总金额
            this.countPrice(this.data.cartData);
        }
    },
    //结算按钮点击事件
    payGoods(){
        //如果结算商品数量为0，则不能跳转到支付页面
        if(this.data.totaNum == 0){
            wx.showToast({
                title:'请选择商品',
                icon:"none",
                mask:true
            })
            return;
        }
        //跳转到支付页面
        wx.navigateTo({
            url:"/pages/pay/pay"
        })
    }

    
})