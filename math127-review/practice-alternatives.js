/* Practice alternatives written for the questions in the solution PDFs.
   These are not the original multiple-choice distractors. */
const practiceAlternatives={};
function alternative(key,correct,...options){practiceAlternatives[key]={correct,options}}
const S=(k,c,...o)=>alternative(k,[c],...o);
const M=(k,c,...o)=>alternative(k,c,...o);
for(const [n,c] of [[6,1],[7,0],[8,1],[9,1],[10,1]])S("1-"+n,c,"True","False");
S("2-1",1,"xeˣ⁻¹","eˣ","0","xeˣ");
S("2-2",2,"3/2","1/20","3/20","0.015");
M("2-3",[0,2],"F(b) − F(a), where F′ = f","F(b) + F(a)","The signed area under f from a to b","f(b) − f(a)");
S("2-4",2,"First order","Third order","Second order","Fourth order");
M("2-5",[0,2],"y = −x²","y = x²","y = 2x³ − x²","y = 0");
S("2-7",2,"Line (1)","Line (2)","Line (3)","Line (4)");
S("2-8",0,"Line (1)","Line (2)","Line (3)","All lines are correct");
S("3-1",1,"True","False");
S("3-2",2,"−sin(x) + C","cos(x) + C","sin(x) + C","−cos(x) + C");
S("3-3",1,"5x − 4x + C","5x − 4/x + C","5x + 4/x + C","5x² + 4/x + C");
S("3-4",0,"y = f(a) + f′(a)(x − a)","y = f′(a) + f(a)(x − a)","y = f(x) + f′(x)","y = f(a) − f′(a)(x − a)");
S("3-5",1,"The exact antiderivative","The differential approximation","The trapezoidal rule","Implicit differentiation");
M("3-6",[0,2],"11.2 km/s","10.5 km/s","10.7 km/s","12.0 km/s");
S("3-7",2,"Answer #1","Answer #2","Answer #3");
S("3-8",2,"The solution is fully correct","The calculation gives the wrong result","The solution has a mathematical notation error","The original problem has no solution");
M("4-1",[0,2],"f(1) ≠ 3/4","f(1) = 3/4","g(3/4) = 5","g(5) = 3/4");
S("4-2",2,"Domain [0, π], range [−1, 1]","Domain [−π/2, π/2], range [−1, 1]","Domain [−1, 1], range [−π/2, π/2]","Domain ℝ, range [0, π]");
S("4-3",1,"0.9","39/40","41/40","3/4");
S("4-4",2,"4/3","8/3","7/3","1");
M("4-5",[0,2],"f⁻¹(f(3π/4)) = 3π/4","f⁻¹(f(3π/4)) = −3π/4","f(f⁻¹(1)) = 1","f⁻¹(−1) = 0");
S("4-6",1,"g(x) = x","g(x) = x²","g(x) = 2x","g(x) = x⁴");
S("4-7",2,"Line (1)","Line (2)","Line (3)","Line (4)");
S("4-8",0,"No, the solution is not correct","Yes, the solution is correct");
S("5-1",1,"√3/2","−√3/2","−1/2","1/2");
S("5-2",2,"About 3 times","About 30 times","About 300 times","About 3,000 times");
S("5-3",1,"√5 − √7","√7 − √5","√12","2");
S("5-4",2,"6","3","9","e⁶");
S("5-5",0,"−π/4","π/4","−3π/4","3π/4");
S("5-6",2,"−3 < x < 7","x < −5 or x > 5","x < −3 or x > 7","x > 7 only");
S("5-7",0,"Line (1)","Line (2)","Line (3)","Line (4)");
S("5-8",1,"Line (1)","Line (2)","Line (3)","Line (4)");
M("6-1",[0,2],"0/∞","∞ − ∞","2^(−∞)","0 · ∞","1^∞");
S("6-2",0,"f(5) = 3","f(5) = 0","f(5) = 5","f(5) is undefined");
S("6-3",1,"du = f(x) dx","du = f′(x) dx","du = f′(x)","du = dx/f′(x)");
S("6-4",2,"0","1","1/2","2");
S("6-5",0,"0","1","∞","The limit does not exist");
S("6-6",2,"Must be close to zero","Must be close to one","Could be any number","Must be infinite");
S("6-7",2,"Line (1)","Line (2)","Line (3)");
S("6-8",0,"No, the solution is not correct","Yes, the solution is correct");
M("7-1",[0,2],"0/0","0/∞","0 · ∞","2/∞","2⁰");
S("7-2",2,"0","−∞","+∞","1");
S("7-3",1,"Continuous at x = 1","Jump discontinuity at x = 1","Removable discontinuity at x = 1","Infinite discontinuity at x = 1");
S("7-4",1,"True","False");
M("7-5",[0,2],"g(x) = 0 has a solution in (2, 5)","g(x) = −3 has a solution in (2, 5)","g(x) = 3 has a solution in (2, 5)","g(x) = 5 has a solution in (2, 5)");
M("7-6",[1,2],"k = 0","k = 2","k = 3","k = −1");
S("7-7",1,"Line (1)","Line (2)","Line (3)","Line (4)");
S("7-8",1,"The solution earns full marks","The chain rule was applied incorrectly","The derivative is correct but the domain is missing","The problem cannot be differentiated");
M("8-1",[0,2,3,4],"x = 1","x = 2","x = 3","x = 4","x = 5");
S("8-2",0,"x = 1","x = 2","x = 3","x = 5");
M("8-3",[1,3],"x = 1","x = 3","x = 4","x = 5");
S("8-4",1,"0","1","∞","−∞");
M("8-5",[0,2],"0⁰","2⁰","1^∞","0/∞","1⁰");
S("8-6",1,"π/4","3π/4","−3π/4","π/2");
S("8-7",0,"Line (1)","Line (2)","Line (3)","Line (4)");
S("8-8",0,"No, the solution is not correct","Yes, the solution is correct");
S("9-1",1,"−2","2","0","4");
M("9-2",[0,1,3],"(0, 1)","(1, 3)","(3, 5)","(6, 7)","(4, 6)");
M("9-3",[0,2,3],"(0, 1)","(1, 3)","(5, 6)","(6, 7)","(3, 4)");
S("9-4",0,"True","False");
S("9-5",2,"All real numbers","x > 0","x ≠ 0","x ≥ 0");
S("9-6",1,"y = e^(−x²/2)","y = 1 + e^(−x²/2)","y = 2e^(x²/2)","y = 1 − e^(−x²/2)");
S("9-7",1,"Line (1)","Line (2)","Line (3)","Line (4)");
S("9-8",1,"No, the solution is not correct","Yes, the solution is correct");
S("10-1",0,"Lₐ(x) = f(a) + f′(a)(x − a)","Lₐ(x) = f′(a) + f(a)(x − a)","Lₐ(x) = f(a)(x − a)","Lₐ(x) = f′(x)");
S("10-2",1,"The interval is open and f is continuous","The interval is closed and f is continuous","f is differentiable on an open interval","f has a critical number");
S("10-3",1,"1 + x","1 + 7x","7 + x","1 + 7x²");
S("10-4",2,"Q(a) − Q(b)","Q(a) + Q(b)","Q(b) − Q(a)","Q′(b) − Q′(a)");
S("10-5",1,"True","False");
S("10-6",2,"The maximum occurs at x = 0","The maximum must occur at x = 2","The maximum occurs at x = 4","There is no absolute maximum");
S("10-7",0,"No, the solution is not correct","Yes, the solution is correct");
S("10-8",1,"No, the solution is not correct","Yes, the solution is correct");

