const COURSE_LEXICON = (() => {
  const data = typeof COURSE_LEXICON_DATA === 'undefined' ? [] : COURSE_LEXICON_DATA;
  const examples = typeof COURSE_LEXICON_EXAMPLES === 'undefined' ? {} : COURSE_LEXICON_EXAMPLES;
  const chars = typeof COURSE_LEXICON_SEARCH_CHARS === 'undefined' ? {} : COURSE_LEXICON_SEARCH_CHARS;
  const total = data.length;
  const days = 180;
  const pageSize = 20;
  const keys = new Map();
  const entries = data.map(([en, zh, ipa, alias], i) => {
    const k = en.toLowerCase();
    const [ex, exzh, exId, exAuthor, machine, zhId, zhAuthor] = Object.hasOwn(examples, k) ? examples[k] : [];
    const word = { en, zh, ipa, alias, k, ex, exzh, exId, exAuthor, machine, zhId, zhAuthor, rank: i + 1, day: Math.ceil((i + 1) * days / total) };
    keys.set(k, word);
    if (alias) keys.set(alias, word);
    return word;
  });

  function bounds(day) {
    return [Math.floor((day - 1) * total / days), Math.floor(day * total / days)];
  }

  const groups = LESSON_ORDER.map((ids,i)=>ids.map(id=>{
    const w=entries[id-1];w.day=i+1;return w;
  }));
  function words(day) {
    return groups[day-1]?.slice()||[];
  }

  function find(en) {
    return keys.get(en.toLowerCase());
  }

  function at(rank) {
    return entries[rank - 1];
  }

  function search(query, limit) {
    const needle = query.toLowerCase();
    const zh = Array.from(needle, char => chars[char] || char).join('');
    const matches = [[], [], []];
    let count = 0;
    for (const word of entries) {
      const alias = word.alias || '';
      const rank = word.k === needle || alias === needle ? 0
        : word.k.startsWith(needle) || alias.startsWith(needle) ? 1
        : word.k.includes(needle) || alias.includes(needle) || word.zh.includes(zh) ? 2 : -1;
      if (rank < 0) continue;
      count++;
      if (matches[rank].length < limit) matches[rank].push(word);
    }
    return { count, items: matches.flat().slice(0, limit) };
  }

  function deck(day, reviews, today) {
    const due = [], fresh = [];
    for (const word of words(day)) {
      const review = reviews[word.k];
      if (!review) fresh.push(word.k);
      else if (review.d < today || (review.d === today && (!review.at || review.at <= Date.now()))) due.push(word.k);
    }
    return due.concat(fresh).slice(0, 15);
  }

  function mastered(reviews) {
    return Object.keys(reviews).filter(k => keys.get(k)?.k === k && reviews[k]?.b >= 3).length;
  }

  return { total, pageSize, bounds, words, find, at, search, deck, mastered };
})();
