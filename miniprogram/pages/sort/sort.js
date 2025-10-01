// pages/sort/sort.js
import { request} from "../../request/index";
Page({
    /**
     * 页面的初始数据
     */
    data: {
        leftMenuData:[],//存放左边菜单数据
        rightContent:[],//存放右边商品数据
        allSortData:[],//存放所有分类数据
        currentIndex: 0, //默认激活的下标值
        scrollTop:0 //右边菜单的滚动条的位置
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        //调用函数
        this.getSortData();
    },
    //获取商品分类数据
    getSortData(){
        request({url:"/categories"})
        .then(res=>{
            var leftMenu =[];
            console.log("右边商品",res)
            res.forEach(v=>{
                //V：数组的当前项
                //push:向数组添加一个新项目
                leftMenu.push(v.cat_name);
            })
            //数据响应
            this.setData({
                leftMenuData:leftMenu,
                rightContent:res[0].children,
                allSortData:res
            })
            console.log(res)
            console.log(this.data.leftMenuData,this.data.rightContent)
        })
    },
    //左边菜单点击事件
    leftMenuTap(e){
        //e:事件对象event
        console.log(e)
        console.log("左边=》",e)
        //获取当前点击的菜单对应的下标
        var index=e.currentTarget.dataset.index;
        //数据响应
        this.setData({
            currentIndex:index,
            rightContent:this.data.allSortData[index].children,
            scrollTop:0 //重新设置右边菜单的滚动条位置
        })
    }
})