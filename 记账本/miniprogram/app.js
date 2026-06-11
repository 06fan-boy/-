// 小程序入口文件
App({
  // 小程序启动时执行
  onLaunch: function() {
    // 初始化本地存储的记账数据
    const existingRecords = wx.getStorageSync('account_records');
    if (!existingRecords || !Array.isArray(existingRecords)) {
      // 如果没有数据，初始化空数组
      wx.setStorageSync('account_records', []);
    }
  },
  
  // 全局数据
  globalData: {}
});
