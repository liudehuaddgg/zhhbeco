# 中煌环保科技有限公司官网

基于粒子动画效果的高端企业宣传网站，展示中煌环保的核心业务、企业资讯、合作伙伴与荣誉资质。

## 项目简介

中煌环保科技有限公司成立于2018年，注册资本1亿元，总部位于安徽省合肥市。公司由安徽省政府在第二届上海进博会上签约引进，主要从事有机固体废弃物资源化处置利用及污泥制备活性炭业务，是一家集设计、研发、投资建设、项目运营于一体的创新型环保高科技企业。

## 技术栈

- HTML5
- CSS3 (Grid、Flexbox、CSS Variables、动画)
- JavaScript (Canvas 粒子动画、原生 DOM 操作)
- Google Fonts (Noto Sans SC)

## 功能特性

### 视觉效果
- **粒子背景动画** — Canvas 实现的交互式粒子系统，鼠标移动产生排斥力场，粒子间自动连线
- **Banner 轮播** — 5秒自动切换，支持手动点击导航
- **滚动渐入动画** — 元素随滚动淡入显示
- **视频播放** — 宣传视频点击播放，支持暂停/关闭

### 网站板块
| 板块 | 说明 |
|------|------|
| 首页 Hero | 全屏横幅轮播 + 环保数据展示 |
| 核心业务 | 市政污泥处理、工业污泥处理、有机固废处理、废旧活性炭资源化利用 |
| 关于我们 | 企业简介、企业文化（愿景/使命/精神）、公司照片轮播 |
| 企业资讯 | 6条最新动态新闻卡片 |
| 宣传视频 | 企业宣传视频播放 |
| 合作伙伴 | 15家合作单位图标滚动墙 |
| 荣誉资质 | 国家级科技型中小企业、高新技术企业等6项荣誉 |
| 联系我们 | 联系信息 + 在线留言表单 |

### 响应式设计
- 桌面端（1024px+）— 完整多栏布局
- 平板端（768px-1024px）— 双栏自适应
- 手机端（<768px）— 单栏 + 汉堡菜单

## 目录结构

```
E:/app/
├── index.html          # 主页面
├── style.css           # 样式文件
├── script.js           # 粒子动画 & 交互逻辑
├── images/             # 图片资源
│   ├── logo.jpg       # 公司 Logo
│   ├── banner1.jpg    # Banner 图片
│   ├── banner2.jpg
│   ├── about1~3.jpg   # 关于我们图片
│   ├── bus1~4.png    # 业务图标（默认态）
│   ├── bus1a~4a.png  # 业务图标（悬停态）
│   ├── news1~6.jpg   # 新闻配图
│   ├── partner1~15.*  # 合作伙伴 Logo
│   └── qrcode.png     # 微信公众号二维码
├── video/
│   └── promo.mp4     # 宣传视频
├── README.md          # 项目说明
├── LICENSE            # 开源协议
└── .gitignore         # Git 忽略规则
```

## 快速开始

1. 克隆仓库
   ```bash
   git clone https://github.com/liudehuaddgg/zhhbeco.git
   cd zhhbeco
   ```

2. 直接用浏览器打开 `index.html` 即可预览
   ```bash
   # Windows
   start index.html

   # macOS
   open index.html

   # Linux
   xdg-open index.html
   ```

3. 或使用本地服务器
   ```bash
   # Python
   python -m http.server 8000

   # Node.js
   npx serve .
   ```
   然后访问 `http://localhost:8000`

## 核心业务

| 业务 | 说明 |
|------|------|
| 市政污泥处理 | 热解活化技术处置市政污泥，制备污泥基活性炭 |
| 工业污泥处理 | 纺织/印染/造纸/化工/电镀等行业污泥资源化处置 |
| 有机固废处理 | 秸秆/蓝藻/餐厨垃圾/禽畜粪便等综合处置 |
| 废旧活性炭资源化利用 | 活性炭复性，实现废旧活性炭重复利用 |

## 荣誉资质

- 国家级科技型中小企业
- 高新技术企业
- 安徽省创新型中小企业
- 安徽省专精特新中小企业
- 安徽省大数据企业
- 合肥市大数据企业

## 联系我们

- **客服热线：** 400-608-2119
- **电子邮箱：** ahzh12345@sina.com
- **公司地址：** 安徽省合肥市繁华大道与创新大道交口，立恒·工业广场一期D1-14F
- **官方微博：** zhhb1888@sina.com

## 浏览器支持

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License — 详见 [LICENSE](LICENSE) 文件

## 在线预览

[https://liudehuaddgg.github.io/zhhbeco/](https://liudehuaddgg.github.io/zhhbeco/)
