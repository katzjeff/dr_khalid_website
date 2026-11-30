/* Theme toggle, hexagon lattice portrait, and SDG filter */
(function(){
  var root=document.documentElement, btn=document.getElementById('theme');
  var mq=window.matchMedia('(prefers-color-scheme: dark)');
  try{var s=localStorage.getItem('theme'); if(s==='light'||s==='dark') root.setAttribute('data-theme',s);}catch(e){}
  function isDark(){var t=root.getAttribute('data-theme'); return t?t==='dark':mq.matches;}
  function sync(){var d=isDark(); btn.textContent=d?'☀':'☾'; btn.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');}
  btn.addEventListener('click',function(){
    var n=isDark()?'light':'dark'; root.setAttribute('data-theme',n);
    try{localStorage.setItem('theme',n);}catch(e){}
    sync();
  });
  if(mq.addEventListener) mq.addEventListener('change',sync);
  sync();
})();

(function(){
  var cl=document.getElementById('lat'), gl=document.getElementById('latlines');
  if(cl&&gl){
    var r=34, w=Math.sqrt(3)*r, c='', g='', i=0;
    var hex=function(x,y,s){var p=[];for(var k=0;k<6;k++){var a=Math.PI/180*(60*k-90);p.push((x+r*s*Math.cos(a)).toFixed(1)+','+(y+r*s*Math.sin(a)).toFixed(1));}return '<polygon points="'+p.join(' ')+'"';};
    for(var row=0;row*1.5*r<490;row++){
      for(var col=0;col<9;col++){
        var x=col*w+(row%2?w:w/2), y=row*1.5*r+r;
        if(x>400+w/2) break;
        var t=(x/400+y/460)/2, s=t<.4?1:Math.max(0,1-(t-.4)/.5);
        var j=Math.abs(Math.sin(i*12.9898+row*78.233)*43758.5453)%1; i++;
        if(s<1) s=Math.min(1,s*(.7+.6*j));
        if(s>.1) c+=hex(x,y,s*.95)+'/>';
        if(s<.98) g+=hex(x,y,.95)+' class="lat-line"/>';
      }
    }
    cl.innerHTML=c; gl.innerHTML=g;
  }
  var box=document.getElementById('filter'), items=[].slice.call(document.querySelectorAll('.pubs li')), meta={}, order=[];
  if(!box) return;
  items.forEach(function(li){var n=li.dataset.sdg, b=li.querySelector('.sdg'); if(!meta[n]){meta[n]={n:0,c:b.style.getPropertyValue('--c').trim(),name:b.querySelector('span').textContent}; order.push(+n);} meta[n].n++;});
  order.sort(function(a,b){return a-b;});
  function chip(k,label,count,color){var b=document.createElement('button'); b.type='button'; b.className='chip'; b.dataset.k=k; b.setAttribute('aria-pressed',k==='all'?'true':'false'); b.innerHTML=(color?'<i style="background:'+color+'"></i>':'')+label+' <em>'+count+'</em>'; return b;}
  box.appendChild(chip('all','All papers',items.length));
  order.forEach(function(n){box.appendChild(chip(String(n),'SDG '+n+': '+meta[n].name,meta[n].n,meta[n].c));});
  box.addEventListener('click',function(e){
    var b=e.target.closest('.chip'); if(!b) return;
    [].forEach.call(box.children,function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
    items.forEach(function(li){li.hidden=!(b.dataset.k==='all'||li.dataset.sdg===b.dataset.k);});
  });
})();
