(function(){
if(document.getElementById('sp'))return;
document.body.insertAdjacentHTML('beforeend',"<div id=\"sp\" role=\"toolbar\" aria-label=\"Selected text\"><button id=\"sp-r\" title=\"Reply\" aria-label=\"Reply\"><i class=\"ti ti-arrow-back-up\" aria-hidden=\"true\"></i></button><button id=\"sp-c\" title=\"Copy\" aria-label=\"Copy\"><i class=\"ti ti-copy\" aria-hidden=\"true\"></i></button></div>");
var p=document.getElementById('sp'),r=document.getElementById('sp-r'),c=document.getElementById('sp-c'),l=c.firstChild,t='',w;
function ic(n,x){l.className='ti ti-'+n;c.title=x;c.setAttribute('aria-label',x)}
function hide(){p.style.display='none'}
function show(){
var s=getSelection();t=s.toString().trim();
if(!t||!s.rangeCount)return hide();
ic('copy','Copy');p.style.display='flex';p.style.left='0';p.style.top='0';
var o=p.getBoundingClientRect(),g=s.getRangeAt(0),e=g.getBoundingClientRect(),b=g.getClientRects()[0]||e,W=document.documentElement.clientWidth;
var x=Math.max(4,Math.min(b.left+b.width/2-o.width/2,W-o.width-4)),y=b.top-o.height-6;
if(y<4)y=e.bottom+6;
p.style.left=(x-o.left)+'px';p.style.top=(y-o.top)+'px';
}
document.addEventListener('selectionchange',function(){clearTimeout(w);w=setTimeout(show,200)});
p.addEventListener('mousedown',function(e){e.preventDefault()});
r.onclick=function(){sendPrompt(t.split(/\n+/).map(function(x){return '> '+x}).join('\n')+'\n→ ');getSelection().removeAllRanges();hide()};
function old(){var a=document.createElement('textarea');a.value=t;a.style.cssText='position:absolute;top:0;opacity:0';document.body.appendChild(a);a.focus({preventScroll:true});a.select();var k=false;try{k=document.execCommand('copy')}catch(e){}a.remove();return k}
function done(k){clearTimeout(w);k?ic('check','Copied'):ic('alert-triangle','Not copied: press Cmd+C');p.style.display='flex';setTimeout(function(){hide();ic('copy','Copy')},1200)}
c.onclick=function(){var s=getSelection(),g=s.rangeCount?s.getRangeAt(0).cloneRange():null;
function back(){var k=old();if(g){s.removeAllRanges();s.addRange(g)}setTimeout(function(){done(k)},0)}
if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){done(true)},back);else back()};
})();
