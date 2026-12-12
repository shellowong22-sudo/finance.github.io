// Keep offsets in the extracted page so every word still opens its original sentence.
const STUDY_LAYOUT = (() => {
  const span=(from,n)=>Array.from({length:n},(_,i)=>from+i);
  const rows=(from,n,width)=>span(0,n).map(i=>span(from+i*width,width));
  const persons=i=>[['人称',i,i+1],...rows(i+2,2,3),[i+8,span(i+9,4),span(i+13,4)]];
  // Row order and merged cells from the source tables. Indices refer to the PDF text.
  const grammarTables={
    7:[rows(14,10,3)],
    18:[[['人称',7,8],...rows(9,8,3)],[[42,43],...span(0,8).map(i=>[span(44+i*4,2),span(46+i*4,2)])]],
    19:[[['含义',2],...rows(3,8,2)]],
    23:[rows(27,6,3)],
    27:[[[18,19,20],[21,22,23],[24,25,[26,27]],[28,29,[30,31,32]]]],
    74:[persons(14)],75:[[['形式',17,18],...rows(19,2,3)],persons(35)],
    94:[[['时间',...span(5,4)],...span(9,4).map(i=>[i,...span(5,4).map(j=>({name:[j,i]}))])]],
    96:[[['动词形式','例词'],...span(3,5).map(i=>[i,i+5])]],
    113:[[[10,11,12],...rows(14,7,2).map((r,i)=>[i?'':13,...r]),[28,29,30],['',31,32],[33,34,35],[36,37,38]]],
    137:[[[12,13],[span(14,5),span(19,5)]]],
    159:[[['假设',18,19],[20,21,22],[23,24,25],[26,[27,28,29],30]]]
  };
  function table(block,lines,inline){
    const refs=block.flat(2).filter(Number.isInteger);
    const cell=c=>typeof c==='string'?esc(c):c.name?esc(c.name.map(i=>lines[i]).join('')):
      (Array.isArray(c)?c:[c]).map(i=>inline(lines[i],i)).join('<br>');
    const html=block.map((row,i)=>'<tr>'+row.map(c=>i?'<td>'+cell(c)+'</td>':'<th scope="col">'+cell(c)+'</th>').join('')+'</tr>');
    return {start:Math.min(...refs),end:Math.max(...refs),html:'<div class="hs-matrix"><table><thead>'+html.shift()+'</thead><tbody>'+html.join('')+'</tbody></table></div>'};
  }
  function render(id,p,lines,title,inline){
    const grammar=id==='grammar',speech=id==='speech',ipa=id==='ipa';
    const text=(i,s=lines[i])=>inline(s,i,lines[i].indexOf(s));
    const normalized=s=>s.replace(/\s|➤/g,'');
    const grids=(grammar&&grammarTables[p]||[]).map(t=>table(t,lines,inline));
    const blocks=[];
    function add(kind,html){
      const last=blocks.at(-1);
      if(last&&kind&&last.kind===kind)last.html+=html;
      else blocks.push({kind,html});
    }
    const section=(h)=>add('','<h2 class="hs-section">'+h+'</h2>');
    const note=(label,body)=>add('','<aside class="hs-note"><strong>'+label+'</strong><div>'+body+'</div></aside>');
    const audio=en=>'<button class="hs-listen" data-say="'+esc(en)+'" title="朗讀" aria-label="朗讀 '+esc(en)+'">'+ICON.spk+'</button>';
    for(let i=0;i<lines.length;i++){
      const s=lines[i],next=lines[i+1]||'';
      if((!i||s.startsWith('➤'))&&normalized(s)===normalized(title))continue;
      if(grammar&&s.startsWith('➤')&&normalized(s)===normalized(title.replace(/^\d+(?:\.\d+)?\s+/,'')))continue;
      const grid=grids.find(g=>g.start===i);
      if(grid){add('',grid.html);i=grid.end;continue}
      const toc=s.match(/^(.+?)\s*\.{3,}\s*(\d+)$/);
      if(toc){add('','<a class="hs-index" href="#lib-study-'+id+'-'+Number(toc[2])+'">'+esc(toc[1])+' <b>'+toc[2]+'</b></a>');continue}
      if(/^➤\s*(温馨提示|重要提醒|特别提醒)$/.test(s)&&next&&!/^[➤•]/.test(next)){
        note(text(i,s.slice(1).trim()),text(i+1));i++;continue;
      }
      if(/^➤/.test(s)){section(text(i,s.slice(1).trim()));continue}
      if(s==='练习'||s==='总结'||ipa&&/的读音和发音规则$|^如何用音标|^动词过去式和过去分词后缀/.test(s)||
        speech&&(/^(什么是|如何|弱读的规律|可以弱读的单词)|型连读$/.test(s)||s.length<14&&/爆破$|连读$|不送气现象$/.test(s))){
        section(text(i));continue
      }
      if(speech&&s==='词性'&&next==='单词'){
        add('','<div class="hs-stress hs-stress-head"><span>'+text(i)+'</span><span>'+text(i+1)+'</span><span>'+text(i+2)+'</span><span>'+text(i+3)+'</span></div>');
        i+=3;continue
      }
      if(speech&&p===20&&!i)add('','<div class="hs-stress hs-stress-head"><span>词性</span><span>单词</span><span>重读</span><span>弱读</span></div>');
      if(speech&&p>=19&&p<=21){
        const group=s==='情态'?2:/^(冠词|副词|限定词|be 动词|助动词|连词|介词|代词)$/.test(s)?1:0;
        const j=i+group;
        if(/^[A-Za-z]+$/.test(lines[j])&&/^\[/.test(lines[j+1])&&/^\[/.test(lines[j+2])){
          add('','<div class="hs-stress"><span>'+span(i,group).map(k=>text(k)).join('')+'</span><span>'+text(j)+'</span><span>'+text(j+1)+'</span><span>'+text(j+2)+'</span></div>');
          i=j+2;continue
        }
      }
      if(grammar&&p===14&&s.includes('　')){
        add('chart','<div class="hs-variant">'+s.split('　').map(x=>'<span>'+text(i,x)+'</span>').join('')+'</div>');continue
      }
      if(ipa&&s.startsWith('发音规则：')){
        if(s===next)continue;
        if(next.startsWith('发音规则：')){
          add('','<div class="hs-prose">'+text(i)+'</div>');continue
        }
        add('','<div class="hs-rule">'+text(i)+'</div>');continue
      }
      if(grammar&&p===6&&[17,19,21,24,26].includes(i)){
        const pair=next.match(/^(.+?\.)\s*(.+)$/);
        add('forms','<div class="hs-form"><div class="hs-form-rule">'+text(i,s.slice(1).trim())+'</div>'+
          '<div><span class="hs-en" lang="en">'+text(i+1,pair[1])+'</span><span class="hs-zh">'+text(i+1,pair[2])+'</span></div>'+audio(pair[1])+'</div>');
        i++;continue
      }
      if(/^•/.test(s)){
        const bare=s.slice(1).trim();
        if(grammar&&p===6&&bare==='be 动词'){section(text(i,bare));continue}
        add('','<div class="hs-bullet">'+text(i,bare)+'</div>');continue
      }
      const numbered=s.match(/^(\d{1,2})(?:\.\s*|\s+)(.+)$/);
      if(numbered&&!/^[A-Za-z].*[.?!]/.test(numbered[2])){
        const parts=numbered[2].split(/\s*→\s*/);
        if(parts.length===2){
          add('chart','<div class="hs-flow"><span>'+text(i,parts[0])+'</span><span>→</span><b>'+text(i,parts[1])+'</b></div>');continue
        }
        add('','<h3 class="hs-step"><span>'+numbered[1]+'</span><div>'+text(i,numbered[2])+'</div></h3>');continue
      }
      const native=s.match(/^([A-Za-z'’-]+)\s*(\[[^\]]+\])\s*([\u3400-\u9fff].*)$/);
      if(native){
        add('vocab','<div class="hs-vrow"><b>'+text(i,native[1])+'</b><span>'+text(i,native[2])+'</span><span class="hs-zh">'+text(i,native[3])+'</span>'+audio(native[1])+'</div>');continue
      }
      // Only pair distinct source lines when they form one verified example.
      if(grammar&&p===4&&i>=2&&i<=32&&(i-2)%5===0){
        const bits=span(i+1,3).map(j=>{
          const [cn,en]=lines[j].split('：');
          return '<div><b>'+text(j,en)+'</b><span class="hs-zh">'+text(j,cn)+'</span></div>';
        });
        add('','<div class="hs-build"><div class="hs-parts">'+bits.join('<i>+</i>')+'</div>'+
          '<div class="hs-example"><div><span class="hs-en" lang="en">'+text(i+4)+'</span><span class="hs-zh">'+text(i)+'</span></div>'+audio(lines[i+4])+'</div></div>');
        i+=4;continue
      }
      const wrong=/（错[误]?）/.test(s);
      const correct=s.match(/^(正确答案|疑问|否定|一般疑问句|否定句|肯定句|例)[：:]\s*([A-Za-z].*[.?!])$/);
      const clean=numbered?numbered[2]:s;
      const a=clean.match(/^(-?\s*[A-Za-z][A-Za-z0-9,.!?'"’:/\- ()…]*?)\s*([\u3400-\u9fff].*)$/);
      const z=clean.match(/^([\u3400-\u9fff].*?[。？！])\s*([A-Za-z][^。！？\u3400-\u9fff]*[.!?])$/);
      let en='',zh='',label='',idx=i,zi=i;
      if(correct){label=correct[1];en=correct[2]}
      else if(wrong&&/^[A-Za-z]/.test(clean)){en=clean.split('（')[0].trim();zh=clean.slice(clean.indexOf('（'))}
      else if(z){zh=z[1];en=z[2]}
      else if(a&&!/[：:→]/.test(a[1])&&(!grammar||(!/^(表示|的读音|变为|的用法|的发音|引导|后面|作主语|在.*中)/.test(a[2])&&!/[A-Za-z]/.test(a[2])))){
        en=a[1].trim();zh=a[2];
      }else if(/^-?\s*[A-Za-z][^。！？\u3400-\u9fff]+[.!?]$/.test(clean)){
        en=clean;
        if(/^-?\s*[\u3400-\u9fff][^：:A-Za-z]*[。！？]$/.test(next)&&
           (speech||(grammar&&p===6&&i===34))){zh=next;zi=++i}
      }
      if(en){
        let sound='';
        if(!grammar)while(/^(?:中速：|快速：)?\[[^\]]+\]$/.test(lines[i+1]||'')){
          sound+='<span class="hs-sound">'+text(++i)+'</span>';
        }
        const badge=numbered?'<span class="hs-num">'+numbered[1]+'. </span>':label?'<span class="hs-label">'+esc(label)+'</span>':'';
        add('examples','<div class="hs-example'+(wrong?' hs-wrong':correct?' hs-correct':'')+'"><div>'+badge+
          '<span class="hs-en" lang="en">'+text(idx,en)+'</span>'+sound+(zh?'<span class="'+(wrong?'hs-error':'hs-zh')+'">'+text(zi,zh)+'</span>':'')+
          '</div>'+(wrong?'':audio(en.replace(/^-\s*/,'')))+'</div>');continue
      }
      if(/^注意[：:]/.test(s)){note('注意',text(i,s.slice(3)));continue}
      add('','<div class="hs-prose">'+text(i)+'</div>');
    }
    return blocks.map(({kind,html})=>kind?'<div class="hs-'+kind+'">'+html+'</div>':html).join('');
  }
  return {render};
})();
