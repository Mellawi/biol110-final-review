// Related topics use the lecture guide's numbering.
const sourceTopics={"1":[0,0,0,0,0,2,2,2,2,2,2,2,4,2,3,2,2,2,5,2,11,11,11,5,12,12,12,18,18,18,18,6,6,6,7],"2":[10,31,35,7,7,0,8,7,16,31,35,35],"3":[2,33,33,7,4,31,2,35,2,7,7,2],"4":[4,14,31,8,14,8,14,7,9,4,7,35],"5":[12,11,2,11,14,2,2,35,13,7,5,12],"6":[22,19,31,8,18,22,33,19,18,33,19,19],"7":[22,21,19,19,20,20,20,15,20,20,19,19],"8":[23,25,26,21,22,14,24,21,24,20,25,27],"9":[8,25,26,19,2,7,7,17,19,27,26,27],"10":[31,29,32,35,19,25,21,20,32,31,29,30]};
const sourceTopic=q=>sourceTopics[q.quiz]?.[q.number-1];
let sourceScope="all",sourceIndex=0,sourceRevealed=false,sourceComplete=false;
const sourceKey=q=>q.quiz+"-"+q.number;
const sourceAllowed=q=>!(q.quiz===1&&q.number<=5)&&!(q.quiz===2&&q.number===6);
const sourceList=()=>sourceQuizzes.filter(sourceAllowed).filter(q=>sourceScope==="all"||sourceScope==="missed"&&saved.sourceGrades?.[sourceKey(q)]===false||sourceScope==="q"+q.quiz||sourceScope==="l"+sourceTopic(q));
function sourcePracticeView(isQuiz=false){
 const list=sourceList();sourceIndex=Math.min(sourceIndex,Math.max(0,list.length-1));
 const q=list[sourceIndex],grades=saved.sourceGrades||{},marked=list.filter(x=>grades[sourceKey(x)]!==undefined).length;
 const lectureOptions=guides.filter(([n])=>sourceQuizzes.some(x=>sourceAllowed(x)&&sourceTopic(x)===n));
 const selectedTopic=q?guides.find(([n])=>n===sourceTopic(q)):null;
 const options=`<option value="all" ${sourceScope==="all"?"selected":""}>All questions</option>
 <optgroup label="By quiz">${Array.from({length:10},(_,i)=>`<option value="q${i+1}" ${sourceScope==="q"+(i+1)?"selected":""}>Quiz ${i+1}</option>`).join("")}</optgroup>
 <optgroup label="By lecture topic">${lectureOptions.map(([n,t])=>`<option value="l${n}" ${sourceScope==="l"+n?"selected":""}>Lecture ${n} · ${esc(t)}</option>`).join("")}</optgroup>
 <option value="missed" ${sourceScope==="missed"?"selected":""}>Questions to revisit</option>`;
 return intro("MATH 127 · Original quiz questions",isQuiz?"Quiz practice":"Practice","Choose a quiz or lecture topic, solve one question at a time, and check your work.")+
 `<div class="source-controls card">
 <div><label for="sourceScope">Choose a quiz or topic</label><select id="sourceScope">${options}</select></div>
 <div><label for="sourceJump">Jump to a question</label><select id="sourceJump" ${list.length?"":"disabled"}>${list.map((x,i)=>`<option value="${i}" ${i===sourceIndex?"selected":""}>Quiz ${x.quiz} · Question ${x.number}</option>`).join("")}</select></div>
 </div>
 ${sourceComplete?`<div class="card source-card"><h3>Practice round finished</h3>
 <p>You reached the end of this selection. Choose a question above to review it or start again.</p>
 <div class="row"><button class="primary" data-source-restart>Start again</button><button data-source-missed>Review questions to revisit</button></div></div>`:
 q?`<article class="card source-card">
 <div class="row between"><span class="tag">Quiz ${q.quiz} · Question ${q.number}</span><span class="muted">${sourceIndex+1} of ${list.length}</span></div>
 <div class="source-progress"><div class="bar"><i style="width:${100*marked/list.length}%"></i></div><span class="hint">${marked} of ${list.length} marked</span></div>
 ${selectedTopic?`<p class="hint">Related topic · Lecture ${selectedTopic[0]} · ${esc(selectedTopic[1])}</p>`:""}
 <h3>1. Solve the question</h3>
 <p class="muted">Write your answer below or work on paper. Enlarge the question if the math or graph is small.</p>
 ${sourceImage(q.question,"Original quiz question")}
 <button class="source-zoom-button" data-source-zoom="${q.question}">Enlarge question</button>
 ${practiceAlternatives[sourceKey(q)]?sourceAlternativeView(q):`<label for="sourceWork">Your answer or working <span class="muted">(optional)</span></label>
 <textarea id="sourceWork" data-question-key="${sourceKey(q)}" placeholder="Write your answer or notes here, or work on paper.">${esc(saved.sourceWork?.[sourceKey(q)]||"")}</textarea>`}
 ${sourceRevealed?`<div class="source-answer"><h3>Worked solution</h3>
 ${sourceImage(q.solution,"Supplied quiz solution")}
 <button class="source-zoom-button" data-source-zoom="${q.solution}">Enlarge solution</button>
 ${practiceAlternatives[sourceKey(q)]?"":`<h3>3. Mark your answer</h3><p class="muted">Compare your work with the solution. Your choice saves automatically.</p>
 <div class="row"><button data-source-grade="yes" class="primary">Got it right</button><button data-source-grade="no">Revisit this question</button></div>`}</div>`:
 practiceAlternatives[sourceKey(q)]?"":`<div class="source-check"><button class="primary" data-source-reveal>Show solution</button><p class="hint">Try the question before opening the solution.</p></div>`}
 <div class="row between source-nav"><button data-source-step="-1" ${sourceIndex===0?"disabled":""}>Previous question</button><button data-source-step="1" ${sourceIndex===list.length-1?"disabled":""}>Next question</button></div>
 </article>`:`<div class="card"><h3>No questions to revisit yet</h3><p>Mark a question for review and it will appear here.</p><button data-source-quiz="1">Open Quiz 1</button></div>`}
 <p class="hint source-note">Questions and solutions come from the uploaded quiz solutions. Practice choices are added where the original distractors are missing. Original choices are available in the separate practice PDF view.</p>
 <dialog id="sourceZoom" class="source-dialog"><div class="row between"><strong>Enlarged view</strong><div class="row"><button data-source-zoom-toggle>Zoom in</button><button data-source-close>Close</button></div></div><div class="source-zoom-scroll"><img id="sourceZoomImage" alt="Enlarged quiz page"></div></dialog>`;
}
function sourceImage(path,alt){return `<img class="source-page" src="${path}" alt="${alt}" loading="eager">`}
function sourceOpen(key){
 sourceScope="all";sourceIndex=sourceList().findIndex(q=>sourceKey(q)===key);
 if(sourceIndex<0)sourceIndex=0;sourceRevealed=false;sourceComplete=false;view="practice";render();window.scrollTo(0,0);
}
function sourceGrade(correct){
 const list=sourceList(),q=list[sourceIndex];if(!q)return;
 const last=sourceIndex===list.length-1;
 (saved.sourceGrades??={})[sourceKey(q)]=correct;
 (saved.sourceHistory??=[]).push({key:sourceKey(q),correct,date:Date.now()});save();
 if(last)sourceComplete=true;
 else if(sourceScope==="missed"&&correct)sourceIndex=Math.min(sourceIndex,Math.max(0,sourceList().length-1));
 else sourceIndex++;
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
