// ===== 轮播图（5张，手动切换 + 自动播放，悬停暂停） =====
const items = document.querySelectorAll(".carousel-item");
const dots = document.querySelectorAll(".dot");
const carousel = document.querySelector(".carousel");
let current = 0;
let timer = null;
const AUTO_DELAY = 3500;

function showSlide(index) {
  items.forEach((item, i) => {
    item.classList.remove("active");
    dots[i].classList.remove("active");
  });
  items[index].classList.add("active");
  dots[index].classList.add("active");
  current = index;
}
function nextSlide() {
  showSlide((current + 1) % items.length);
}
function prevSlide() {
  showSlide((current - 1 + items.length) % items.length);
}
function goToSlide(index) {
  showSlide(index);
}

function startAuto() {
  stopAuto();
  timer = setInterval(nextSlide, AUTO_DELAY);
}
function stopAuto() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}
carousel.addEventListener("mouseenter", stopAuto);
carousel.addEventListener("mouseleave", startAuto);

// 手动切换后重置自动计时
["nextSlide", "prevSlide", "goToSlide"].forEach((fn) => {
  const orig = window[fn];
  window[fn] = function (...args) {
    orig.apply(null, args);
    startAuto();
  };
});
startAuto();

// ===== 商品列表示例数据（在线免费图片） =====
const goods = [
  { t: "免钉强力胶粘不牢白送 防水粘贴墙面免打孔", p: "7.3" },
  { t: "中秋节日儿童手提灯笼2025新款手工花灯幼儿园材料", p: "17.6" },
  { t: "【送礼佳选】新品智能手表 多功能心率监测 运动监测", p: "2988" },
  { t: "鸿丰卡20元 官方卡密自动发货 每单一件多拍不发", p: "20" },
  { t: "玩偶【预售】明日方舟 Persona 3 R 毛绒公仔潮玩", p: "98" },
  { t: "300元充值卡 支付宝000元充值000件 开通抖音币", p: "29.5" },
  { t: "【芭芭农场】熟一香土冰糖 梨膏糖夹心吐司早餐点心", p: "19.9" },
  { t: "榴莲冰皮月饼礼盒 中式糕点 经典流心小吃中秋礼品", p: "15.8" },
  { t: "汽车车用后备箱收纳箱 折叠储物箱 车内杂物整理神器", p: "48.9" },
  { t: "黑色手提塑料袋加厚 手提袋外卖袋 一次性打包塑料袋", p: "2.55" },
  { t: "壁挂吹风机置物架 免打孔卫生间收纳架 浴室挂架", p: "5.99" },
  { t: "湿巾婴儿手口湿巾 无酒精无香 家庭便携湿纸巾", p: "2.01" },
  { t: "新元卡20元 新元卡20元 官方新元卡密自动发货", p: "20" },
  { t: "抽纸家用实惠装 四层加厚纸巾 卫生纸面巾纸整箱", p: "11.51" },
  { t: "正品多肽角蛋白洗发水 修复护发素 柔顺改善受损发质", p: "59.9" },
  { t: "原木纸巾抽纸 家用擦手纸 餐巾纸 卫生纸巾", p: "6.51" },
  { t: "【芭芭农场】青皮蜜桔 3 鲜果 0 加糖 包邮", p: "12" },
  { t: "15×1食品级一次性保鲜袋 保鲜膜 厨房家用冰箱袋", p: "19.4" },
  { t: "螨除抑控耳控一次性 双头家用掏耳棒 独立包装", p: "2.01" },
  { t: "【搬价价格】超柔纯绵水手巾 4包 加厚吸水婴儿手口巾", p: "18.9" },
  { t: "【定金】明日方舟 罗小黑 联名 拉普兰德 官方正版", p: "50" },
  { t: "天苑 正宗四川树耙柑 个大饱满 新鲜水果整箱", p: "28.9" },
  { t: "验心监护带 产检监心带 孕晚期专用 托腹带", p: "39.5" },
  { t: "天猫 100元充值卡 妙鲜肥牛卡 100/300/500/1000快币", p: "9.25" },
  { t: "广东省内 顺丰中通 1分起 打包包邮 量大从优", p: "10" },
  { t: "双头双抠 双头设计 细致清洁 一次性棉花棒掏耳", p: "5" },
  { t: "工业级十字一字双头螺丝刀 高强度磁性螺丝批套装", p: "5.27" },
  { t: "钢丝球清洁碗刷 不掉丝 天然剑麻刷 洗碗锅刷", p: "6.94" },
  { t: "CFM手游级邀 9月龙岭宝库 24小时在线 极速到账", p: "39.5" },
  { t: "买一送一10.9 KFC肯德基爆款 大小份炸鸡 自助餐号", p: "11.5" },
  { t: "原生木浆抽取式 森林原木 健康安全 面巾纸家用", p: "4" },
  { t: "B.Duck 家用立体枕头 1只装 枕芯护颈睡眠", p: "39" },
  { t: "【原神官方】神其一番赏 周边 代金59元一番赏", p: "59" },
  { t: "【旗舰款】速干直液笔 0.5mm 黑色中性笔 可擦笔", p: "3" },
  { t: "工厂新疆和田大红枣 免洗 红枣干果 孕妇零食", p: "19.8" },
  { t: "广东次日达 只发SF顺丰 黑白1分起 免费发顺丰", p: "10" },
];

const list = document.getElementById("goodsList");
list.innerHTML = goods
  .map(
    (g, i) => `
  <li>
    <a href="#">
      <div class="g-img"><img src="https://picsum.photos/seed/taobao-g${i + 1}/400/400" alt="商品图" onerror="this.onerror=null;this.src='https://placehold.co/400x400/eeeeee/999999?text=Goods'"></div>
      <p>${g.t}</p>
      <div class="price">¥<span>${g.p}</span></div>
    </a>
  </li>
`,
  )
  .join("");

// ===== 商品卡片进入视口淡入 =====
const goodsLis = list.querySelectorAll("li");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("in-view"), idx * 40);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  goodsLis.forEach((li) => io.observe(li));
} else {
  goodsLis.forEach((li) => li.classList.add("in-view"));
}

// ===== 搜索按钮 / 回车：链接留空，阻止默认跳转 =====
const searchInput = document.querySelector(".search-box input");
const searchBtns = document.querySelectorAll(".search-btn");
searchBtns.forEach((btn) =>
  btn.addEventListener("click", (e) => e.preventDefault()),
);
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") e.preventDefault();
});
