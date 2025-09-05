// 留言板前端脚本 - 简单版本
// 考生信息: 学号-20240001, 姓名-张同学

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {

    // 获取页面元素
    const showFormBtn = document.getElementById('showFormBtn');
    const messageForm = document.getElementById('messageForm');
    const submitForm = document.getElementById('submitForm');
    const messagesList = document.getElementById('messagesList');

    // 显示/隐藏留言表单
    showFormBtn.addEventListener('click', function() {
        if (messageForm.style.display === 'none') {
            messageForm.style.display = 'block';
            showFormBtn.textContent = '隐藏表单';
        } else {
            messageForm.style.display = 'none';
            showFormBtn.textContent = '发表留言';
        }
    });

    // 处理表单提交 (POST方法)
    submitForm.addEventListener('submit', function(e) {
        e.preventDefault(); // 阻止默认提交

        // 获取表单数据
        const name = document.getElementById('name').value;
        const content = document.getElementById('content').value;

        // 简单验证
        if (!name || !content) {
            alert('请填写姓名和留言内容！');
            return;
        }

        // 准备数据
        const data = {
            name: name,
            content: content
        };

        // 发送POST请求提交留言
        fetch('/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(result => {
            if (result.success) {
                alert('留言提交成功！');
                // 清空表单
                document.getElementById('name').value = '';
                document.getElementById('content').value = '';
                // 隐藏表单
                messageForm.style.display = 'none';
                showFormBtn.textContent = '发表留言';
                // 重新加载留言列表
                loadMessages();
            } else {
                alert('提交失败: ' + result.error);
            }
        })
        .catch(error => {
            console.error('提交错误:', error);
            alert('提交失败，请稍后重试！');
        });
    });

    // 加载留言列表
    function loadMessages() {
        fetch('/messages')
        .then(response => response.json())
        .then(messages => {
            displayMessages(messages);
        })
        .catch(error => {
            console.error('加载留言失败:', error);
            messagesList.innerHTML = '<div class="loading">加载留言失败，请刷新页面重试</div>';
        });
    }

    // 显示留言列表
    function displayMessages(messages) {
        if (messages.length === 0) {
            messagesList.innerHTML = '<div class="no-messages">暂无留言，快来发表第一条留言吧！</div>';
            return;
        }

        let html = '';
        messages.forEach(message => {
            // 格式化时间
            const date = new Date(message.created_at);
            const timeString = date.getFullYear() + '-' +
                              (date.getMonth() + 1).toString().padStart(2, '0') + '-' +
                              date.getDate().toString().padStart(2, '0');

            html += `
                <div class="message-item">
                    <div class="message-header">
                        <span class="message-author">${escapeHtml(message.name)}</span>
                        <span class="message-time">${timeString}</span>
                    </div>
                    <div class="message-content">${escapeHtml(message.content)}</div>
                </div>
            `;
        });

        messagesList.innerHTML = html;
    }

    // 防止XSS攻击的简单转义函数
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // 页面加载时自动获取留言
    loadMessages();
});
