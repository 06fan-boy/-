// 记账页面逻辑文件
Page({
  /**
   * 页面初始数据
   */
  data: {
    type: 'expense',           // 类型：expense(支出)、income(收入)
    amount: '',                // 金额
    category: '',              // 分类
    remark: '',                // 备注
    date: '',                  // 日期
    // 分类列表
    categories: [
      { name: '餐饮', icon: '🍽️' },
      { name: '交通', icon: '🚗' },
      { name: '购物', icon: '🛒' },
      { name: '娱乐', icon: '🎮' },
      { name: '居家', icon: '🏠' },
      { name: '其他', icon: '📌' }
    ]
  },

  /**
   * 页面加载时执行
   */
  onLoad: function() {
    // 设置默认日期为今天
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    this.setData({
      date: `${year}-${month}-${day}`
    });
  },

  /**
   * 切换收支类型
   */
  switchType: function(e) {
    const type = e.currentTarget.dataset.type;
    this.setData({ type });
  },

  /**
   * 选择分类
   */
  selectCategory: function(e) {
    const category = e.currentTarget.dataset.category;
    this.setData({ category });
  },

  /**
   * 输入金额
   */
  inputAmount: function(e) {
    this.setData({ amount: e.detail.value });
  },

  /**
   * 输入备注
   */
  inputRemark: function(e) {
    this.setData({ remark: e.detail.value });
  },

  /**
   * 选择日期
   */
  selectDate: function(e) {
    this.setData({ date: e.detail.value });
  },

  /**
   * 保存记账记录
   */
  saveRecord: function() {
    // 验证数据
    if (!this.data.amount || parseFloat(this.data.amount) <= 0) {
      wx.showToast({ title: '请输入有效金额', icon: 'none' });
      return;
    }
    
    if (!this.data.category) {
      wx.showToast({ title: '请选择分类', icon: 'none' });
      return;
    }
    
    if (!this.data.date) {
      wx.showToast({ title: '请选择日期', icon: 'none' });
      return;
    }

    // 创建记录对象
    const record = {
      id: Date.now().toString(),           // 唯一ID（时间戳）
      type: this.data.type,                // 类型
      category: this.data.category,        // 分类
      amount: this.data.amount,            // 金额
      remark: this.data.remark || '',      // 备注
      date: this.data.date                 // 日期
    };

    // 获取现有记录并添加新记录
    const records = wx.getStorageSync('account_records') || [];
    records.push(record);
    
    // 保存到本地存储
    wx.setStorageSync('account_records', records);

    // 提示并返回首页
    wx.showToast({ title: '保存成功', icon: 'success' });
    
    setTimeout(() => {
      wx.navigateBack();
    }, 1200);
  }
});
