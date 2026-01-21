# 电脑包工厂外贸独立站开发计划

## 项目概述
为电脑包工厂搭建现代化的外贸独立站，使用Next.js构建，支持中英双语，包含产品展示和询盘功能。

## 技术栈
- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **国际化**: next-intl
- **表单**: React Hook Form + Zod
- **部署**: Vercel (推荐)

---

## 任务清单

### 阶段一：项目初始化
- [x] 创建Next.js项目（TypeScript + Tailwind）
- [x] 配置项目结构（app、components、lib、types）
- [x] 设置ESLint和Prettier
- [x] 配置Git仓库

### 阶段二：多语言配置
- [x] 安装和配置next-intl
- [x] 创建中英文翻译文件
- [x] 设置语言切换功能
- [x] 配置URL结构（/zh/ 和 /en/）

### 阶段三：基础布局组件
- [x] 创建Header导航组件（含语言切换）
- [x] 创建Footer组件
- [x] 创建Layout布局
- [x] 响应式移动端菜单

### 阶段四：首页设计
- [x] Hero区域（主视觉 + CTA）
- [x] 产品分类展示
- [x] 工厂优势/特色
- [x] 客户案例/合作伙伴
- [x] 联系方式

### 阶段五：产品页面
- [x] 定义产品数据类型（Product Type）
- [x] 创建产品列表页（/products）
- [x] 创建产品详情页（/products/[slug]）
- [x] 产品筛选/分类功能
- [x] 产品图片画廊

### 阶段六：询盘系统
- [x] 创建询盘表单组件
- [x] 表单验证（Zod schema）
- [x] 询盘成功提示
- [ ] 邮件发送功能（待接入EmailJS/Resend）

### 阶段七：其他页面
- [x] 关于我们页面（工厂介绍）
- [x] 联系我们页面
- [ ] 服务/FAQ页面

### 阶段八：SEO优化
- [x] 配置metadata（title, description）
- [x] 结构化数据（Product, Organization）
- [x] sitemap.xml生成
- [x] robots.txt配置

### 阶段九：测试与部署
- [x] 响应式测试（移动端/平板/桌面）
- [x] 多语言功能测试
- [x] 表单提交测试
- [ ] 部署到Vercel

---

## 参考资源
- Next.js文档: https://nextjs.org/docs
- next-intl文档: https://next-intl-docs.vercel.app/
- Tailwind CSS: https://tailwindcss.com/docs

---

## 注意事项
1. 产品图片使用占位图（Unsplash），后续需替换真实产品图
2. 联系邮箱和电话使用示例数据，需更新为实际信息
3. SEO关键词已配置，可根据实际情况调整
4. 询盘表单目前仅做前端验证，需接入后端邮件服务

## 后续工作
1. 替换占位图片为真实产品图片
2. 配置邮件发送服务（推荐Resend或EmailJS）
3. 添加Google Analytics
4. 添加更多产品数据
5. 考虑添加在线聊天功能（如Intercom）
