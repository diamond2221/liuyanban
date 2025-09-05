// 留言板服务器 - 简单版本
// 考生信息: 学号-20240001, 姓名-张同学

const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// 中间件设置
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public')); // 静态文件服务

// MySQL数据库连接配置
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',        // 请根据你的MySQL设置修改
    password: '',        // 请根据你的MySQL密码修改
    database: 'liuyanban'
});

// 连接数据库
db.connect((err) => {
    if (err) {
        console.log('数据库连接失败:', err);
        return;
    }
    console.log('数据库连接成功!');

    // 创建留言表
    const createTable = `
        CREATE TABLE IF NOT EXISTS messages (
            id INT AUTO_INCREMENT PRIMARY KEY,
            student_id VARCHAR(20) NOT NULL COMMENT '学号',
            student_name VARCHAR(50) NOT NULL COMMENT '姓名',
            name VARCHAR(100) NOT NULL COMMENT '留言者姓名',
            content TEXT NOT NULL COMMENT '留言内容',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
        )
    `;

    db.query(createTable, (err) => {
        if (err) {
            console.log('创建表失败:', err);
        } else {
            console.log('数据表准备完毕!');
        }
    });
});

// 路由 - 首页
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 路由 - 获取所有留言 (GET方法)
app.get('/messages', (req, res) => {
    const sql = 'SELECT * FROM messages ORDER BY created_at DESC';

    db.query(sql, (err, results) => {
        if (err) {
            console.log('查询失败:', err);
            res.status(500).json({ error: '获取留言失败' });
            return;
        }
        res.json(results);
    });
});

// 路由 - 提交留言 (POST方法)
app.post('/messages', (req, res) => {
    const { name, content } = req.body;

    // 考生个人信息 (必须包含在数据库中)
    const student_id = '20240001';  // 学号
    const student_name = '张同学';   // 姓名

    if (!name || !content) {
        res.status(400).json({ error: '姓名和留言内容不能为空' });
        return;
    }

    const sql = 'INSERT INTO messages (student_id, student_name, name, content) VALUES (?, ?, ?, ?)';

    db.query(sql, [student_id, student_name, name, content], (err, result) => {
        if (err) {
            console.log('插入失败:', err);
            res.status(500).json({ error: '提交留言失败' });
            return;
        }

        console.log('新留言已保存, ID:', result.insertId);
        res.json({
            success: true,
            message: '留言提交成功!',
            id: result.insertId
        });
    });
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`留言板服务器运行在: http://localhost:${PORT}`);
    console.log('考生信息: 学号-20240001, 姓名-张同学');
});
