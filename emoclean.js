(function(){
var EM=/(?:\p{Emoji_Presentation}|\p{Extended_Pictographic})\uFE0F?(?:\u200D(?:\p{Emoji_Presentation}|\p{Extended_Pictographic})\uFE0F?)*|\uFE0F/gu;
var COL={'🔴':'#e53935','🔵':'#1e66d0','🟢':'#2e9e4f','🟡':'#f6c915','🟠':'#f57c00','🟣':'#8e44ad','⚫':'#222','⚪':'#fff','🟤':'#7b4a2a'};
function dot(c){return '<span style="display:inline-block;width:1em;height:1em;border-radius:50%;vertical-align:-.12em;background:'+c+';border:1px solid rgba(0,0,0,.25)"></span>';}
function fixText(n){var v=n.nodeValue;if(!v||!EM.test(v)){EM.lastIndex=0;return;}EM.lastIndex=0;
 var hasCol=false;for(var k in COL){if(v.indexOf(k)>=0){hasCol=true;break;}}
 if(hasCol&&n.parentNode&&n.parentNode.nodeType===1){var p=n.parentNode;if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName))return;
  var h=v.replace(/[<&]/g,function(c){return c==='<'?'&lt;':'&amp;'}).replace(EM,function(m){return COL[m.replace(/\uFE0F/g,'')]?dot(COL[m.replace(/\uFE0F/g,'')]):''});
  var s=document.createElement('span');s.innerHTML=h;p.replaceChild(s,n);return;}
 var t=v.replace(EM,'').replace(/[ \t]{2,}/g,' ').replace(/^\s+(?=\S)/,function(m){return v.indexOf('\n')>=0?m:''});
 if(t!==v)n.nodeValue=t;}
function walk(r){if(!r)return;if(r.nodeType===3){fixText(r);return;}if(r.nodeType!==1)return;if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(r.tagName))return;
 var w=document.createTreeWalker(r,4,null),a=[],x;while((x=w.nextNode()))a.push(x);a.forEach(fixText);
 var els=r.querySelectorAll?r.querySelectorAll('[placeholder],[aria-label],[title]'):[];
 for(var i=0;i<els.length;i++){['placeholder','aria-label','title'].forEach(function(at){var v=els[i].getAttribute(at);if(v&&EM.test(v)){els[i].setAttribute(at,v.replace(EM,'').trim())}EM.lastIndex=0;});}}

setInterval(function(){if(document.body)walk(document.body)},250);
try{var os=window.speechSynthesis&&speechSynthesis.speak;}catch(e){}
})();
