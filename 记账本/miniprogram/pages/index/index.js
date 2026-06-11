// 首页逻辑文件
Page({
  /**
   * 页面初始数据
   */
  data: {
    records: [],           // 记账记录列表
    totalExpense: '0.00',  // 本月总支出
    totalIncome: '0.00'    // 本月总收入
  },

  /**
   * 页面加载时执行
   */
  onLoad: function() {
    this.loadAllRecords();
  },

  /**
   * 页面显示时执行（从其他页面返回时刷新）
   */
  onShow: function() {
    this.loadAllRecords();
  },

  /**
   * 加载所有记账记录
   */
  loadAllRecords: function() {
    // 从本地存储获取数据
    const records = wx.getStorageSync('account_records') || [];
    
    // 按日期倒序排序（最新的在前面）
    records.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // 计算本月收支统计
    this.calculateMonthlyStats(records);
    
    // 更新页面数据
    this.setData({ records });
  },

  /**
   * 计算本月收支统计
   */
  calculateMonthlyStats: function(records) {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    
    let expense = 0;
    let income = 0;
    
    records.forEach(record => {
      const recordDate = new Date(record.date);
      // 判断是否为本月记录
      if (recordDate.getFullYear() === currentYear && recordDate.getMonth() === currentMonth) {
        const amount = parseFloat(record.amount) || 0;
        if (record.type === 'expense') {
          expense += amount;
        } else {
          income += amount;
        }
      }
    });
    
    // 更新统计数据
    this.setData({
      totalExpense: expense.toFixed(2),
      totalIncome: income.toFixed(2)
    });
  },

  /**
   * 跳转到记账页面
   */
  goToAdd: function() {
    wx.navigateTo({
      url: '/pages/add/add'
    });
  },

  /**
   * 删除记账记录（长按触发）
   */
  deleteRecord: function(e) {
    const id = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条记录吗？',
      success: (res) => {
        if (res.confirm) {
          // 删除记录
          const records = this.data.records.filter(r => r.id !== id);
          wx.setStorageSync('account_records', records);
          
          // 刷新页面
          this.loadAllRecords();
          
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          });
        }
      }
    });
  },

  /**
   * 根据分类获取图标
   */
  getCategoryIcon: function(category) {
    const iconMap = {
      '餐饮': '🍽️',
      '交通': '🚗',
      '购物': '🛒',
      '娱乐': '🎮',
      '居家': '🏠',
      '其他': '📌'
    };
    return iconMap[category] || '📌';
  }
});
