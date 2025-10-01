//封装一个方法用于请求数据
var ajaxNum=0;
//export:公开该方法
//初始化请求数量
export var request =(params) =>{
    //函数调用一次，请求数量加一
    ajaxNum++;
    //console.log("params==>",params,ajaxNum)
    //发送请求之前，显示加载框
    wx.showLoading({
      title: '加载中。。',
      mask:true
    })
    //默认路径
    var baseUrl="https://api-hmugo-web.itheima.net/api/public/v1";
    return new Promise((resolve,reject)=> {
        console.log(params.data)
        wx.request({
            //...:es6 的扩展运算符a=[1,2,3,4] b=[...a] ==>[...[1,2,3,4]]扩展运算符会将a的[]去除，然后b就等于[1,2,3,4]
            ...params,
            url:baseUrl+params.url,
            success:(res)=>{
                //console.log("成功回调==》",res)
                //resolve("promise调用成功返回的值")
                resolve(res.data.message)
            },
            fail:(err)=>{
                // console.log("失败回调==》",err)
                // reject("promise调用失败返回的值")
                reject(err)
            },
            complete:() =>{
                //调用函数是无论调用成功或失败都会执行
                //请求完成时，请求数量减一
                ajaxNum--;
                if(ajaxNum == 0){
                    //可以确保当前页面的所以请求都完成了
                    //关闭加载框
                    wx.hideLoading();
                }
            }
        })
    })
}