/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

/* 静态装饰图片（页面背景、头像等），主数据统一由 /api 接口提供 */
const whx_imageBase = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?image_size=';

const whx_images = {
  tealBg: whx_imageBase + 'landscape_16_9&prompt=abstract%20teal%20and%20dark%20green%20gradient%20background%20with%20soft%20light%20leaks%2C%20blurred%20bokeh%2C%20minimal',
  avatar2: whx_imageBase + 'square&prompt=portrait%20of%20young%20asian%20woman%20in%20beige%20sweater%2C%20cozy%20room%2C%20soft%20light',
  hoodie: whx_imageBase + 'square&prompt=light%20blue%20oversized%20hoodie%2C%20white%20background%2C%20streetwear%20product%20photography',
  chainBag: whx_imageBase + 'square&prompt=black%20quilted%20leather%20shoulder%20bag%20with%20silver%20chain%20strap%2C%20on%20light%20gray%20background%2C%20luxury%20product%20photography',
  tealTree: whx_imageBase + 'square&prompt=teal%20christmas%20tree%20with%20silver%20ornaments%2C%20light%20background%2C%20festive%20minimal%20photography',
  perfume: whx_imageBase + 'square&prompt=black%20perfume%20bottle%20with%20gold%20cap%20on%20black%20gift%20box%2C%20luxury%20product%20photography%2C%20dark%20background',
  cosmetics: whx_imageBase + 'square&prompt=pink%20cosmetic%20gift%20set%20with%20perfume%20and%20lipstick%2C%20pastel%20background%2C%20product%20photography',
  giftSet: whx_imageBase + 'square&prompt=christmas%20gift%20set%20with%20teal%20ornaments%20and%20small%20handbag%2C%20festive%20flat%20lay%2C%20clean%20background',
  sneakers: whx_imageBase + 'square&prompt=black%20suede%20sneakers%20with%20white%20stripes%20on%20black%20shoe%20box%2C%20studio%20product%20photography'
};

const whx_defaultHistory = [
  '蔻驰station托特包', '男生生日礼物', '香奈儿链条包',
  '香奈儿黑金包', '川崎冲锋衣', '加绒卫衣外套'
];
