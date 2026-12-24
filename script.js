'use strict';
const engine = typeof module !== 'undefined' && module.exports ? require('./vendor/marked.js') : window.marked;
const escapeHtml = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function safeUrl(s, image) {
  if (/[\s\x00-\x1f\x7f\\&]/.test(s.replace(/&amp;/g,''))) return false;
  return !s.startsWith('//') && (!/^[^/?#]*:/.test(s) || /^https?:\/\//i.test(s) || (!image && /^mailto:/i.test(s)));
}
const renderer = new engine.Renderer();
renderer.html = escapeHtml;
renderer.link = (href,title,text) => safeUrl(href,false) ? '<a href="'+escapeHtml(href)+'" rel="noopener noreferrer"'+(title?' title="'+escapeHtml(title)+'"':'')+'>'+text+'</a>' : text;
renderer.image = (href,title,text) => safeUrl(href,true) ? '<img src="'+escapeHtml(href)+'" alt="'+escapeHtml(text)+'" loading="lazy"'+(title?' title="'+escapeHtml(title)+'"':'')+'>' : escapeHtml(text);
const options = {gfm:true, renderer, mangle:false, headerIds:false};
function parse(md){return engine.parse(md,options);}
function inline(md){return engine.parseInline(md,options);}
if(typeof module !== 'undefined') module.exports={parse,inline};
if(typeof document !== 'undefined') {
  const input=document.getElementById('input'), preview=document.getElementById('preview');
  function render(){preview.innerHTML=parse(input.value);}
  input.addEventListener('input',render);render();
}
