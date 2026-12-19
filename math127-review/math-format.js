// Format plain-text math without an external library.
function formatMathText(text, depth=0) {
 const escapeMath = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 if(depth>5)return escapeMath(text);
 const atom = String.raw`(?:[a-zA-Z√π]*[′″]?\([^()\n]*\)|[a-zA-Z0-9π∞√]+)(?:[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+|\^(?:\([^()\n]*\)|[-−]?\d+|[a-zA-Z]))?`;
 const fraction = new RegExp("(" + atom + ")\\s*/\\s*(" + atom + ")", "g");
 function powers(s) {
  const re=/\^(?:\(([^()\n]*)\)|([-−]?\d+|[a-zA-Z]))/g;
  let out="",last=0,m;
  while((m=re.exec(s))){out+=escapeMath(s.slice(last,m.index))+"<sup>"+escapeMath(m[1]??m[2])+"</sup>";last=re.lastIndex}
  return out+escapeMath(s.slice(last));
 }
 let out="",last=0,m;
 while((m=fraction.exec(text))){
  if(/^[a-zA-Z]{2,}$/.test(m[1])||/^[a-zA-Z]{2,}$/.test(m[2]))continue;
  out+=powers(text.slice(last,m.index));
  out+='<span class="math-frac" role="math" aria-label="'+escapeMath(m[1]+" divided by "+m[2])+'"><span class="math-num">'+formatMathText(m[1],depth+1)+'</span><span class="math-den">'+formatMathText(m[2],depth+1)+'</span></span>';
  last=fraction.lastIndex;
 }
 return out+powers(text.slice(last));
}
function formatMath(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){
  if(node.parentElement?.closest("select,textarea,script,style,.math-frac,sup"))return NodeFilter.FILTER_REJECT;
  return /[\/^]/.test(node.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
 }});
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 for(const node of nodes){const span=document.createElement("span");span.innerHTML=formatMathText(node.nodeValue);node.replaceWith(...span.childNodes)}
}
