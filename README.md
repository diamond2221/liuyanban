# 留言板项目 - 考试作品

**考生信息**
- 学号: 20240001
- 姓名: 张同学

## 项目介绍

这是一个简单的Web留言板系统，满足以下考试要求：

1. ✅ 使用MySQL数据库保存留言数据（包含考生学号、姓名）
2. ✅ 使用Express框架搭建Web服务器
3. ✅ 使用外链式CSS、JS文档（页面包含考生个人信息）
4. ✅ 留言数据使用POST方法提交
5. ✅ 完整项目文件夹可打包提交

## 运行步骤

### 1. 安装依赖
```bash
npm install
```

### 2. 设置MySQL数据库

1. 确保你的电脑已安装MySQL
2. 运行MySQL服务
3. 执行数据库初始化脚本：
```bash
mysql -u root -p < database.sql
```

### 3. 修改数据库配置

打开 `server.js` 文件，修改数据库连接信息：
```javascript
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',        // 修改为你的MySQL用户名
    password: '',        // 修改为你的MySQL密码
    database: 'liuyanban'
});
```

### 4. 启动服务器
```bash
npm start
```

### 5. 访问网站
打开浏览器访问: http://localhost:3000

## 项目结构

```
liuyanban/
├── server.js           # Express服务器主文件
├── package.json        # 项目配置和依赖
├── database.sql        # 数据库初始化脚本
├── README.md          # 项目说明
└── public/            # 前端静态文件
    ├── index.html     # 主页面
    ├── css/
    │   └── style.css  # 外链式CSS样式
    └── js/
        └── main.js    # 外链式JavaScript脚本
```

## 功能说明

- **发表留言**: 点击"发表留言"按钮，填写姓名和内容，使用POST方法提交
- **查看留言**: 页面自动显示所有留言，按时间倒序排列
- **考生信息**: 页面顶部和数据库中都包含考生学号和姓名

## 技术特点

- 简单易懂的代码结构，适合初学者
- 完整的前后端分离架构
- 使用MySQL数据库持久化存储
- 响应式设计，支持手机访问
