# CLAUDE.md

此文件为 Claude Code (claude.ai/code) 在此代码库中工作时提供指导。

## 项目概述

这是一个使用 Next.js 15 构建的电脑包工厂外贸独立站，支持中英双语，用于产品展示和客户询盘。

## 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **国际化**: next-intl
- **表单**: React Hook Form + Zod

## 开发命令

### 开发服务器
```bash
npm run dev
```

### 构建
```bash
npm run build
```

### 启动生产服务器
```bash
npm run start
```

### 代码检查
```bash
npm run lint
```

## 项目结构

```
app/
├── [locale]/              # 多语言路由目录
│   ├── page.tsx          # 首页
│   ├── products/         # 产品页面
│   ├── about/            # 关于我们
│   └── contact/          # 联系我们
├── components/           # 共享组件
│   ├── Header.tsx        # 导航头部
│   ├── Footer.tsx        # 页脚
│   └── InquiryForm.tsx   # 询盘表单
├── lib/                  # 工具函数
│   ├── i18n.ts          # 国际化配置
│   └── products.ts      # 产品数据
└── types/               # TypeScript 类型定义
```

## 多语言

网站支持中文（zh）和英文（en）。翻译文件位于 `messages/` 目录：
- `messages/en.json` - 英文翻译
- `messages/zh.json` - 中文翻译

添加新翻译时，需要在两个文件中同时添加对应的键值对。

## 产品数据

产品数据存储在 `app/lib/products.ts` 中。添加新产品时：
1. 在 `products` 数组中添加新产品对象
2. 确保包含所有必需字段（id, slug, name, category等）

## 询盘表单

询盘表单位于 `app/components/InquiryForm.tsx`，目前仅做前端验证。
要启用邮件发送功能，需要：
1. 注册 Resend 或 EmailJS 服务
2. 在表单提交处理中集成API调用

## 部署

推荐部署到 Vercel：
1. 将代码推送到 GitHub
2. 在 Vercel 中导入项目
3. 配置环境变量（如需要）
