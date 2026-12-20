// Format plain-text math without an external library.
function formatMathText(text, depth=0) {
 const escapeMath = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 if(depth>5)return escapeMath(text);
 // Protect exponents before looking for fractions. A slash in an exponent
 // belongs inside the superscript.
 const exponents=[];
 let protectedText="";
 for(let i=0;i<text.length;i++){
  if(text[i]!=="^"){protectedText+=text[i];continue}
  let j=i+1,exp="";
  if(text[j]==="("){
   let nesting=1,k=j+1;
   for(;k<text.length&&nesting;k++){if(text[k]==="(")nesting++;else if(text[k]===")")nesting--}
   if(!nesting){exp=text.slice(j+1,k-1);j=k}
  }else{
   let m=text.slice(j).match(/^(?:[-−]?\d+(?:\.\d+)?|[a-zA-Z])/);
   if(m){exp=m[0];j+=m[0].length}
  }
  if(!exp){protectedText+="^";continue}
  let token="\uE000"+exponents.length+"\uE001";
  exponents.push("<sup>"+formatMathText(exp,depth+1)+"</sup>");
  protectedText+=token;i=j-1;
 }
 text=protectedText;
 const paren=String.raw`\((?:[^()\n]|\([^()\n]*\))*\)`;
 const bracket=String.raw`\[(?:[^\[\]\n]|\[[^\[\]\n]*\])*\]`;
 const atom=String.raw`(?:[a-zA-Z√π]*[′″]?${paren}|${bracket}|[a-zA-Z0-9π∞√]+)(?:[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+|\uE000\d+\uE001)*`;
 const fraction=new RegExp("("+atom+")\\s*/\\s*("+atom+")","g");
 function powers(s){
  let out=escapeMath(s);
  return out.replace(/\uE000(\d+)\uE001/g,(_,i)=>exponents[+i]??"");
 }
 let out="",last=0,m;
 while((m=fraction.exec(text))){
  if(/^[a-zA-Z]{2,}$/.test(m[1])||/^[a-zA-Z]{2,}$/.test(m[2]))continue;
  out+=powers(text.slice(last,m.index));
  out+='<span class="math-frac" role="math"><span class="math-num">'+powers(m[1])+'</span><span class="math-den">'+powers(m[2])+'</span></span>';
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
