const BOOK_VISUALS_UI = (() => {
  const formatter = new Intl.NumberFormat('en-HK', {maximumFractionDigits:4});
  const number = value => formatter.format(Object.is(value, -0) ? 0 : value);
  const amount = (value, unit) => number(value) + (unit === '%' ? unit : unit ? ' ' + unit : '');

  function bars(points, unit, bridge = false) {
    let running = 0;
    const rows = points.map(([label, value], index) => {
      const delta = bridge && index > 0 && index < points.length - 1;
      const from = delta ? running : 0;
      const to = from + value;
      running = to;
      return {label, value, delta, from, to};
    });
    const edges = rows.flatMap(row => [row.from, row.to]);
    const min = Math.min(0, ...edges), max = Math.max(0, ...edges);
    const position = value => 100 * (value - min) / (max - min || 1);
    return '<ol class="bk-bar-chart" style="--bk-zero:' + position(0) + '%">' +
      rows.map(({label, value, delta, from, to}) => {
        const left = position(Math.min(from, to)), width = position(Math.max(from, to)) - left;
        const sign = delta && value > 0 ? '+' : '';
        return '<li><div class="bk-bar-key"><span>' + esc(label) + '</span><strong>' + sign + esc(amount(value, unit)) + '</strong></div>' +
          '<div class="bk-bar-track" aria-hidden="true"><i class="' + (value < 0 ? 'down' : delta ? 'up' : '') +
          '" style="left:' + left + '%;width:' + width + '%"></i></div>' + (delta ? '<span class="bk-bar-total">Running total ' + esc(amount(to, unit)) + '</span>' : '') + '</li>';
      }).join('') + '</ol>';
  }

  function line(points, unit) {
    const values = points.map(([,value]) => value);
    const lo = Math.min(...values), hi = Math.max(...values);
    const pad = (hi - lo) * .08 || Math.abs(hi) * .08 || 1;
    const min = lo - pad, max = hi + pad;
    const x = index => 63 + 272 * index / Math.max(points.length - 1, 1);
    const y = value => 108 - 92 * (value - min) / (max - min);
    const grid = [...new Set([lo, (lo + hi) / 2, hi])].map(value =>
      '<line x1="63" x2="335" y1="' + y(value) + '" y2="' + y(value) + '"/><text x="58" y="' + (y(value) + 4) + '" text-anchor="end">' +
      esc(number(value)) + '</text>').join('');
    const path = points.map(([,value], index) => x(index) + ',' + y(value)).join(' ');
    return '<p class="bk-axis-unit">'+esc(unit)+'</p><svg class="bk-line-chart" viewBox="0 0 360 133" aria-hidden="true">' + grid +
      '<polyline points="' + path + '"/>' + points.map(([label,value],index) =>
      '<circle cx="' + x(index) + '" cy="' + y(value) + '" r="3.7"/><text x="'+x(index)+'" y="124" text-anchor="middle">'+esc(label)+'</text>').join('') + '</svg>' +
      '<dl class="bk-series-values">' + points.map(([label,value]) =>
        '<div><dt>' + esc(label) + '</dt><dd>' + esc(number(value)) + '</dd></div>').join('') + '</dl>';
  }

  function flow(points) {
    return '<ol class="bk-flow-chart">' + points.map(([label, detail]) =>
      '<li><strong>' + esc(label) + '</strong><span>' + esc(detail) + '</span></li>').join('') + '</ol>';
  }

  const simulations = {
    c44:{
      text:'A fixed-rate position has a signed DV01 of −USD 24,000 per bp. Each hedge lot adds +USD 3,200 per bp. Test a parallel move. The approximation holds sensitivities constant and excludes convexity, curve twists and trading costs.',
      controls:[['shock','Parallel rate change','bp',-50,50,1,10],['lots','Hedge position','lots',0,10,1,6]],
      result({shock,lots}){
        const hedge = 3200 * lots;
        return {
          rows:[['Bond P&L',-24000*shock],['Hedge P&L',hedge*shock],['Combined P&L',(hedge-24000)*shock]],
          unit:'USD',
          note:'Combined signed DV01 = −24,000 + 3,200 × '+number(lots)+' = '+amount(hedge-24000,'USD per bp')+'.'
        };
      }
    },
    c61:{
      text:'Start from HK$24m in correctly valued net assets and 3m units. An investor subscribes for HK$800,000. The pricing error is a percentage of correct net assets. Assume no fees and allow fractional units.',
      controls:[['error','Net-asset pricing error','%',-2,2,.25,1]],
      result({error}){
        const correct = 8, published = correct*(1+error/100);
        const correctUnits = 800000/correct, issued = 800000/published;
        return {
          rows:[['Units at corrected NAV',correctUnits],['Units at published NAV',issued]],
          unit:'units',
          note:'Corrected NAV is HK$8 per unit. Published NAV is HK$'+number(published)+' per unit. Units issued minus units due = '+amount(issued-correctUnits,'units')+'.'
        };
      }
    }
  };

  function simulationResult(simulation, values) {
    const {rows, unit, note} = simulation.result(values);
    return bars(rows,unit)+'<p class="bk-sim-note" role="status">'+esc(note)+'</p>';
  }

  function simulator(id) {
    const simulation = simulations[id];
    if (!simulation) return '';
    const controls = simulation.controls.map(([key,label,unit,min,max,step,value]) => {
      const controlId = 'bk-sim-'+id+'-'+key;
      return '<div class="bk-sim-field"><label for="'+controlId+'">'+esc(label)+'</label>' +
        '<output for="'+controlId+'">'+esc(amount(value,unit))+'</output>' +
        '<input type="range" id="'+controlId+'" name="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'" data-bk-sim-input aria-valuetext="'+esc(amount(value,unit))+'"></div>';
    }).join('');
    const defaults = Object.fromEntries(simulation.controls.map(([key,,,,,,value])=>[key,value]));
    return '<details class="dd bk-sim" data-bk-sim="'+id+'"><summary lang="zh-Hant">調整假設，看結果怎樣變</summary><p>'+esc(simulation.text)+'</p>' +
      '<div class="bk-sim-controls">'+controls+'</div><div data-bk-sim-results>'+simulationResult(simulation,defaults)+'</div></details>';
  }

  function refresh(input) {
    const panel = input.closest('[data-bk-sim]'), simulation = panel && simulations[panel.dataset.bkSim];
    if (!simulation) return;
    const values = {};
    for (const [key,,unit] of simulation.controls) {
      const field = panel.querySelector('input[name="'+key+'"]');
      const value = field.valueAsNumber;
      values[key] = value;
      const formatted = amount(value, unit);
      panel.querySelector('output[for="'+field.id+'"]').textContent = formatted;
      field.setAttribute('aria-valuetext', formatted);
    }
    panel.querySelector('[data-bk-sim-results]').innerHTML = simulationResult(simulation, values);
  }

  function render(id, visual) {
    const {type,title,context,points,unit,takeaway} = visual;
    const chart = type === 'flow' ? flow(points) : type === 'line' ? line(points,unit) : bars(points,unit,type==='bridge');
    return '<figure class="vzf bk-visual" id="bk-visual-'+id+'" tabindex="-1" aria-labelledby="bk-visual-title-'+id+'" lang="en">' +
      '<figcaption id="bk-visual-title-'+id+'" class="vzt"><span lang="zh-Hant">金融圖解</span> '+esc(title)+'</figcaption>' +
      '<p class="bk-visual-context">'+esc(context)+'</p>'+chart+'<p class="bk-visual-takeaway">'+esc(takeaway)+'</p>'+simulator(id)+'</figure>';
  }

  return {render, refresh};
})();
