// Related topics use the lecture guide's numbering.
const sourceTopics={"1":[0,0,0,0,0,2,2,2,2,2,2,2,4,2,3,2,2,2,5,2,11,11,11,5,12,12,12,18,18,18,18,6,6,6,7],"2":[10,31,35,7,7,0,8,7,16,31,35,35],"3":[2,33,33,7,4,31,2,35,2,7,7,2],"4":[4,14,31,8,14,8,14,7,9,4,7,35],"5":[12,11,2,11,14,2,2,35,13,7,5,12],"6":[22,19,31,8,18,22,33,19,18,33,19,19],"7":[22,21,19,19,20,20,20,15,20,20,19,19],"8":[23,25,26,21,22,14,24,21,24,20,25,27],"9":[8,25,26,19,2,7,7,17,19,27,26,27],"10":[31,29,32,35,19,25,21,20,32,31,29,30]};
const sourceTopic=q=>sourceTopics[q.quiz]?.[q.number-1];
let sourceScope="all",sourceIndex=0,sourceRevealed=false;
const sourceKey=q=>q.quiz+"-"+q.number;
const sourceAllowed=q=>!(q.quiz===1&&q.number<=5)&&!(q.quiz===2&&q.number===6);
const sourceList=()=>sourceQuizzes.filter(sourceAllowed).filter(q=>sourceScope==="all"||sourceScope==="missed"&&saved.sourceGrades?.[sourceKey(q)]===false||sourceScope==="q"+q.quiz||sourceScope==="l"+sourceTopic(q));
function sourcePracticeView(isQuiz=false){
 const list=sourceList();sourceIndex=Math.min(sourceIndex,Math.max(0,list.length-1));
 const q=list[sourceIndex],grades=saved.sourceGrades||{};
 const options=[["all","All quizzes in order"],...Array.from({length:10},(_,i)=>["q"+(i+1),"Quiz "+(i+1)]),...guides.filter(([n])=>sourceQuizzes.some(q=>sourceAllowed(q)&&sourceTopic(q)===n)).map(([n,t])=>["l"+n,"Lec "+n+" · "+t]),["missed","Needs practice"]];
 return intro(isQuiz?"Original quiz practice":"Original questions",isQuiz?"Quiz":"Practice","Questions and worked solutions come from the uploaded quiz solution PDFs. Work on paper, then compare and mark your answer.")+
 `<div class="layout"><aside><div class="card"><label>Quiz or lecture topic</label><select id="sourceScope">${options.map(([v,l])=>`<option value="${v}" ${sourceScope===v?"selected":""}>${l}</option>`).join("")}</select>
 <p class="hint">Original numbering is preserved. Administrative questions and the exponential population model are excluded.</p>
 <div class="topic"><strong>Question list</strong><div class="numbergrid">${list.map((x,i)=>`<button data-source-index="${i}" class="${i===sourceIndex?"selected":""} ${grades[sourceKey(x)]===true?"done":""}" title="Quiz ${x.quiz}, question ${x.number}">${sourceKey(x)}</button>`).join("")}</div></div></div></aside>
 <section>${q?`<div class="card"><div class="row between"><span class="tag">Quiz ${q.quiz} · Question ${q.number}</span><span class="muted">${sourceIndex+1} / ${list.length}</span></div>
 ${sourceImage(q.question,"Original quiz question")}
 ${sourceRevealed?`<div class="topic"><h3>Official solution</h3>${sourceImage(q.solution,"Official quiz solution")}<p class="hint">Compare your work with the solution.</p><div class="row"><button data-source-grade="yes" class="primary">I got it right</button><button data-source-grade="no">Needs practice</button></div></div>`:`<button class="primary" data-source-reveal>Reveal official solution</button>`}
 <div class="row between topic"><button data-source-step="-1" ${sourceIndex===0?"disabled":""}>Previous</button><button data-source-step="1" ${sourceIndex===list.length-1?"disabled":""}>Next</button></div></div>`:'<div class="card">No questions in this selection yet.</div>'}
 <p class="hint">The solution PDFs do not contain every multiple-choice option. Answers are self-marked against the supplied solutions.</p></section></div>`;
}
function sourceImage(path,alt){return `<img class="source-page" src="${path}" alt="${alt}" loading="eager">`}
function sourceOpen(key){
 sourceScope="all";sourceIndex=sourceList().findIndex(q=>sourceKey(q)===key);
 if(sourceIndex<0)sourceIndex=0;sourceRevealed=false;view="practice";render();window.scrollTo(0,0);
}
function sourceGrade(correct){
 const q=sourceList()[sourceIndex];if(!q)return;
 (saved.sourceGrades??={})[sourceKey(q)]=correct;
 (saved.sourceHistory??=[]).push({key:sourceKey(q),correct,date:Date.now()});save();
 if(sourceScope!=="missed")sourceIndex=Math.min(sourceIndex+1,sourceList().length-1);
 sourceRevealed=false;render();
}
function sourceProgressView(){
 const grades=saved.sourceGrades||{},count=Object.keys(grades).length,correct=Object.values(grades).filter(Boolean).length;
 return intro("Your results","Quiz progress","Self-assessments are saved in this browser.")+
 `<div class="grid"><div class="card"><div class="eyebrow">Questions marked</div><div class="stat">${count}</div></div><div class="card"><div class="eyebrow">Marked correct</div><div class="stat">${correct}</div></div></div>
 <div class="card">${Array.from({length:10},(_,i)=>{let qs=sourceQuizzes.filter(q=>sourceAllowed(q)&&q.quiz===i+1),done=qs.filter(q=>grades[sourceKey(q)]!==undefined).length;return `<div class="topic"><div class="row between"><strong>Quiz ${i+1}</strong><button data-source-quiz="${i+1}">Practice</button></div><div class="bar"><i style="width:${100*done/qs.length}%"></i></div><span class="hint">${done} / ${qs.length} marked</span></div>`}).join("")}</div>`;
}
function sourceHistoryView(){
 return intro("Your results","Attempt history","Your original quiz self-assessments are saved in this browser.")+
 `<div class="card">${(saved.sourceHistory||[]).slice().reverse().map(h=>`<div class="topic row between"><button data-source-open="${h.key}">Quiz ${h.key.split("-")[0]} · Question ${h.key.split("-")[1]}</button><span>${h.correct?"Correct":"Needs practice"} · ${new Date(h.date).toLocaleDateString()}</span></div>`).join("")||"<p>No questions marked yet.</p>"}</div>`;
}
let sourceMockIndex=0;
function sourceMockView(){
 const m=saved.sourceMock;
 if(!m)return intro("Timed practice","Quiz question simulation","Work through 34 original quiz questions. Solutions appear after you finish.")+'<div class="card"><button class="primary" data-source-mock-start>Start timed practice</button></div>';
 const q=sourceQuizzes.find(x=>sourceKey(x)===m.keys[sourceMockIndex]),remaining=Math.max(0,9000-Math.floor((Date.now()-m.start)/1000));
 if(!m.finished&&remaining===0){m.finished=true;save()}
 return intro("Timed practice","Quiz question simulation","This simulation uses original quiz questions and a 150-minute timer.")+
 `<div class="card"><div class="row between"><strong>${m.finished?"Review":"Time remaining"}</strong><span id="source-timer" class="tag">${m.finished?"Finished":clock(remaining)}</span></div>
 <div class="numbergrid">${m.keys.map((_,i)=>`<button data-source-mock-index="${i}" class="${i===sourceMockIndex?"selected":""}">${i+1}</button>`).join("")}</div></div>
 <div class="card"><span class="tag">Quiz ${q.quiz} · Question ${q.number}</span>${sourceImage(q.question,"Original quiz question")}
 ${m.finished?`<div class="topic"><h3>Official solution</h3>${sourceImage(q.solution,"Official quiz solution")}<div class="row"><button data-source-mock-grade="yes">Correct</button><button data-source-mock-grade="no">Needs practice</button><span>${m.grades[sourceMockIndex]===undefined?"":m.grades[sourceMockIndex]?"Marked correct":"Marked for practice"}</span></div></div>`:""}
 <div class="row between"><button data-source-mock-step="-1" ${sourceMockIndex===0?"disabled":""}>Previous</button><button data-source-mock-step="1" ${sourceMockIndex===m.keys.length-1?"disabled":""}>Next</button></div></div>
 <button class="primary" ${m.finished?"data-source-mock-start":"data-source-mock-finish"}>${m.finished?"Start again":"Finish and review"}</button>`;
}
function sourceMockStart(){
 const keys=[];
 for(let n=9;n<=12;n++)for(let quiz=2;quiz<=10;quiz++){
  const q=sourceQuizzes.find(x=>x.quiz===quiz&&x.number===n&&sourceAllowed(x));
  if(q)keys.push(sourceKey(q));
 }
 saved.sourceMock={keys:keys.slice(0,34),start:Date.now(),finished:false,grades:{}};
 sourceMockIndex=0;save();render();
}
setInterval(()=>{
 if(view!=="exam"||!saved.sourceMock||saved.sourceMock.finished)return;
 const m=saved.sourceMock,s=Math.max(0,9000-Math.floor((Date.now()-m.start)/1000));
 const el=document.querySelector("#source-timer");if(el)el.textContent=clock(s);
 if(!s){m.finished=true;save();render()}
},1000);
