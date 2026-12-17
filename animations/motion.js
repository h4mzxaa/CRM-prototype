// One timeline for all numeric displays. A refresh with the same data does not restart it.
(() => {
  'use strict';
  const one = s => document.querySelector(s);
  const all = (s, scope=document) => [...scope.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = 'cubic-bezier(.19,.81,.28,1)';
  const fmt = new Intl.NumberFormat('en-PK', {maximumFractionDigits:0});
  const ring=one('#gaugeValue'), label=one('#gaugeText'), circumference=2*Math.PI*52;
  ring.style.strokeDasharray=String(circumference);
  const nums=[ring,one('#profitHero'),...all('[data-kpi]')];
  const displayed=nums.map(()=>0);
  let target=[], frame=0;
  function draw(i,value) {
    displayed[i]=value;
    if(i===0) {
      ring.style.strokeDashoffset=String(circumference*(1-value/100));
      ring.style.opacity=value>0?1:0;
      const percent=Math.round(value)+'%';
      if(label.textContent!==percent)label.textContent=percent;
    } else {
      const text=(i>1?'PKR ':'')+fmt.format(Math.round(value));
      if(nums[i].textContent!==text)nums[i].textContent=text;
    }
  }
  function numbers(force=false) {
    if(!one('#screen-dashboard.active'))return;
    const next=nums.map(n=>Number(n.dataset.count)||0);
    if(!force&&next.every((x,i)=>x===target[i]))return;
    const first=!target.length;
    cancelAnimationFrame(frame);
    target=next;
    const initial=displayed.slice();
    if(reduce.matches){next.forEach((v,i)=>draw(i,v));return}
    let origin;
    function update(now) {
      if(origin===undefined)origin=now;
      const t=now-origin;
      next.forEach((v,i)=>{
        const duration=first?(i===0?1750:1180):720;
        const p=Math.min(1,Math.max(0,(t-(first?120+26*i:0))/duration));
        if(p===1&&displayed[i]===v)return;
        const k=p===1?1:1-(1-p)**3*(1+2.4*p);
        draw(i,p===1?v:initial[i]+(v-initial[i])*k);
      });
      if(t<(first?1880:720))frame=requestAnimationFrame(update);
    }
    if(first)nums.forEach((n,i)=>draw(i,0));
    frame=requestAnimationFrame(update);
  }

  // Clip both paths at the same x position as the travelling point.
  const chart=one('.chart-wrap'), path=one('#salesLine'), svg=one('.chart-svg');
  const dots=all('circle[cx]',svg), labels=all('.chart-labels span'), crop=one('#chartCut'),head=one('#cursor');
  const length=path.getTotalLength();
  let running=false,graphFrame=0,seen=0;
  function rest(full) {
    cancelAnimationFrame(graphFrame);
    running=full; seen=full?dots.length:0;
    crop.setAttribute('width',full?'640':'0');
    head.style.opacity=0;
    dots.forEach(d=>{d.getAnimations().forEach(a=>a.cancel());d.style.opacity=full?1:0});
    labels.forEach(l=>l.classList.toggle('visited',full));
  }
  function plot(){
    if(running||reduce.matches)return;
    running=true;
    let start;
    function trace(time) {
      if(start===undefined)start=time;
      const p=Math.min(1,(time-start)/2100);
      const pos=path.getPointAtLength(length*(p*.55+.45*(1-Math.cos(Math.PI*p))/2));
      crop.setAttribute('width',pos.x+11);
      head.setAttribute('transform','translate('+pos.x+' '+pos.y+')');
      head.style.opacity=Math.min(1,p*15,(1-p)*12);
      while(seen<dots.length && dots[seen].cx.baseVal.value<=pos.x+1){
        const dot=dots[seen];
        dot.style.opacity=1;
        dot.animate([{transform:'scale(.4)'},{transform:'scale(1.45)',offset:.55},{transform:'scale(1)'}],{duration:400,easing:'ease-out'});
        labels[seen++].classList.add('visited');
      }
      if(p<1)graphFrame=requestAnimationFrame(trace);
      else crop.setAttribute('width','640');
    }
    graphFrame=requestAnimationFrame(trace);
  }
  let visible=0;
  rest(reduce.matches);
  new IntersectionObserver(entries=>{
    for(const e of entries) {
      visible=e.intersectionRatio;
      if(reduce.matches)continue;
      if(visible>=.33)plot();
      else if(!e.isIntersecting&&running)rest(false);
    }
  },{threshold:[0,.33]}).observe(chart);

  const animations=new WeakMap();
  function glide(n,x,y,delay=0,duration=640,alpha=.38) {
    if(reduce.matches||!n)return;
    animations.get(n)?.cancel();
    const a=n.animate([{translate:x+'px '+y+'px',opacity:alpha},{translate:'0px 0px',opacity:1}],{duration,delay,fill:'backwards',easing:ease});
    animations.set(n,a);
  }
  const cards=new IntersectionObserver(entries=>{
    let idx=0;
    entries.forEach(e=>{
      if(!e.isIntersecting)return;
      const c=e.target;
      cards.unobserve(c);
      const dx=Number(c.dataset.dir)||0, delay=Math.min(idx++*42,175);
      glide(c,dx,13,delay,700,.44);
      all('.card-title,.kpi-top,.kpi-note,.quick-actions > *, .mini-stat,.field,.badge-person,.list-row,.top-customer,.order-top,.order-actions,.total-box,.note-card',c).forEach((n,i)=>{
        glide(n,dx*.32,6,delay+40+Math.min(i,8)*34,570,.68);
      });
    });
  },{rootMargin:'0px 0px 4% 0px'});
  const bars=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(!e.isIntersecting)return;
    bars.unobserve(e.target);
    if(!reduce.matches)e.target.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:1160,delay:100,fill:'backwards',easing:ease});
  }));
  const watchBars=()=>{bars.disconnect();all('.screen.active .bar-fill').forEach(b=>bars.observe(b))};
  let active;
  function enter(){
    const screen=one('.screen.active');
    if(screen===active)return;
    active=screen;
    cards.disconnect();
    all('.screen-head .eyebrow,.screen-head h1,.screen-head .subhead,.screen-head .filter-row,.screen-head > .pill',screen).forEach((n,i)=>glide(n,0,13,i*48,680));
    all('.reveal,.section-card,.expense-grid + .glass',screen).forEach((c,i)=>{
      c.dataset.dir=(i%2?1:-1)*(innerWidth<600?10:19);
      cards.observe(c);
    });
    watchBars();
    numbers();
  }
  all('.brand-area,.top-actions').forEach((n,i)=>glide(n,0,-10,30*i,550,.55));
  enter();
  addEventListener('orderbolt:screenchange',enter);
  addEventListener('orderbolt:datarefresh',()=>{numbers();watchBars()});
  addEventListener('orderbolt:fill',()=>{
    if(reduce.matches)return;
    all('#orderForm input').forEach((input,i)=>input.animate([
      {backgroundColor:'rgba(52,211,153,.22)',borderColor:'#34d399',translate:'0 3px'},
      {backgroundColor:'rgba(0,0,0,.2)',borderColor:'rgba(255,255,255,.1)',translate:'0 0'}
    ],{duration:860,delay:50*i,easing:ease}));
  });
  reduce.addEventListener('change',()=>{
    if(reduce.matches)document.getAnimations().forEach(a=>{if(a instanceof Animation && a.effect?.getTiming().iterations===1)a.cancel()});
    rest(reduce.matches);if(visible>=.33)plot();numbers(true);
  });
})();