function sourceAlternativeOrder(key){
 const item=practiceAlternatives[key];if(!item)return [];
 let seed=Array.from(key).reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,17);
 const ids=item.options.map((_,i)=>i);
 for(let i=ids.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[ids[i],ids[j]]=[ids[j],ids[i]]}
 return ids;
}
function sourceAlternativeView(q){
 const key=sourceKey(q),item=practiceAlternatives[key];if(!item)return "";
 const selected=saved.alternativeChoices?.[key]||[],multiple=item.correct.length>1;
 return `<div class="topic source-alternatives"><h3>Practice answer choices</h3>
 <p class="hint">These choices were written for practice. The question and worked solution come from the quiz PDF. ${multiple?"Select all that apply.":"Select one answer."}</p>
 <div class="options">${sourceAlternativeOrder(key).map((id,i)=>{
  const chosen=selected.includes(id),correct=item.correct.includes(id);
  const state=sourceRevealed?(correct?"right":chosen?"wrong":""):"";
  return `<button class="option ${chosen?"selected":""} ${state}" data-source-alternative="${id}" aria-pressed="${chosen}" ${sourceRevealed?"disabled":""}><span class="letter">${String.fromCharCode(65+i)}</span>${esc(item.options[id])}</button>`;
 }).join("")}</div>
 ${sourceRevealed?`<p class="feedback">${sourceAlternativeCorrect(key,selected)?"Correct.":"Review the highlighted choices and the solution below."}</p>`:
 `<button class="primary" data-source-check ${selected.length?"":"disabled"}>Check answer</button>`}
 </div>`;
}
function sourceAlternativeCorrect(key,selected){
 const expected=practiceAlternatives[key]?.correct||[];
 return selected.length===expected.length&&expected.every(i=>selected.includes(i));
}
function selectSourceAlternative(id){
 const q=sourceList()[sourceIndex];if(!q||sourceRevealed)return;
 const key=sourceKey(q),item=practiceAlternatives[key];id=+id;if(!item||!item.options[id])return;
 const store=saved.alternativeChoices??={},old=store[key]||[];
 store[key]=item.correct.length>1?(old.includes(id)?old.filter(x=>x!==id):[...old,id]):[id];save();render();
}
function checkSourceAlternative(){
 const q=sourceList()[sourceIndex];if(!q)return;
 const key=sourceKey(q),selected=saved.alternativeChoices?.[key]||[];
 if(!practiceAlternatives[key]||!selected.length||sourceRevealed)return;
 const correct=sourceAlternativeCorrect(key,selected);
 (saved.sourceGrades??={})[key]=correct;
 (saved.sourceHistory??=[]).push({key,correct,date:Date.now()});save();
 sourceRevealed=true;render();document.querySelector(".source-answer")?.scrollIntoView({behavior:"smooth",block:"start"});
}
