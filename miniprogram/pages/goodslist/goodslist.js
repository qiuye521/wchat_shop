// pages/goodslist/goodslist.js
import {request} from "../../request/index";
Page({

    /**
     * 页面的初始数据
     */
    data: {
        //导航切换栏的数据
        tabsData:[
            {
                tid:0,
                value:"综合",
                isAct:true
            },
            {
                tid:1,
                value:"销量",
                isAct:false
            },
            {
                tid:2,
                value:"价格",
                isAct:false
            }
        ],
        goodsList:[]
    },
    //请求商品列表的默认参数
    requestParams:{
        query:"",     //获取的商品关键字
        cid:"",       //商品的id
        pagenum:1,    //请求到的页码
        pagesize:10   //请求到的每页多少条数据
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        //options:获取页面跳转时传递过来参数
        //console.log("options==>",options)
        //设置请求参数
        this.requestParams.cid=options.cid || "";//如果页面跳转过来的时候没有携带cid则默认为空
        this.requestParams.query=options.query || "";
        console.log(this.requestParams)
        //调用函数
        this.getGoodsList();
    },
    //修改导航标题事件
    setTabsData(e){
        //console.log("修改导航标题事件",e)
        //获取从子组件传递过来的标题下标
        var index=e.detail.index;
        //取消上一个激活的标题
        for(var i = 0;i < this.data.tabsData.length;i++){
            //循环遍历查找上一个激活的标题
            if(this.data.tabsData[i].isAct){
                this.data.tabsData[i].isAct=false;
                break;//取消完毕循环结束
            }
        }
        //设置当前点击的标题数据为激活状态
        this.data.tabsData[index].isAct=true;
        //console.log(this.data.tabsData)
        //数据响应，修改页面上的数据
        this.setData({
            tabsData:this.data.tabsData
        })
    },
    //获取对应的商品列表函数
    getGoodsList(res){
        request({url:"/goods/search",data:this.requestParams})
        .then(res =>{
            console.log("商品列表数据==》",res)
            //根据数据的总数量/每次返回的商品数量 = 可以请求的次数 pagesize=10
            //Math.ceil():向上取整
            //this.totalPage 自定义全局变量
            this.totalPage = Math.ceil(res.total / this.requestParams.pagesize);
            console.log(this.totalPage)
            this.setData({
                //合并this.data.goodsList和res.goods两个数组，并组成新的数组
                goodsList:[...this.data.goodsList,...res.goods]
            })
            console.log(this.data.goodsList)
            //数据处理完毕停止下拉刷新
            wx.stopPullDownRefresh();
        })
    },
    /*页面上拉触底事件的处理函数*/
    onReachBottom:function(){
        //判断请求页码是否大于等于可以请求的次数，如果大于则不再发送请求
        if(this.requestParams.pagenum >= this.totalPage){
            wx.showToast({
                title:'没有数据了',
                icon:"none"
            })
        }else{
            //更改页码
            this.requestParams.pagenum++;
            console.log(this.requestParams)
            //调用函数，根据新的参数再次请求数据
            this.getGoodsList()
        }
    },
    /*页面相关事件处理函数--监听用户下拉动作*/
    onPullDownRefresh:function(){
        //刷新数据的前提要先清空所有数据
        this.setData({
            goodsList:[]
        })
        //请求的数据页码也要回到1
        this.requestParams.pagenum=1;
        //调用函数请求第一页数据
        this.getGoodsList()
    },
})