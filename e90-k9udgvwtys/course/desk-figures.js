// The first chart in each chapter lets the reader change one input. Remaining
// checks use a comparison, a path, a composition or an ordered workflow.
const DESK_FIGURES=(()=>{
 const number=v=>Number(v.toFixed(3)).toLocaleString('en-US',{maximumFractionDigits:3});
 const data=[
 ['Sales rebased to 100','% of base','Supplier|Peers',[125,130],'bars',['Supplier sales',60,120,1,100,x=>[x/80*100,130],x=>'Growth gap · '+number(x/80*100-130)+' percentage points']],
 ['Exposure to plant X','units','Via A|Via B|Independent',[30,40,30],'mix'],
 ['Operating margin','%','Prior year|Current year',[12,100*13/120],'bars'],
 ['Profit bridge','HKD m','Opening|Volume|Margin|Closing',[30,7.5,-7.5,30],'bridge',['Closing margin (%)',8,20,1,12,x=>[30,7.5,2.5*(x-15),2.5*x],x=>'Net change · HKD '+number(2.5*x-30)+'m']],
 ['Cash after each event','HKD m','Opening|May|June',[18,-4,4],'path'],
 ['Market value after the split','HKD','Before|After',[2400,2440],'bars'],
 ['Issuer exposure','HKD m','Held|Pending|Add|Limit',[.7,.2,.15,1],'bars',['Proposed purchase (m)',0,.3,.01,.15,x=>[.7,.2,x,1],x=>.9+x>1.00001?'Above limit by '+number(x-.1)+'m':'Available headroom · '+number(.1-x)+'m']],
 ['Where are the shares?','shares','Allocated|Unassigned|Not filled',[780,20,200],'mix'],
 ['Reconcile both ways','','System A|Match trade IDs|System B',[],'flow'],
 ['Cost by fill','bp','First fill|Second fill|Weighted cost',[10,20,16],'bars',['Shares in first fill',0,500,10,200,x=>[10,20,20-x/50],x=>'Average fill · '+number(100.2-x/5000)+' for 500 shares']],
 ['Cost above 20 per share','HKD','Dealer A|Dealer B',[40,30],'bars'],
 ['Order evidence','million','Inquiry|Agreed|Ticket',[2,1.2,2],'path'],
 ['Cumulative EUR balance','EUR m','Opening|Mon|Wed',[0,-3,0],'path',['Monday payment (m)',1,6,.5,3,x=>[0,-x,3-x],x=>'Funding needed before Wednesday · EUR '+number(x)+'m']],
 ['Align the quotation','','USD per HKD|Take reciprocal|HKD per USD',[],'flow'],
 ['Hedge as a share of sales','%','Before|After',[60,120],'bars'],
 ['Observed prices','per 100','16:00|17:00',[99.2,99.8],'path',['17:00 price',98,101,.1,99.8,x=>[99.2,x],x=>'Unadjusted gap · '+number(x-99.2)+' per 100']],
 ['Interpolated spread','bp','3 years|4 years|7 years',[80,95,140],'curve'],
 ['Two paths to the same close','price','Start|Low|Close',[100,75,98],'barrier'],
 ['Expected loss by default probability','thousands','1%|2%|3%|4%|5%',[30,60,90,120,150],'path',['Recovery (%)',0,100,5,40,x=>[1,2,3,4,5].map(p=>50*p*(1-x/100)),x=>'At 3% default probability · '+number(150*(1-x/100))+' thousand']],
 ['Time to cash','million','Due|Available today|After settlement',[9,3,10.2],'bars'],
 ['Positive exposure','units','No offset|Within agreement',[10,6],'bars'],
 ['Sector allocation effect','bp','Sector effect|Zero exposure',[30,0],'bars',['Technology weight (%)',0,50,1,30,x=>[3*(x-20),0],x=>'Active weight · '+number(x-20)+' percentage points']],
 ['Weighted export exposure','percentage points','Company A|Company B|Company C',[16,12,5],'bars'],
 ['Risk and correlation','volatility %','−1|−0.5|0|0.5|1',[0,10,Math.sqrt(200),Math.sqrt(300),20],'path'],
 ['Change in fund assets','HKD','Opening|Price|New units|Closing',[10000,1000,1100,12100],'bridge',['New units',0,200,10,100,x=>[10000,1000,11*x,11000+11*x],x=>'Net inflow · HKD '+number(11*x)]],
 ['Full market value','million','Public float|Other holdings',[240,160],'mix'],
 ['Excess return per risk unit','ratio','Strategy A|Strategy B',[.375,.5],'bars'],
 ['Disclosure coverage','issuers','Reported|Estimated|Missing',[60,30,10],'mix',['Modelled issuers',0,40,1,30,x=>[60,x,40-x],x=>'Available · '+number(60+x)+'%   /   reported · 60%']],
 ['Emissions per unit','tonnes','Earlier|Later',[2,2.25],'bars'],
 ['Portfolio intensity','index points','Equal weights|Reweighted',[60,40],'bars'],
 ['Rows after joining trades','rows','Trade file|Ticker join|With venue',[2,4,2],'bars',['Matching venues',1,5,1,2,x=>[2,2*x,2],x=>'Surplus rows · '+number(2*x-2)]],
 ['Classification timeline','','March holding|July change|December review',[],'flow'],
 ['Check the unit','','0.45 per litre|× 160 litres|72 per barrel',[],'flow'],
 ['Price sequence','price','Open|Trade 2|Trade 3|Close',[21,24,20,23],'cancel',['Include second trade',0,1,1,0,x=>x?[21,24,20,23]:[21,null,20,23],x=>x?'Before cancellation · high 24':'After cancellation · high 23']],
 ['Sequence audit','','410 overlaps|411 arrives|412 missing|413 waits',[],'flow'],
 ['Queue depth over time','messages','0 s|10 s|20 s|30 s|40 s',[0,3000,6000,3000,0],'path'],
 ['Release and revision','%','Forecast|First|Revised',[2.8,3,2.7],'path',['First print (%)',2.4,3.4,.1,3,x=>[2.8,x,2.7],x=>'First surprise · '+number(x-2.8)+' percentage points']],
 ['Read the earnings release','','Sales beat|Check costs|Earnings miss',[],'flow'],
 ['From headline to residual','points','Stock|Market|Costs|Residual',[1.8,-1.1,-.4,.3],'bridge'],
 ['Amounts in common units','units','Team A|Team B',[12000,12000],'bars',['Team A scale factor',1,1000,1,1000,x=>[12*x,12000],x=>'Absolute difference · '+number(12000-12*x)]],
 ['Record reconciliation','keys','Unique|Duplicates',[215,3],'mix'],
 ['Loading status','orders','Loaded|Rejected|Unclear',[480,12,8],'mix'],
 ['Instruction control','messages','Group chat|Direct|Confirmed order',[1,1,1],'bars',['Direct messages',1,4,1,1,x=>[1,x,1],x=>number(x+1)+' messages · 1 instruction if confirmed as duplicates']],
 ['Quote validity','','10:01 quote|10:03 expiry|10:04 revision',[],'flow'],
 ['One time zone','','01:05 UTC|Add 8 hours|09:05 HKT',[],'flow'],
 ['Payment review','','Product label|Payoff formula|Review decision',[],'flow'],
 ['Control evidence','','13:55 order|14:00 list|14:05 edit',[],'flow'],
 ['Final batch status','records','Accepted|Rejected|Pending',[75,2,3],'mix',['Corrections accepted',0,7,1,5,x=>[70+x,7-x,3],x=>'Still open · '+number(10-x)]]
 ];
 const ink=['var(--jade)','var(--accent-text)','var(--muted)','var(--jade)'];
 function plot(i,x){
  const [,unit,title,raw,type,sim]=data[i],labels=title.split('|'),v=sim?sim[5](x):raw;
  if(type==='flow')return '<ol class="dx-steps">'+labels.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>';
  const max=Math.max(...v,0)||1,min=Math.min(...v,0),width=max-min;
  if(type==='bars'||type==='mix'){
   const sum=v.reduce((a,b)=>a+b,0);
   const mix=type==='mix'?'<div class="dx-stack">'+v.map((val,j)=>'<i style="width:'+val*100/sum+'%;background:'+ink[j]+'"></i>').join('')+'</div>':'';
   return mix+labels.map((l,j)=>'<div class="fo-bar"><span>'+(mix?'<i class="dx-dot" style="background:'+ink[j]+'"></i>':'')+esc(l)+'</span><b>'+number(v[j])+'</b>'+
     (mix?'':'<div><i style="background:'+ink[j]+';left:'+100*(Math.min(0,v[j])-min)/width+'%;width:'+100*Math.abs(v[j])/width+'%"></i><u style="left:'+(-100*min/width)+'%"></u></div>')+'</div>').join('');
  }
  const bridge=type==='bridge',barrier=type==='barrier';
  let running=0;
  const bars=v.map((n,j)=>{const from=(j===v.length-1||!j)?0:running;running=from+n;return [from,running]});
  const vals=v.filter(n=>n!==null),low=bridge?0:Math.min(...vals),high=bridge?Math.max(...bars.flat()):Math.max(...vals);
  const X=j=>type==='curve'?[34,92,266][j]:34+232*j/(v.length-1),Y=n=>125-(n-low)*94/(high-low||1);
  let h='<svg viewBox="0 0 300 167" role="img" aria-label="'+esc(labels.map((l,j)=>l+' '+(v[j]===null?'cancelled':number(v[j]))).join(', '))+'">';
  const line=(y,color='var(--line)')=>'<path d="M14 '+y+'H286" stroke="'+color+'" stroke-dasharray="4 3"/>';
  const curve=(arr,color)=>'<polyline fill="none" stroke="'+color+'" stroke-width="2.6" points="'+arr.map((n,j)=>n===null?'':X(j)+','+Y(n)).join(' ')+'"/>';
  h+=line(31)+line(125)+(low<0&&high>=0?line(Y(0),'var(--muted)'):line(78));
  if(!bridge)h+=curve(v,ink[0]);
  if(barrier)h+=curve([100,90,98],ink[1])+line(Y(80),ink[2])+'<text x="150" y="58">90</text><text x="252" y="99">Barrier 80</text>';
  if(type==='curve')h+='<circle cx="92" cy="'+Y(105)+'" r="4" fill="'+ink[1]+'"/><text x="135" y="'+Y(105)+'">105</text>';
  v.forEach((n,j)=>{
   const a=X(j),b=Y(n);
   if(bridge){
    const from=Y(bars[j][0]),to=Y(bars[j][1]);
    if(j)h+='<path d="M'+(X(j-1)+18)+' '+Y(bars[j-1][1])+' H'+(a-18)+'" stroke="var(--muted)" stroke-dasharray="3 3"/>';
    h+='<rect x="'+(a-18)+'" y="'+Math.min(from,to)+'" width="36" height="'+Math.abs(to-from)+'" rx="2" fill="'+ink[+(n<0)]+'"/><text x="'+a+'" y="'+(Math.min(to,from)-7)+'">'+((j===1||j===2)&&n>0?'+':'')+number(n)+'</text>';
   }else if(n!==null)h+='<circle cx="'+a+'" cy="'+b+'" r="4" fill="'+ink[0]+'"/><text x="'+a+'" y="'+(type==='curve'&&j===1?b+17:b-10)+'">'+number(n)+'</text>';
   h+='<text x="'+a+'" y="153">'+esc(n===null?'Void':labels[j])+'</text>';
  });
  return h+'</svg>'+(barrier?'<small>Blue · touched 75 &nbsp; / &nbsp; Gold · low of 90</small>':type==='curve'?'<small>Blue · straight-line estimate &nbsp; / &nbsp; Gold · observed</small>':'');
 }
 function render(i){
  const [title,unit,,,type,s]=data[i];
  return '<div class="dx-card"><div class="mk-eyebrow">Visual check · illustration</div><strong>'+esc(title)+'</strong>'+(unit?'<small> / '+esc(unit)+'</small>':'')+
   '<div class="dx-canvas">'+plot(i,s?.[4])+'</div>'+(s?'<label>'+esc(s[0])+'<output>'+number(s[4])+'</output><input type="range" min="'+s[1]+'" max="'+s[2]+'" step="'+s[3]+'" value="'+s[4]+'" data-desk="'+i+'"></label><div aria-live="polite">'+esc(s[6](s[4]))+'</div>':'')+'</div>';
 }
 document.addEventListener('input',e=>{
   const t=e.target;if(!t.matches('.dx-card input[data-desk]'))return;
   const i=+t.dataset.desk,x=+t.value,box=t.closest('.dx-card');
   box.querySelector('.dx-canvas').innerHTML=plot(i,x);
   box.querySelector('output').textContent=number(x);
   box.querySelector('[aria-live]').textContent=data[i][5][6](x);
 });
 return {render};
})();
