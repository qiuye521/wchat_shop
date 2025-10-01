// pages/add_address/add_address.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
        //新加地地址信息
        addressInfo:{
            name:"",
            phone:"",
            detailAddress:"",
            isDefault:false, //是否默认地址
            isSelect:false //用户是否选择该地址
        }
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {

    },
    getAddressInfo(e){
        //console.log(e)
        //获取当前修改的属性名
        var type = e.currentTarget.dataset.type;
        //获取输入的值
        var val =e.detail.value;
        console.log(type,val)
        //判断属性名是否是设置默认地址的属性名，如果是，则取反原本值获取
        if(type == "isDefault"){
            this.data.addressInfo.isDefault = !this.data.addressInfo.isDefault;
        }else{
            this.data.addressInfo[type] = val;
        }
        console.log(this.data.addressInfo)
    },
    //保存地址
    saveAddress(){
        //延迟保存触发
        setTimeout(()=>{
            if(this.data.addressInfo.name == ""){
            wx.showToast({
              title: '收货人不能为空',
              icon:"none",
              duration:1000,//提示框显示时间
              mask:true
            })
            return;
        }
        if(this.data.addressInfo.phone==""){
            wx.showToast({
              title: '手机号码不能为空',
              icon:"none",
              duration:1000,
              mask:true
            })
            return;
        }
        if(this.data.addressInfo.detailAddress == ""){
            wx.showToast({
              title: '详细地址不能为空',
              icon:"none",
              duration:1000,
              mask:true
            })
            return;
        }
        //console.log("保存地址")
        //获取本地缓存的地址列表
        var addressList = wx.getStorageSync('addressList') || [];
        //如果用户将新地址设为默认地址，则要查找上一个默认地址，并且取消该地址的默认地址属性
        if(this.data.addressInfo.isDefault){
            addressList.forEach(v =>{
                if(v.isDefault){
                    v.isDefault=false;
                }
            })
        }
        //给地址列表添加新增的地址数据
        addressList.push(this.data.addressInfo)
        console.log("addressList==>",addressList)
        //更新到本地缓存中
        wx.setStorageSync('addressList', addressList);
        //地址添加成功，返回上一个页面也是地址列表页面
        wx.showToast({
          title: '添加成功',
          mask:true,
          success:() =>{
              setTimeout(()=>{
              //返回上一页
                  wx.navigateBack()
              },600)
            }
          })
        },200)
    }
})