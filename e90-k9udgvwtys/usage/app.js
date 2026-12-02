const ENGLISH_USAGE = (() => {
  const topics = [
    ['prepositions', '介詞', '由位置、時間和方向，練到金融英文的邏輯關係。'],
    ['articles', '冠詞', '判斷何時用 a、an、the 或零冠詞。'],
    ['collocations', '搭配', '把詞放進自然的組合，學會工作場合怎樣表達。']
  ];
  const labels = Object.fromEntries(topics.map(([id, label]) => [id, label]));
  const slug = value => value.toLowerCase().match(/[a-z0-9]+/g).join('-');
  const prepositions = new Map(USAGE_PREPOSITIONS.map(row => [slug(row[1]), row]));
  const pairs = new Map(USAGE_COLLOCATIONS.map(row => [slug(row[1]), row]));
  const href = key => '#lib-usage' + (key ? '-' + key : '');
  const action = (key, caption, css = '') => '<a class="btn ' + css + '" href="' + href(key) + '">' + esc(caption) + '</a>';
  let drill = null;

  function nav(active) {
    return '<nav class="usage-nav" aria-label="英文用法">' + [['', '總覽'], ...topics].map(([id, label]) =>
      '<a href="' + href(id) + '"' + (id === active ? ' aria-current="page"' : '') + '>' + esc(label) + '</a>'
    ).join('') + '</nav>';
  }

  function header(active, title, summary) {
    return '<div class="usage-head"><p><a href="#lib">資料庫</a> › <a href="' + href('') + '">英文用法</a></p>' +
      '<h1>' + esc(title) + '</h1>' + (summary ? '<p class="muted">' + esc(summary) + '</p>' : '') + '</div>' + nav(active);
  }

  function home() {
    const totals = { prepositions: prepositions.size + ' 個詞與片語', articles: USAGE_ARTICLES.length + ' 組使用規則', collocations: pairs.size + ' 組搭配' };
    return '<header class="usage-hero"><div><a href="#lib">資料庫</a><h1>介詞、冠詞與搭配</h1>' +
      '<p>先辨認想表達的關係，再選英文。每條示例都解釋用詞的原因。</p></div>' +
      '<div class="usage-hero-links">' + action('compare', '看易混用法', 'usage-hero-action') + action('practice-prepositions', '開始練習', 'usage-hero-action') + '</div></header>' +
      nav('') + '<div class="usage-tiles">' + topics.map(([id, label, summary]) =>
        '<a class="usage-tile" href="' + href(id) + '"><small>' + esc(totals[id]) + '</small><strong>' + label +
        '</strong><span>' + esc(summary) + '</span><span class="usage-tile-arrow" aria-hidden="true">›</span></a>'
      ).join('') + '</div><section class="card usage-panel"><h2>香港金融英文常見判斷</h2><div class="usage-quick">' +
      action('prep-by', 'by Friday 還是 until Friday？') + action('prep-to', '升幅 by、終值 to') +
      action('articles-4', '為甚麼第一次提到也能用 the？') + action('pair-apply-for-a-role', 'apply for 和 apply to') +
      '</div></section><section class="card usage-panel"><h2>參考資料</h2><ul>' + USAGE_SOURCES.map(([label, url]) =>
        '<li><a href="' + url + '" target="_blank" rel="noopener noreferrer">' + esc(label) + ' ↗</a></li>'
      ).join('') + '</ul></section>';
  }

  function comparisonPage() {
    return header('prepositions', '易混用法對照', '先問一句話要表達哪種關係，再選介詞。固定搭配要連同前後的詞記。') +
      '<div class="usage-card-grid">' + USAGE_COMPARISONS.map(([title, summary, samples]) =>
        '<section class="card usage-panel"><h2>' + esc(title) + '</h2><p>' + esc(summary) + '</p><ul>' +
        samples.map(sample => '<li>' + esc(sample) + '</li>').join('') + '</ul></section>'
      ).join('') + '</div>' + action('practice-prepositions', '練習易混介詞', 'pri');
  }

  function searchTools(placeholder, groups) {
    return '<div class="usage-filter"><label for="usage-search">查找詞條</label><input id="usage-search" type="search" autocomplete="off" ' +
      'placeholder="' + esc(placeholder) + '" data-usage-search>' +
      '<label for="usage-group">類別</label><select id="usage-group" data-usage-group><option value="">全部類別</option>' +
      groups.map(group => '<option value="' + esc(group) + '">' + esc(group) + '</option>').join('') + '</select></div>' +
      '<p class="small muted usage-count" data-usage-count role="status"></p>';
  }

  function indexPage(topic) {
    const isPrep = topic === 'prepositions';
    const records = isPrep ? prepositions : pairs;
    const groups = [...new Set([...records.values()].map(row => row[0]))];
    const prefix = isPrep ? 'prep-' : 'pair-';
    return header(topic, isPrep ? '介詞用法' : '英文搭配',
      isPrep ? '先讀核心關係，再看例句中選這個介詞的原因和常見混淆。' :
        '按詞類查找，連同用法、例句和適用語境一起記。') +
      '<div class="usage-quick">' + (isPrep ? action('compare', '看易混用法', 'pri') : '') +
      action('practice-' + topic, '做 12 題練習', isPrep ? '' : 'pri') + '</div>' +
      searchTools(isPrep ? '例如 by、期限、抵達' : '例如 apply、風險、deadline', groups) +
      '<div class="usage-list">' + [...records].map(([key, row]) => {
        const [group, title, meaning] = row;
        const search = [group, ...row.slice(1).flat(2)].join(' ');
        return '<a class="usage-row" href="' + href(prefix + key) + '" data-usage-row data-group="' + esc(group) +
          '" data-search="' + esc(search.toLowerCase()) + '"><span><strong lang="en">' + esc(title) + '</strong><span>' +
          esc(meaning) + '</span></span><span class="usage-category">' + esc(group) + ' ›</span></a>';
      }).join('') + '</div><p class="card" data-usage-empty hidden>找不到符合的詞條。試試搜尋意思或搭配中的一個詞。</p>';
  }

  function examples(rows) {
    return '<div class="usage-examples">' + rows.map(([type, en, zh, why]) =>
      '<article class="usage-example">' + (type ? '<small>' + esc(type) + '</small>' : '') +
      '<div class="usage-example-line"><p lang="en"><strong>' + esc(en) + '</strong></p>' + sayBtn(en) + '</div>' +
      '<p class="muted">' + esc(zh) + '</p><p><strong>為甚麼這樣用</strong> ' + esc(why) + '</p></article>'
    ).join('') + '</div>';
  }

  function prepPage(key) {
    const [group, title, meaning, memory, logic, contrast, illustrations] = prepositions.get(key);
    return header('prepositions', title, meaning) + '<div class="usage-card-grid"><section class="card usage-panel"><h2>記憶方法</h2><p>' +
      esc(memory) + '</p></section><section class="card usage-panel"><h2>使用邏輯</h2><p>' + esc(logic) +
      '</p></section></div><section class="card usage-panel"><h2>容易混淆的用法</h2><p>' + esc(contrast) +
      '</p></section><section class="card usage-panel"><h2>例句與選詞原因</h2>' + examples(illustrations) +
      '</section><div class="usage-quick">' + action('prepositions', '返回介詞目錄') + action('practice-prepositions', '練習介詞', 'pri') + '</div>';
  }

  function articlePage(section) {
    const selected = Number(section);
    const rules = selected ? USAGE_ARTICLES.slice(selected - 1, selected) : USAGE_ARTICLES;
    return header('articles', '冠詞 a、an、the 和零冠詞', '選冠詞前，先看名詞在這句能不能數，以及讀者能否辨認所指。') +
      '<section class="card usage-panel usage-flow"><h2>選冠詞三步</h2><ol><li>my、this、some 等已經限定名詞時，沿用這些詞。</li>' +
      '<li>對方能辨認所指時通常可用 the；泛指複數或不可數概念時通常用 Ø。</li>' +
      '<li>未指定的單數可數名詞多用 a/an。聽下一個音，而不是看第一個字母。</li></ol></section>' +
      '<div class="usage-quick">' + (selected ? action('articles', '返回全部冠詞規則') : '') + action('practice-articles', '練習冠詞', 'pri') + '</div>' +
      rules.map(([title, rule, illustrations]) => '<section class="card usage-panel"><h2>' + esc(title) + '</h2><p>' + esc(rule) +
        '</p>' + examples(illustrations.map(([en, zh, why]) => ['', en, zh, why])) + '</section>'
      ).join('');
  }

  function pairPage(key) {
    const [group, title, meaning, en, zh, why] = pairs.get(key);
    return header('collocations', title, meaning) +
      '<section class="card usage-panel"><h2>怎樣用</h2>' + examples([[group, en, zh, why]]) + '</section>' +
      '<div class="usage-quick">' + action('collocations', '返回搭配目錄') + action('practice-collocations', '練習搭配', 'pri') + '</div>';
  }

  function bestScore(topic) {
    const scores = S.usage?.best;
    return scores && typeof scores[topic] === 'number' ? scores[topic] : null;
  }

  function practice(topic) {
    const questions = USAGE_QUIZZES[topic];
    if (!drill || drill.topic !== topic) drill = { topic, index: 0, right: 0, answer: null };
    const { index, right, answer } = drill;
    const label = labels[topic];
    const page = header(topic, label + '練習', '先按語境選答案，再看逐題解釋。');
    if (index >= questions.length) {
      return page + '<section class="card usage-panel"><h2>答對 ' + right + ' / ' + questions.length +
        ' 題</h2><p>本機最高紀錄 ' + bestScore(topic) + ' / ' + questions.length + ' 題。</p><div class="usage-quick">' +
        '<button type="button" class="btn pri" data-usage-act="again">再做一輪</button>' + action(topic, '回到用法') + '</div></section>';
    }
    const [prompt, options, correct, why] = questions[index];
    return page + '<section class="card usage-panel usage-quiz"><p class="muted">第 ' + (index + 1) + ' / ' + questions.length +
      ' 題</p><fieldset><legend lang="en">' + esc(prompt) + '</legend><div class="usage-answers">' +
      options.map((option, i) => '<button type="button" class="btn ' +
        (answer !== null && i === correct ? 'usage-correct' : answer === i ? 'usage-incorrect' : '') +
        '" data-usage-act="answer" data-answer="' + i + '" lang="en"' + (answer !== null ? ' disabled' : '') +
        '>' + esc(option) + '</button>').join('') + '</div></fieldset>' +
      (answer === null ? '' : '<div class="usage-feedback" role="status"><strong>' +
        (answer === correct ? '答對了' : '正確答案是 ' + esc(options[correct])) + '</strong><p>' + esc(why) +
        '</p></div><button type="button" class="btn pri" data-usage-act="next">' +
        (index === questions.length - 1 ? '查看成績' : '下一題') + '</button>') + '</section>';
  }

  function render(subpage) {
    const route = String(subpage || '');
    let result = '';
    if (route === 'compare') result = comparisonPage();
    else if (route === 'prepositions' || route === 'collocations') result = indexPage(route);
    else if (route === 'articles' || /^articles-\d+$/.test(route)) {
      const id = Number(route.slice(9));
      result = articlePage(id <= USAGE_ARTICLES.length ? id : 0);
    } else if (route.startsWith('prep-') && prepositions.has(route.slice(5))) result = prepPage(route.slice(5));
    else if (route.startsWith('pair-') && pairs.has(route.slice(5))) result = pairPage(route.slice(5));
    else if (route.startsWith('practice-') && Object.hasOwn(USAGE_QUIZZES, route.slice(9))) result = practice(route.slice(9));
    else result = home();
    return '<div class="usage">' + result + '</div>';
  }

  function filter() {
    const input = document.querySelector('[data-usage-search]');
    if (!input) return;
    const terms = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const group = document.querySelector('[data-usage-group]').value;
    const rows = [...document.querySelectorAll('[data-usage-row]')];
    let count = 0;
    rows.forEach(row => {
      row.hidden = (group && row.dataset.group !== group) || !terms.every(term => row.dataset.search.includes(term));
      if (!row.hidden) count++;
    });
    document.querySelector('[data-usage-count]').textContent = '顯示 ' + count + ' / ' + rows.length + ' 條';
    document.querySelector('[data-usage-empty]').hidden = count !== 0;
  }

  function searchRecords() {
    const record = (key, title, zh, content) => ({
      t: 'u', en: title, zh, h: href(key), l: [title, zh, content].join(' ').toLowerCase()
    });
    return [
      ...[...prepositions].map(([id, row]) => record('prep-' + id, row[1], '介詞 · ' + row[2], row.slice(3).flat(2).join(' '))),
      ...USAGE_ARTICLES.map((row, i) => record('articles-' + (i + 1), row[0], '冠詞', row.slice(1).flat(2).join(' '))),
      ...[...pairs].map(([id, row]) => record('pair-' + id, row[1], '搭配 · ' + row[2], row.slice(3).join(' ')))
    ];
  }

  document.addEventListener('input', event => {
    if (event.target.matches?.('[data-usage-search], [data-usage-group]')) filter();
  });
  document.addEventListener('change', event => {
    if (event.target.matches?.('[data-usage-group]')) filter();
  });
  document.addEventListener('click', event => {
    const button = event.target.closest?.('[data-usage-act]');
    if (!button || !drill) return;
    const questions = USAGE_QUIZZES[drill.topic], mode = button.dataset.usageAct;
    if (mode === 'answer' && drill.answer === null) {
      drill.answer = Number(button.dataset.answer);
      if (drill.answer === questions[drill.index][2]) drill.right++;
    } else if (mode === 'next' && drill.answer !== null) {
      drill.index++;
      drill.answer = null;
      if (drill.index === questions.length) {
        S.usage ||= {};
        S.usage.best = S.usage.best && typeof S.usage.best === 'object' ? S.usage.best : {};
        S.usage.best[drill.topic] = Math.max(bestScore(drill.topic) || 0, drill.right);
        save();
      }
    } else if (mode === 'again') drill = { topic: drill.topic, index: 0, right: 0, answer: null };
    else return;
    renderKeep();
    document.querySelector(mode === 'answer' ? '[data-usage-act="next"]' : '[data-usage-act="answer"], [data-usage-act="again"]')?.focus({ preventScroll: true });
  });

  return { render, searchRecords, filter };
})();
