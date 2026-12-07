// Shared fix for reader keywords: some finance terms are also everyday English words (ask, spot, basis, trust…).
// Chapter keywords feed the app-wide word lookup, so add the everyday meaning next to the finance one.
// Loaded after all book-deep-*.js files and before the keyword index is built.
(function () {
  if (typeof BOOK === 'undefined') return;
  var DAILY = {
    ask: '問；要求', bid: '出價；投標', spread: '擴散；伸展', spot: '地點；斑點', transmission: '傳送；變速器',
    principal: '校長；主要的', tenor: '男高音；大意', segment: '部分；片段', premium: '額外費用；優質的', discount: '折扣',
    par: '標準水平', basis: '基礎', roll: '滾動；名單', convergence: '匯合', equity: '公平', inventory: '清單',
    provision: '提供；條文', facility: '設施', character: '性格；人物', capacity: '容量；能力', doubtful: '懷疑的',
    writer: '作家', delta: '三角洲', alpha: '第一個希臘字母', beta: '測試版', exception: '例外', scenario: '情況；劇本',
    tick: '剔號；滴答聲', sponsor: '贊助人', gem: '寶石', trust: '信任', escalate: '升級；加劇', preservation: '保存；保護',
    maturity: '成熟', bond: '聯繫；紐帶', coupon: '優惠券', placing: '放置', ballot: '投票', margin: '邊緣；差距',
    position: '位置；職位', security: '安全', securities: '安全措施', option: '選擇', call: '打電話；叫', put: '放',
    interest: '興趣', capital: '首都；大寫字母', return: '返回', yield: '產出；讓路', future: '將來', futures: '將來',
    stock: '存貨', share: '分享', exercise: '運動；練習', strike: '罷工；打擊', settlement: '解決；定居點', default: '預設',
    limit: '限制', leverage: '影響力', rating: '評分', drawdown: '減少', note: '筆記；紙條'
  };
  function tag(zh, w) { return DAILY[w] && !/日常/.test(zh) ? zh + '（日常：' + DAILY[w] + '）' : zh; }
  function run() {
    BOOK.forEach(function (c) {
      (c.kw || []).forEach(function (k) { k[1] = tag(k[1], String(k[0]).replace(/\s*\([^)]*\)/g, '').trim().toLowerCase()); });
    });
    // Some chapters are added later by other scripts, after the keyword index was built: patch the index too.
    try { Object.keys(BKW).forEach(function (w) { if (BKW[w].bk) BKW[w].zh = tag(BKW[w].zh, w); }); } catch (e) {}
    try { if (typeof LPW === 'object' && LPW) LPW.dict = null; } catch (e) {}
  }
  run();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
})();
