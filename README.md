# RuView 中文观测站（PWA）

这是基于 [ruvnet/RuView](https://github.com/ruvnet/RuView) Observatory 演示的中文版。

## 功能
- 中文界面（生命体征、存在检测、场景说明、设置等）
- 支持添加到手机主屏幕（PWA）
- 内置多种演示场景（空房间、生命体征、多人、跌倒、睡眠等）
- 可在设置中切换到你自己的 sensing server WebSocket 地址，查看实时数据

## 使用方法
1. 将整个文件夹上传到静态托管（GitHub Pages / Vercel / Netlify 等）
2. 用手机 Safari 打开网址
3. 分享 → 添加到主屏幕

## 注意事项
- 本演示默认使用合成数据。真实感知需要 ESP32 硬件 + 运行 sensing server。
- 完整项目请参考官方仓库。

MIT License（与原项目一致）
