-- 留言板数据库初始化脚本
-- 考生信息: 学号-20240001, 姓名-张同学

-- 创建数据库
CREATE DATABASE IF NOT EXISTS liuyanban;

-- 使用数据库
USE liuyanban;

-- 创建留言表
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY COMMENT '留言ID',
    student_id VARCHAR(20) NOT NULL COMMENT '考生学号',
    student_name VARCHAR(50) NOT NULL COMMENT '考生姓名',
    name VARCHAR(100) NOT NULL COMMENT '留言者姓名',
    content TEXT NOT NULL COMMENT '留言内容',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
);

-- 插入一些示例数据 (包含考生个人信息)
INSERT INTO messages (student_id, student_name, name, content) VALUES
('20240001', '张同学', '李四', '哈哈哈哈'),
('20240001', '张同学', '张三', 'hello');

-- 查看表结构
DESCRIBE messages;

-- 查看数据
SELECT * FROM messages;
