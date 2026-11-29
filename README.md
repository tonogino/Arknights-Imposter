# 罗德岛 · 谁是卧底

4–12 人，每局一名卧底。支持混合词库、仅六星干员、剧情与世界观、玩法与系统。房主复制邀请链接或发送房间码，玩家各用自己的手机或浏览器加入。

1. 房主选词库开局。每人查看自己的词，按名单顺序描述，建议搭配语音通话。
2. 房主发起投票。存活玩家各投一票，禁止投自己。最高票并列时，在并列候选人中重投。
3. 卧底出局则平民获胜。只剩两人且卧底仍在场，卧底获胜。房主可以原地再开一局。

## 本地运行

需要 Node.js 24。解压后在项目目录运行 `npm start`，然后打开 <http://localhost:3000>。同一局域网的玩家可打开主机的局域网 IP 加端口 3000。跨网络游玩时，使用部署链接或将应用部署到支持 Node.js 24 的主机，并为游戏提供 HTTPS。应用使用 SQLite 保存房间，12 小时无操作的房间会过期。可用 `PORT`、`BIND_HOST` 和 `ROOM_DB` 环境变量配置监听地址和数据库位置。

## 部署到 Vercel

1. 在 Vercel 创建项目并导入本仓库。Framework Preset 选 **Other**；仓库里的 `vercel.json` 已指定构建和路由。
2. 在 Vercel Marketplace 给项目连接 **Upstash Redis**，或在 Upstash 创建 Redis 数据库。在 Vercel 的项目环境变量中配置 `UPSTASH_REDIS_REST_URL` 和 `UPSTASH_REDIS_REST_TOKEN`（使用可写的 REST Token）。如果集成已注入 `KV_REST_API_URL` 和 `KV_REST_API_TOKEN`，也可以直接使用。为要部署的 Production 或 Preview 环境启用变量。
3. 部署或重新部署。打开部署网址创建房间，再把游戏生成的邀请链接发给好友。

Vercel Functions 通过 Redis 共享房间。房间在最后一次游戏操作后保留 12 小时，本地运行仍用 SQLite。
