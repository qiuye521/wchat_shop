// components/Tabs/Tabs.js
Component({
    /*组件的属性列表*/
    properties:{
        tabsTitle:{
            type:Array,//type:定义属性类型
            value:[] //value:定义属性的默认值
        }
    },
    /*组件的初始数据*/
    data: {

    },

    /**
     * 组件的方法列表
     */
    methods: {
        tabTitleTap(e){
            //console.log(e)
            //获取当前点击的标题对应的下标
            var i=e.currentTarget.dataset.index;
            console.log(i)
            //触发组件自定义的事件
            //this.triggerEvent(事件名，传递的参数)
            this.triggerEvent("setTabs",{index:i})
        }
    }
})
