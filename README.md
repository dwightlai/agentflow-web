# Agent Flow Product Website

Agent Flow 产品介绍与交互演示网站。独立 Demo 使用确定性本地数据，不依赖模型、向量库或真实产品环境。

## 本地运行

```powershell
Copy-Item .env.example .env
npm install
npm run dev
```

前端开发服务默认使用 `http://127.0.0.1:5190`，生产服务默认使用 `http://127.0.0.1:4190`。

## 国际化

- 简体中文：`/zh/*`
- English：`/en/*`
- 根路径会优先使用已保存的语言，其次根据浏览器语言跳转。
- 翻译资源位于 `src/i18n/locales/{zh,en}`，四个命名空间必须保持相同键结构。
- 新增文案后运行 `npm run check`，资源完整性测试会阻止缺失翻译。

## 配置

- `AIFLOW_PRODUCT_URL`：真实产品地址。
- `AIFLOW_API_URL`：真实产品 API 地址，预留给票据登录。
- `AIFLOW_DEMO_USERNAME`：受限演示账号。
- `AIFLOW_DEMO_PASSWORD`：仅保存在服务端环境变量，不返回浏览器。
- `AIFLOW_LOGIN_MODE`：首版固定使用 `confirm`；产品提供一次性票据接口后再扩展为 `ticket`。

真实产品不可访问时，网站会显示降级提示，知识库、工作流和智能体三段独立演示仍然可用。请勿使用管理员账号作为公开演示账号；演示账号应限制破坏性操作，并定期重置数据。

## 验证

```powershell
npm run check
npm run e2e
npm run build
npm start
```

`npm start` 提供 `dist/` 静态文件，并在 `/api/product/*` 提供产品健康检查和受控启动接口。
