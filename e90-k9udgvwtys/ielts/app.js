const IELTS = (() => {
  const { skills, sources, stages, rubrics } = IELTS_CURRICULUM;
  const banks = { listening: IELTS_LISTENING, reading: IELTS_READING, writing: IELTS_WRITING, speaking: IELTS_SPEAKING, finance: IELTS_FINANCE };
  const sections = [
    ['listening', '聽力', '聽辨資料、改口與學術論點'],
    ['reading', '閱讀', '定位證據、辨認立場和主旨'],
    ['writing', '寫作', '從職場短文到 Academic 兩項任務'],
    ['speaking', '口語', '三部分口試、計時及錄音回放'],
    ['finance', '金融實戰', '營運、客戶、投研、風控與面試'],
    ['results', '模考記錄', '記下四科分數及下一次練習目標']
  ];
  const uid = (section, id) => section + '-' + id;
  const link = (target, text, css = '') => '<a class="btn ' + css + '" href="#' + (target ? 'ielts-' + target : 'ielts') + '">' + esc(text) + '</a>';
  const button = (action, label, key = '', css = '') => '<button type="button" class="btn ' + css + '" data-ielts="' + action + '" data-key="' + esc(key) + '">' + esc(label) + '</button>';
  const cleanMap = value => value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  let dirty = false;
  let saveTimer;
  let playing = '';
  let audioStatus = '';
  let capture = null;
  let audioUrl = '';
  let audioType = '';
  let speakingPart = '1';
  let current = null;

  function state() {
    const progress = S.ielts = cleanMap(S.ielts);
    for (const field of ['units', 'quizzes', 'drafts', 'timers', 'checks']) {
      progress[field] = cleanMap(progress[field]);
    }
    if (!Array.isArray(progress.records)) progress.records = [];
    return progress;
  }

  function persist() {
    if (!dirty) return;
    clearTimeout(saveTimer);
    dirty = false;
    save();
  }

  function changed(immediate = false) {
    dirty = true;
    clearTimeout(saveTimer);
    if (immediate) persist();
    else saveTimer = setTimeout(persist, 350);
  }

  function unitKey(stage, index) { return uid(stage.id, index + 1); }
  function complete(key) { return (Number(state().units[key]) & 15) === 15; }
  function countUnits(stage) { return stage.units.filter((_, index) => complete(unitKey(stage, index))).length; }
  function nextUnit() {
    for (const stage of stages) {
      const index = stage.units.findIndex((_, i) => !complete(unitKey(stage, i)));
      if (index !== -1) return unitKey(stage, index);
    }
    return 'results';
  }

  function subnav(active) {
    return '<nav class="ielts-nav" aria-label="雅思訓練">' +
      [['', '學習路線'], ...sections].map(([id, label]) =>
        '<a href="#ielts' + (id ? '-' + id : '') + '"' + (active === id ? ' aria-current="page"' : '') + '>' + label + '</a>'
      ).join('') + '</nav>';
  }

  function page(title, detail) {
    return '<header class="ielts-page-head"><h1 tabindex="-1">' + esc(title) + '</h1>' +
      (detail ? '<p>' + esc(detail) + '</p>' : '') + '</header>';
  }

  function path() {
    const total = stages.reduce((sum, stage) => sum + stage.units.length, 0);
    const done = stages.reduce((sum, stage) => sum + countUnits(stage), 0);
    const target = nextUnit();
    return '<div class="ielts-hero"><div><p class="ielts-eyebrow">IELTS Academic · Hong Kong Finance</p>' +
      '<h1 tabindex="-1">由零基礎到雅思 7.0</h1><p>先練日常溝通，再完成 Academic 聽說讀寫、完整模考與香港金融崗位案例。</p>' +
      '<div class="ielts-actions">' + link(target, done === 0 ? '開始零基礎單元' : target === 'results' ? '查看模考記錄' : '繼續學習', 'ielts-primary') +
      link('placement', '做入門自測', 'ielts-light') + '</div></div>' +
      '<div class="ielts-hero-progress"><span>學習單元</span><strong>' + done + '<small> / ' + total + '</small></strong>' +
      '<progress value="' + done + '" max="' + total + '" aria-label="已完成學習單元"></progress></div></div>' +
      subnav('') +
      '<div class="ielts-section-heading"><h2>四個學習階段</h2><a href="#plan">90 天課程 ›</a></div>' +
      '<div class="ielts-stages">' + stages.map((stage, s) => {
        const first = stage.units.findIndex((_, i) => !complete(unitKey(stage, i)));
        return '<section class="ielts-stage"><div class="ielts-stage-meta"><span>' + esc(stage.label) + '</span><span>' +
          countUnits(stage) + ' / ' + stage.units.length + '</span></div><h3>' + esc(stage.title) + '</h3><p>' + esc(stage.goal) +
          '</p><div class="ielts-actions">' + link(unitKey(stage, Math.max(0, first)), first === -1 ? '重溫此階段' : '進入此階段', s === 0 ? 'pri' : '') +
          '</div><details><summary>查看單元</summary><ol>' + stage.units.map(([title], i) =>
            '<li><a href="#ielts-' + unitKey(stage, i) + '">' + esc(title) + (complete(unitKey(stage, i)) ? ' ✓' : '') + '</a></li>'
          ).join('') + '</ol></details></section>';
      }).join('') + '</div>' + official();
  }

  function official() {
    return '<section class="card ielts-official"><h2>官方試題與評分</h2><p>課內短練習以正確題數計。用不同的完整試卷和寫作、口試評閱檢查 Band 7 演練表現。</p><ul>' +
      sources.map(([label, url]) => '<li><a href="' + url + '" target="_blank" rel="noopener noreferrer">' + esc(label) + ' ↗</a></li>').join('') +
      '</ul></section>';
  }

  function placement() {
    return page('入門自測', '先試四科各一項，按自己能獨立完成的任務選起點。') + subnav('') +
      '<section class="card"><h2>四項任務</h2><ol class="ielts-tasks">' +
      '<li><a href="#ielts-listening-appointments">聽力 L1</a>：聽出日期、金額和地點。</li>' +
      '<li><a href="#ielts-reading-notice">閱讀 R1</a>：找出通知中的截止時間與要求。</li>' +
      '<li><a href="#ielts-writing-book">寫作「確認約見」</a>：自己寫一段簡短英文。</li>' +
      '<li><a href="#ielts-speaking-intro">初階口試</a>：錄一段至少 45 秒的英文，再聽一次。</li></ol>' +
      '<h2>選擇起點</h2><ul class="ielts-tasks"><li>仍要逐句查詞或才能說清時間：<a href="#ielts-foundation-1">由零基礎開始</a>。</li>' +
      '<li>短文能獨立做，但會議、郵件或交接還不熟：<a href="#ielts-workplace-1">從職場銜接開始</a>。</li>' +
      '<li>已有日常和職場基礎，想練考試輸出：<a href="#ielts-academic-1">進入 Academic 訓練</a>。</li></ul></section>';
  }

  function unitPage(stage, index) {
    const key = unitKey(stage, index);
    const [title, reference, ...tasks] = stage.units[index];
    const mask = Number(state().units[key]) || 0;
    const laterStage = stages[stages.indexOf(stage) + 1];
    const next = index + 1 < stage.units.length ? unitKey(stage, index + 1) : laterStage ? unitKey(laterStage, 0) : 'results';
    const names = Object.values(skills);
    return '<div class="ielts-crumb"><a href="#ielts">學習路線</a> › ' + esc(stage.label) + ' · 單元 ' + (index + 1) + ' / ' + stage.units.length + '</div>' +
      page(title, stage.goal) +
      '<section class="card"><h2>四科練習清單</h2><div class="ielts-checklist">' +
      tasks.map((task, i) => '<label><input type="checkbox" data-ielts-field="unit" data-key="' + key + '" value="' + i + '"' +
        ((mask & (1 << i)) ? ' checked' : '') + '><span><strong>' + names[i] + '</strong> ' + esc(task) + '</span></label>').join('') +
      '</div><p class="ielts-unit-status muted small" data-ielts-unit-status role="status">' + (complete(key) ? '四項已完成' : '練完一項就打勾') + '</p>' +
      '<div class="ielts-actions"><a class="btn pri" href="#' + esc(reference) + '">打開本單元教材 ›</a>' + link(next, '下一單元 ›') + '</div></section>' +
      '<div class="ielts-section-heading"><h2>往其他專項</h2></div>' + subnav('');
  }

  function bankIndex(section) {
    const [, title, detail] = sections.find(item => item[0] === section);
    const notes = {
      listening: '每組 10 題。用瀏覽器朗讀練習，交卷後可查看稿件和答案。完整模考可使用 IELTS 官方錄音。',
      reading: '每組 10 題，從短通知到學術文章。交卷後查看原文依據。',
      writing: 'Academic Task 1 約 20 分鐘、至少 150 字；Task 2 約 40 分鐘、至少 250 字。Task 2 評分比重較高。',
      speaking: '按三部分練習，Part 2 準備 1 分鐘，再講 1–2 分鐘。正式口試約 11–14 分鐘。',
      finance: '使用虛構資料練習工作英文。每案都要完成書面交付及一條即席口頭追問。'
    };
    const progress = state();
    return page(title, detail) + subnav(section) + '<p class="ielts-note">' + notes[section] + '</p><div class="ielts-bank">' +
      banks[section].map(item => {
        const key = uid(section, item.id);
        const best = progress.quizzes[key]?.best;
        const saved = progress.drafts[key];
        return '<a class="ielts-bank-item" href="#ielts-' + key + '"><span><small>' + esc(item.level) + '</small><strong>' + esc(item.title) + '</strong></span>' +
          '<span>' + (typeof best === 'number' ? '最高 ' + best + '/' + item.questions.length + '　' : saved ? '有草稿　' : '') +
          (item.minutes ? item.minutes + ' 分鐘　' : '') + '›</span></a>';
      }).join('') + '</div>' + (section === 'finance' ? '' : official());
  }

  function itemHeading(section, item) {
    const label = sections.find(entry => entry[0] === section)[1];
    return '<div class="ielts-crumb"><a href="#ielts">學習路線</a> › <a href="#ielts-' + section + '">' + label + '</a></div>' +
      page(item.title, item.level);
  }

  function clock(key, minutes, label = '開始計時') {
    const duration = Math.round(minutes * 60);
    const endAt = state().timers[key];
    return '<div class="ielts-clock"><span data-ielts-clock="' + esc(key) + '" data-duration="' + duration + '" aria-label="剩餘時間">' +
      formatTime(endAt ? Math.ceil((endAt - Date.now()) / 1000) : duration) + '</span>' +
      (endAt ? button('clock-clear', '重設計時', key) :
        '<button type="button" class="btn" data-ielts="clock-start" data-key="' + esc(key) + '" data-seconds="' + duration + '">' + esc(label) + '</button>') + '</div>';
  }

  function formatTime(seconds) {
    const t = Math.max(0, seconds);
    return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
  }

  function normalAnswer(value) {
    return String(value || '').normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ');
  }

  function correct(question, answer) {
    const value = normalAnswer(answer);
    return value && question.answers.some(expected => normalAnswer(expected) === value);
  }

  function quiz(key) {
    const data = state().quizzes;
    const attempt = data[key] = cleanMap(data[key]);
    if (!Array.isArray(attempt.answers)) attempt.answers = [];
    return attempt;
  }

  function questionField(question, i, attempt, key) {
    const value = typeof attempt.answers[i] === 'string' ? attempt.answers[i] : '';
    const id = 'ielts-q-' + i;
    const controls = question.options ? '<div class="ielts-options">' + question.options.map((option, o) =>
      '<label><input type="radio" data-ielts-field="answer" data-key="' + key + '" data-index="' + i + '" name="' + id +
      '" id="' + id + '-' + o + '" value="' + esc(option) + '"' + (value === option ? ' checked' : '') +
      (attempt.done ? ' disabled' : '') + '> ' + esc(option) + '</label>').join('') + '</div>' :
      '<input type="text" data-ielts-field="answer" data-key="' + key + '" data-index="' + i + '" aria-label="答案 ' + (i + 1) +
      '" maxlength="100" value="' + esc(value) + '"' + (attempt.done ? ' readonly' : '') + '>';
    return '<fieldset class="ielts-question"><legend lang="en">' + (i + 1) + '. ' + esc(question.prompt) + '</legend>' + controls +
      (attempt.done ? '<p class="ielts-feedback ' + (correct(question, value) ? 'is-correct' : 'is-wrong') + '"><strong>' +
        (correct(question, value) ? '正確' : '答案：' + esc(question.answers.join(' / '))) +
        '</strong> <span lang="en">' + esc(question.evidence) + '</span></p>' : '') + '</fieldset>';
  }

  function quizPage(section, item) {
    const key = uid(section, item.id);
    const attempt = quiz(key);
    const right = item.questions.filter((q, i) => correct(q, attempt.answers[i])).length;
    const source = section === 'reading'
      ? '<section class="card ielts-source" lang="en"><h2>' + esc(item.heading) + '</h2>' + paragraphs(item.passage) + '</section>'
      : '<section class="card ielts-listen"><p>' + esc(item.instruction) + '</p><div class="ielts-actions">' +
        button('listen', '播放聽力', key, 'pri') + button('listen-stop', '停止播放') + '</div><p class="small muted" id="ielts-audio-status" role="status">' +
        esc(audioStatus) + '</p>' + (attempt.done ? '<details><summary>查看聽力稿</summary><div lang="en">' + paragraphs(item.script) + '</div></details>' : '') + '</section>';
    return itemHeading(section, item) + '<section class="card ielts-clock-panel"><div><strong>' +
      (attempt.done ? '這次答對 ' + right + ' / ' + item.questions.length + ' 題' : '按題目要求作答') + '</strong>' +
      '<p class="small muted">短練習分數以題數計。</p></div>' + (attempt.done ? '' : clock(key, item.minutes)) + '</section>' +
      '<div class="ielts-quiz-grid">' + source + '<form class="card ielts-questions" data-ielts-form="quiz">' +
      item.questions.map((q, i) => questionField(q, i, attempt, key)).join('') +
      (attempt.done ? button('quiz-retry', '再練一次', key) :
        '<button type="submit" class="btn pri">交卷並查看答案</button>') + '</form></div>';
  }

  function paragraphs(values) {
    return values.map(value => '<p>' + esc(value) + '</p>').join('');
  }

  function table(rows) {
    return '<div class="ielts-table-wrap"><table class="ielts-table" lang="en"><thead><tr>' +
      rows[0].map(value => '<th scope="col">' + esc(value) + '</th>').join('') + '</tr></thead><tbody>' +
      rows.slice(1).map(row => '<tr><th scope="row">' + esc(row[0]) + '</th>' +
        row.slice(1).map(value => '<td>' + esc(value) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  }

  function barChart({ unit, series, rows }) {
    const max = Math.max(...rows.flatMap(row => row.slice(1)));
    return '<figure class="ielts-chart" lang="en"><figcaption>' + esc(unit) + '</figcaption><div class="ielts-chart-key" aria-hidden="true">' +
      series.map((year, i) => '<span><i class="ie-year-' + i + '"></i>' + esc(year) + '</span>').join('') + '</div><div aria-hidden="true">' +
      rows.map(([label, ...values]) => '<div class="ielts-chart-row"><strong>' + esc(label) + '</strong><div>' +
        values.map((value, i) => '<div class="ielts-chart-meter"><i class="ie-year-' + i + '" style="width:' + (value / max * 85) +
          '%"></i><span>' + value + '</span></div>').join('') + '</div></div>').join('') +
      '</div><details><summary>View data table</summary>' + table([['District', ...series], ...rows]) + '</details></figure>';
  }

  function mapDiagrams(maps) {
    const positions = ['north', 'west', 'centre', 'east', 'south'];
    return '<div class="ielts-maps" lang="en">' + maps.map(([date, ...cells]) =>
      '<figure><figcaption>' + esc(date) + '</figcaption><div class="ielts-map">' +
      cells.map((cell, i) => '<div class="map-' + positions[i] + '"><small>' +
        positions[i][0].toUpperCase() + positions[i].slice(1) + '</small>' + esc(cell) + '</div>').join('') +
      '</div></figure>'
    ).join('') + '</div>';
  }

  function wordCount(text) {
    return (String(text).match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) || []).length;
  }

  function draft(key, wordGoal, notes = false) {
    const value = String(state().drafts[key] || '');
    return '<section class="card ielts-editor"><label for="ielts-draft"><strong>' +
      (notes ? '回聽與改進筆記' : '英文草稿') + '</strong></label><textarea id="ielts-draft" rows="' + (notes ? 4 : 10) +
      '" lang="en" maxlength="14000" data-ielts-field="draft" data-key="' + key + '" data-goal="' + (wordGoal || 0) +
      '" aria-describedby="ielts-word-count">' + esc(value) + '</textarea><p class="small muted" id="ielts-word-count">' +
      wordCount(value) + ' 字' + (wordGoal ? ' / 目標至少 ' + wordGoal + ' 字' : '') + ' · 草稿自動儲存</p></section>';
  }

  function checklist(key, items, heading) {
    const mask = Number(state().checks[key]) || 0;
    return '<section class="card"><h2>' + esc(heading) + '</h2><div class="ielts-checklist">' + items.map(([label, detail], i) =>
      '<label><input type="checkbox" data-ielts-field="checks" value="' + i + '" data-key="' + key + '"' +
      ((mask & (1 << i)) ? ' checked' : '') + '><span><strong>' + esc(label) + '</strong>' +
      (detail ? '<br><span class="muted">' + esc(detail) + '</span>' : '') + '</span></label>'
    ).join('') + '</div></section>';
  }

  function reference(sample, plan = []) {
    return '<details class="card ielts-reference"><summary>看解題思路與參考寫法</summary>' +
      (plan.length ? '<ul class="ielts-tasks">' + plan.map(line => '<li>' + esc(line) + '</li>').join('') + '</ul>' : '') +
      '<div lang="en">' + paragraphs(sample) + '</div></details>';
  }

  function writing(item) {
    const key = uid('writing', item.id);
    return itemHeading('writing', item) + '<section class="card"><div class="ielts-clock-panel"><h2>寫作題目</h2>' + clock(key, item.minutes) + '</div>' +
      '<p class="ielts-prompt" lang="en">' + esc(item.prompt) + '</p>' +
      (item.table ? table(item.table) : '') + (item.diagram ? '<ol class="ielts-diagram" lang="en">' +
        item.diagram.map(step => '<li>' + esc(step) + '</li>').join('') + '</ol>' : '') +
      (item.chart ? barChart(item.chart) : '') + (item.maps ? mapDiagrams(item.maps) : '') + '</section>' +
      draft(key, item.words) + checklist(key, rubrics.writing, '按四項準則自查') + reference(item.sample, item.plan);
  }

  function recorder() {
    return '<section class="card ielts-recorder"><h2>錄音與回聽</h2><p class="small muted">錄音在本頁回放。要保留錄音，離開前可下載。</p>' +
      '<div class="ielts-actions">' + button('record', '開始錄音', '', 'pri') + button('record-stop', '停止錄音') +
      '<a class="btn" id="ielts-download" download="ielts-speaking-practice" hidden>下載錄音</a></div>' +
      '<p class="small muted" id="ielts-rec-status" role="status"></p><audio id="ielts-recording" controls hidden></audio></section>';
  }

  function speaking(item) {
    const key = uid('speaking', item.id);
    const part = speakingPart;
    const list = part === '1' ? item.part1 : item.part3;
    const exercise = part === '2' ? '<p class="ielts-prompt" lang="en"><strong>' + esc(item.cue) + '</strong></p><ul class="ielts-tasks" lang="en">' +
      item.points.map(point => '<li>' + esc(point) + '</li>').join('') + '</ul><div class="ielts-actions">' +
      clock(key + '-prep', 1, '準備 1 分鐘') + clock(key + '-talk', 2, '作答 2 分鐘') + '</div>' :
      '<ol class="ielts-tasks" lang="en">' + list.map(q => '<li>' + esc(q) + '</li>').join('') + '</ol>' +
      clock(key + '-part-' + part, part === '1' ? 4 : 5);
    return itemHeading('speaking', item) + '<section class="card"><div class="ielts-actions" aria-label="口試部分">' +
      ['1', '2', '3'].map(n => '<button type="button" class="btn ' + (part === n ? 'pri' : '') + '" data-ielts="speaking-part" data-key="' + n +
        '" aria-pressed="' + (part === n) + '">Part ' + n + '</button>').join('') + '</div>' +
      '<h2>' + ({1:'短問答',2:'話題卡',3:'深入討論'})[part] + '</h2>' + exercise +
      '<details><summary>練完後看提示</summary><p>' + esc(item.tip) + '</p></details></section>' +
      recorder() + draft(key, 0, true) + checklist(key, rubrics.speaking, '按四項準則回聽');
  }

  function finance(item) {
    const key = uid('finance', item.id);
    return itemHeading('finance', item) + '<section class="card"><div class="ielts-clock-panel"><h2>情境資料</h2>' + clock(key, item.minutes) +
      '</div><p class="ielts-prompt" lang="en">' + esc(item.prompt) + '</p><h3>書面交付</h3><p lang="en">' + esc(item.writing) +
      '</p><h3>口頭交付</h3><p lang="en">' + esc(item.speaking) + '</p></section>' +
      draft(key, item.words) + recorder() + checklist(key, item.checks.map(x => [x]), '交付檢查') + reference(item.sample);
  }

  function band(value) {
    if (value === '' || value === null || value === undefined) return null;
    const score = Number(value);
    return score >= 0 && score <= 9 && Number.isInteger(score * 2) ? score : null;
  }

  function results() {
    const entries = state().records.filter(record => record && Array.isArray(record.scores) && record.scores.length === 4 &&
      record.scores.every(score => band(score) !== null));
    const meets = new Set(entries.filter(record => overall(record.scores) >= 7).map(record => String(record.paper).trim().toLowerCase()));
    const columns = ['日期／試卷', ...Object.values(skills), '總分'];
    const rows = entries.slice().reverse().map(record => [
      record.date + ' · ' + String(record.paper || ''),
      ...record.scores.map((score, i) => Number(score).toFixed(1) +
        (Number.isInteger(record.raw?.[i]) ? ' (' + record.raw[i] + '/40)' : '')), overall(record.scores).toFixed(1)
    ]);
    return page('完整模考記錄', '記下完整版試卷的聽讀分數，以及按官方四項準則評閱的寫作與口語分數。') +
      subnav('results') + '<section class="card"><h2>目標總分 7.0</h2><p>已記錄 ' + entries.length + ' 次，有 ' + meets.size +
      ' 套不同試卷達到目標。以兩套不同卷重複驗證，並查看申請方的單項要求。</p><p class="small muted">官方平均參考：聽力和 Academic 閱讀約 30/40 對應 Band 7，各套試卷界線可略有變動。</p>' +
      (rows.length ? table([columns, ...rows]) : '') + '</section><section class="card"><h2>新增一筆模考成績</h2>' +
      '<form data-ielts-form="results"><div class="ielts-result-fields"><label>試卷名稱<input name="paper" maxlength="100" required></label>' +
      '<label>完成日期<input type="date" name="date" value="' + esc(dkey()) + '" required></label></div><div class="ielts-result-fields bands">' +
      Object.entries(skills).map(([id, name]) => '<label>' + name + '<input name="' + id + '" type="number" inputmode="decimal" min="0" max="9" step="0.5" required></label>').join('') +
      '</div><div class="ielts-result-fields raw">' + ['listening', 'reading'].map(id => '<label>' + skills[id] +
        '答對題數（選填／40）<input name="' + id + '-raw" type="number" inputmode="numeric" min="0" max="40" step="1"></label>').join('') +
      '</div><button type="submit" class="btn pri">儲存分數</button></form></section>' + official();
  }

  function overall(scores) {
    return Math.round(scores.reduce((sum, score) => sum + Number(score), 0) / 2) / 2;
  }

  function render(arg) {
    const [section, ...tail] = String(arg || '').split('-');
    const id = tail.join('-');
    const stage = stages.find(item => item.id === section);
    const index = Number(id) - 1;
    const bank = Object.hasOwn(banks, section) ? banks[section] : null;
    const item = bank?.find(entry => entry.id === id);
    current = item ? { section, item, key: uid(section, id) } : null;
    let content;
    if (stage && Number.isInteger(index) && stage.units[index]) content = unitPage(stage, index);
    else if (section === 'placement') content = placement();
    else if (section === 'results') content = results();
    else if (item && item.questions) content = quizPage(section, item);
    else if (item) content = { writing, speaking, finance }[section](item);
    else if (bank) content = bankIndex(section);
    else content = path();
    return '<div class="ielts">' + content + '</div>';
  }

  function stopListening() {
    if (playing) TTS.stop();
    playing = '';
  }

  function playListening(item, key) {
    if (!TTS.ok) {
      audioStatus = '這個瀏覽器無法播放。可使用官方錄音，或交卷後讀稿。';
      update();
      return;
    }
    stopListening();
    playing = key;
    audioStatus = '正在播放聽力…';
    let i = 0;
    const next = () => {
      if (playing !== key) return;
      if (i === item.script.length) {
        playing = '';
        audioStatus = '播放完畢';
        update();
        return;
      }
      TTS.speak(item.script[i++].replace(/^[^:]+: /, ''), {
        quiet: true, onend: next, onerror() {
          playing = '';
          audioStatus = '語音播放失敗。請檢查系統英文語音，或用官方錄音練習。';
          update();
        }
      });
    };
    next();
    update();
  }

  function releaseAudio() {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    audioUrl = '';
    audioType = '';
  }

  async function startRecording() {
    if (capture) return;
    const status = $('ielts-rec-status');
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder !== 'function') {
      if (status) status.textContent = '此瀏覽器無法錄音。可用手機錄音後回聽，再寫下筆記。';
      return;
    }
    const session = capture = { chunks: [], stream: null, recorder: null };
    if (status) status.textContent = '等待麥克風權限…';
    try {
      session.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (capture !== session) {
        session.stream.getTracks().forEach(track => track.stop());
        return;
      }
      releaseAudio();
      const recording = session.recorder = new MediaRecorder(session.stream);
      recording.ondataavailable = e => { if (e.data.size) session.chunks.push(e.data); };
      recording.onstop = () => {
        session.stream.getTracks().forEach(track => track.stop());
        if (capture !== session) return;
        capture = null;
        const blob = new Blob(session.chunks, { type: recording.mimeType || 'audio/webm' });
        if (blob.size) {
          audioUrl = URL.createObjectURL(blob);
          audioType = blob.type;
        }
        updateRecord();
      };
      recording.onerror = () => {
        discardRecording();
        const live = $('ielts-rec-status');
        if (live) live.textContent = '錄音中斷，請再試一次。';
      };
      recording.start();
      updateRecord();
    } catch (error) {
      if (capture !== session) return;
      discardRecording();
      const live = $('ielts-rec-status');
      if (live) live.textContent = '未能啟用麥克風。可檢查權限，或用手機錄音並回聽。';
    }
  }

  function discardRecording() {
    if (!capture) return;
    const session = capture;
    capture = null;
    if (session.recorder?.state === 'recording') session.recorder.stop();
    if (session.stream) session.stream.getTracks().forEach(track => track.stop());
  }

  function updateRecord() {
    const audio = $('ielts-recording');
    if (!audio) return;
    const status = $('ielts-rec-status');
    const download = $('ielts-download');
    const active = capture?.recorder?.state === 'recording';
    audio.hidden = !audioUrl;
    download.hidden = !audioUrl;
    if (audioUrl && audio.getAttribute('src') !== audioUrl) {
      audio.src = audioUrl;
      download.href = audioUrl;
      download.download = audioType.includes('mp4') ? 'ielts-speaking-practice.m4a' : 'ielts-speaking-practice.webm';
    }
    status.textContent = active ? '正在錄音…' : capture ? '等待錄音…' : audioUrl ? '錄音完成，可回放或下載。' : '';
    document.querySelector('[data-ielts="record"]').disabled = !!capture;
    document.querySelector('[data-ielts="record-stop"]').disabled = !active;
  }

  function submitQuiz() {
    if (!current?.item.questions) return;
    const { item, key } = current;
    const attempt = quiz(key);
    if (attempt.done) return;
    attempt.done = true;
    const score = item.questions.filter((question, i) => correct(question, attempt.answers[i])).length;
    attempt.best = Math.max(typeof attempt.best === 'number' ? attempt.best : 0, score);
    delete state().timers[key];
    stopListening();
    audioStatus = '';
    changed(true);
    renderKeep();
  }

  function update() {
    if (view !== 'ielts') return;
    for (const text of document.querySelectorAll('[data-ielts-clock]')) {
      const key = text.dataset.ieltsClock;
      const endAt = state().timers[key];
      const seconds = endAt ? Math.ceil((endAt - Date.now()) / 1000) : Number(text.dataset.duration);
      text.textContent = endAt && seconds <= 0 ? '時間到' : formatTime(seconds);
    }
    const audio = $('ielts-audio-status');
    if (audio) audio.textContent = audioStatus;
    updateRecord();
  }

  function leave() {
    persist();
    stopListening();
    audioStatus = '';
    discardRecording();
    releaseAudio();
    speakingPart = '1';
  }

  function click(event) {
    const control = event.target.closest?.('[data-ielts]');
    if (view !== 'ielts' || !control) return;
    const action = control.dataset.ielts, key = control.dataset.key, progress = state();
    switch (action) {
      case 'clock-start':
        progress.timers[key] = Date.now() + 1000 * Number(control.dataset.seconds);
        changed(true); renderKeep(); break;
      case 'clock-clear':
        delete progress.timers[key]; changed(true); renderKeep(); break;
      case 'listen': if (current?.key === key) playListening(current.item, key); break;
      case 'listen-stop': stopListening(); audioStatus = '播放已停止'; update(); break;
      case 'quiz-retry': {
        const attempt = quiz(key);
        progress.quizzes[key] = { best: attempt.best, answers: [] };
        delete progress.timers[key];
        changed(true); renderKeep(); break;
      }
      case 'speaking-part':
        speakingPart = key; renderKeep();
        document.querySelector('[data-ielts="speaking-part"][data-key="' + key + '"]')?.focus();
        break;
      case 'record': startRecording(); break;
      case 'record-stop': if (capture?.recorder?.state === 'recording') capture.recorder.stop(); break;
    }
  }

  function onInput(event) {
    const input = event.target;
    const field = input.dataset?.ieltsField;
    if (view !== 'ielts' || !field) return;
    const key = input.dataset.key;
    const progress = state();
    if (field === 'draft') {
      progress.drafts[key] = input.value;
      const goal = Number(input.dataset.goal);
      $('ielts-word-count').textContent = wordCount(input.value) + ' 字' +
        (goal ? ' / 目標至少 ' + goal + ' 字' : '') + ' · 草稿自動儲存';
    } else if (field === 'answer') {
      const attempt = quiz(key);
      if (attempt.done) return;
      attempt.answers[Number(input.dataset.index)] = input.value;
    } else {
      const bucket = progress[field === 'unit' ? 'units' : 'checks'];
      const bit = 1 << Number(input.value);
      bucket[key] = input.checked ? (Number(bucket[key]) | bit) : (Number(bucket[key]) & ~bit);
      const label = document.querySelector('[data-ielts-unit-status]');
      if (field === 'unit' && label) label.textContent = complete(key) ? '四項已完成' : '練完一項就打勾';
    }
    changed();
  }

  function onSubmit(event) {
    const form = event.target;
    const type = form.dataset?.ieltsForm;
    if (view !== 'ielts' || !type) return;
    event.preventDefault();
    if (type === 'quiz') {
      submitQuiz();
      document.querySelector('.ielts-page-head h1')?.focus();
      return;
    }
    const data = new FormData(form);
    const scores = Object.keys(skills).map(id => band(data.get(id)));
    const raw = ['listening', 'reading'].map(id => {
      const value = data.get(id + '-raw');
      return value === '' ? null : Number(value);
    });
    const paper = String(data.get('paper') || '').trim();
    const date = String(data.get('date') || '');
    if (scores.includes(null) || !paper || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      toast('請填寫試卷、日期和四科有效分數。');
      return;
    }
    const progress = state();
    const record = { paper, date, scores, raw };
    const index = progress.records.findIndex(entry => entry && entry.paper === paper && entry.date === date);
    if (index >= 0) progress.records[index] = record;
    else progress.records.push(record);
    changed(true);
    renderKeep();
    toast('模考總分 ' + overall(scores).toFixed(1) + ' 已儲存');
  }

  document.addEventListener('click', click);
  document.addEventListener('input', onInput);
  document.addEventListener('submit', onSubmit);
  window.addEventListener('pagehide', leave);
  setInterval(() => {
    update();
    if (view !== 'ielts' || !current?.item.questions) return;
    const end = state().timers[current.key];
    if (end && Date.now() >= end) submitQuiz();
  }, 1000);

  return { render, update, leave };
})();
