const root=document.querySelector("#app"), key="math127-review-v1";
let saved={stats:{},seen:{},exam:null,history:[],exams:[]};
try{saved={...saved,...JSON.parse(localStorage.getItem(key)||"{}")}}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(saved))}catch{}};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const stat=i=>saved.stats[i]??(saved.stats[i]={correct:0,attempts:0,streak:0});
const mastered=i=>stat(i).streak>=4;
let view="study",filter="all",level="standard",mode="choice",current=null,feedback=null,examIndex=0;
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=pick(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
function make(i,challenge=false){let q;for(let k=0;k<60;k++){q=(challenge&&topics[i].hard?topics[i].hard:topics[i].make)();if(!(saved.seen[i]||[]).includes(q.q))break}return {...q,i,choices:shuffle([...new Set(q.choices)])}}
function intro(k,h,p){return `<div class="intro"><div class="eyebrow">${k}</div><h2>${h}</h2><p class="muted">${p}</p></div>`}
function next(){
 let ids=topics.map((_,i)=>i).filter(i=>!mastered(i)&&(filter==="all"||String(i)===filter));
 if(!ids.length){current=null;feedback=null;render();return}
 let retry=feedback&&!feedback.correct&&ids.includes(current?.i)?current.i:null;
 let weighted=ids.flatMap(i=>Array(stat(i).attempts>0&&stat(i).streak===0?3:1).fill(i));
 let i=retry??weighted[pick(0,weighted.length-1)];current=make(i,level==="hard"||stat(i).streak>=2);feedback=null;render();
}
function answer(value){
 if(feedback||!current)return;
 let correct=value===current.answer,s=stat(current.i);s.attempts++;if(correct){s.correct++;s.streak++}else s.streak=0;
 let seen=saved.seen[current.i]??(saved.seen[current.i]=[]);seen.push(current.q);if(seen.length>100)seen.shift();
 saved.history.push({date:Date.now(),q:current.q,answer:current.answer,work:current.work,i:current.i,value,correct});
 feedback={value,correct};save();render();
}
function practice(){
 let count=topics.filter((_,i)=>mastered(i)).length;
 let side=`<aside><div class="card"><div class="eyebrow">Session settings</div>
 <label>Topic</label><select id="filter"><option value="all">All topics</option>${topics.map((t,i)=>({t,i,first:Math.min(...(t.lectures.match(/\d+/g)||["999"]).map(Number))})).sort((a,b)=>a.first-b.first||a.i-b.i).map(({t,i})=>`<option value="${i}" ${filter===String(i)?"selected":""}>Lec ${esc(t.lectures)} · ${esc(t.name)}</option>`).join("")}</select>
 <label>Difficulty</label><select id="level"><option value="standard" ${level==="standard"?"selected":""}>Standard</option><option value="hard" ${level==="hard"?"selected":""}>Hard</option></select>
 <label>Question format</label><select id="mode"><option value="choice" ${mode==="choice"?"selected":""}>Multiple choice</option><option value="written" ${mode==="written"?"selected":""}>Written solution</option></select>
 <div class="topic"><div class="eyebrow">Mastery</div><strong>${count} / ${topics.length} concepts</strong><div class="bar"><i style="width:${100*count/topics.length}%"></i></div><p class="hint">Four correct answers in a row mark a concept mastered. A wrong answer resets the streak.</p></div></div></aside>`;
 let body;
 if(!current)body='<div class="card"><h3>Concepts mastered</h3><p>Choose another topic or reset progress on the Progress page.</p></div>';
 else{
 let t=topics[current.i],s=stat(current.i);
 body=`<section class="card"><div class="row between"><span class="tag">${esc(t.name)}</span><span class="muted">Lectures ${esc(t.lectures)}</span></div>
 <div class="question">${esc(current.q)}</div>`;
 if(mode==="choice")body+=`<div class="options">${current.choices.map((c,j)=>`<button class="option ${feedback?(c===current.answer?"right":c===feedback.value?"wrong":""):""}" data-choice="${j}" ${feedback?"disabled":""}><span class="letter">${String.fromCharCode(65+j)}</span>${esc(c)}</button>`).join("")}</div>`;
 else body+=`<label>Your solution</label><textarea id="written" placeholder="Work through the steps here" ${feedback?"disabled":""}></textarea>${feedback?"":'<button class="primary" id="reveal">Reveal solution</button>'}`;
 if(feedback)body+=`<div class="feedback"><strong>${mode==="written"?"Compare your solution":feedback.correct?"Correct":"Review the solution"}</strong><p>${esc(current.work)}</p><p><strong>Answer</strong> ${esc(current.answer)}</p></div>
 ${mode==="written"?'<div class="row"><button id="selfyes">I got it right</button><button id="selfno">I need practice</button></div>':'<button class="primary" id="next">Next question</button>'}`;
 else if(level==="hard")body+='<p class="hint">Hard questions combine rules or require additional reasoning.</p>';
 body+=`</section><div class="card"><div class="eyebrow">Concept notes</div><p>${esc(t.rule)}</p><p class="hint">Current streak ${s.streak} / 4 · ${s.attempts} attempts</p></div>`;
 }
 return intro("Adaptive practice","Practice by concept","Work through fresh variations, review mistakes, and return to weaker concepts.")+`<div class="layout">${side}<div>${body}</div></div>`;
}
function startExam(){
 if(saved.exam?.finished&&!saved.exams.some(e=>e.start===saved.exam.start))saved.exams.push(saved.exam);
 let ids=shuffle(topics.map((_,i)=>i));
 let qs=Array.from({length:34},(_,j)=>make(ids[j%ids.length],j>=18));
 saved.exam={qs,answers:{},written:{},start:Date.now(),finished:false,grades:{}};examIndex=0;save();render();
}
function exam(){
 let e=saved.exam;
 let head=intro("Timed simulation","Mock final","18 multiple choice and 16 full answer problems. Allow 150 minutes. Show your steps for full answer problems.");
 if(!e)return head+'<div class="card"><button class="primary" id="start">Start mock final</button></div>';
 let q=e.qs[examIndex],mc=examIndex<18,remaining=Math.max(0,150*60-Math.floor((Date.now()-e.start)/1000));
 let score=e.qs.slice(0,18).filter((q,i)=>e.answers[i]===q.answer).length;
 let body=`<div class="card"><div class="row between"><strong>${e.finished?"Review results":"Time remaining"}</strong><span id="timer" class="tag">${e.finished?`${score}/18 multiple choice correct`:clock(remaining)}</span></div>
 <div class="numbergrid">${e.qs.map((_,i)=>`<button data-index="${i}" class="${i===examIndex?"selected":""} ${e.answers[i]!==undefined||e.written[i]?"done":""}">${i+1}</button>`).join("")}</div></div>
 <div class="card"><span class="tag">Problem ${examIndex+1} · ${mc?"Multiple choice":"Full answer"}</span><div class="question">${esc(q.q)}</div>`;
 if(mc)body+=`<div class="options">${q.choices.map((c,j)=>`<button data-exchoice="${j}" class="option ${e.answers[examIndex]===c?"selected":""} ${e.finished&&c===q.answer?"right":""}" ${e.finished?"disabled":""}>${String.fromCharCode(65+j)}. ${esc(c)}</button>`).join("")}</div>`;
 else body+=`<label>Your working</label><textarea id="exwritten" ${e.finished?"readonly":""}>${esc(e.written[examIndex]||"")}</textarea>`;
 if(e.finished)body+=`<div class="solution"><strong>Worked solution</strong><br>${esc(q.work)}<br>Answer: ${esc(q.answer)}</div>${mc?"":`<label>Self assessment</label><select id="grade"><option value="">Choose</option><option value="full" ${e.grades[examIndex]==="full"?"selected":""}>Full credit</option><option value="partial" ${e.grades[examIndex]==="partial"?"selected":""}>Partial credit</option><option value="zero" ${e.grades[examIndex]==="zero"?"selected":""}>No credit</option></select>`}`;
 body+=`<div class="row between"><button id="prev" ${examIndex===0?"disabled":""}>Previous</button><button id="nextEx" ${examIndex===33?"disabled":""}>Next</button></div></div>
 <button class="primary" id="${e.finished?"restart":"finish"}">${e.finished?"Start a new mock final":"Finish and review"}</button>`;
 return head+body;
}
function clock(s){return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}
let guideNumber=1;
// Explicit links keep the guide's examples and practice concepts aligned.
const guideLinks={
 1:[8,26],2:[3],3:[28,23],4:[20],5:[20,28],6:[28,29],7:[29,25],8:[25,20],
 9:[1],10:[4],11:[4],12:[27,6,24],13:[6],14:[7],15:[7,24],16:[24,8,9],
 17:[9,5,1],18:[10],19:[10],20:[11,10],21:[12],22:[13],23:[13],24:[12,15],
 25:[15],26:[16,15],27:[16,15],28:[16,15],29:[17],30:[18],31:[3],32:[30,3],
 33:[19],34:[19,20],35:[20,21],36:[21]
};
for(const [lecture,ids] of Object.entries(supplementLinks)){
 guideLinks[lecture]=[...new Set([...(guideLinks[lecture]||[]),...ids])];
}
function lectureTopics(n){return (guideLinks[n]||[]).map(i=>[topics[i],i]).filter(([t])=>t)}
function lectures(){
 let g=guides.find(g=>g[0]===guideNumber)||guides[0],linked=lectureTopics(g[0]);
 
 return intro("Course reference","Lecture guide","Choose a lecture to review its main ideas, worked example and common mistake.")+
 `<div class="layout"><aside class="card"><label>Lecture</label><select id="guideSelect">${guides.map(([n,title])=>`<option value="${n}" ${n===g[0]?"selected":""}>Lecture ${n} · ${esc(title)}</option>`).join("")}</select>
 <div class="topic"><p class="hint">Lectures are organized by course chapter.</p></div></aside>
 <section><div class="card"><div class="eyebrow">Lecture ${g[0]}</div><h2>${esc(g[1])}</h2>
 <div class="topic"><h3>Theory</h3>${(guideDetails[g[0]]?.[0]||[g[2]]).map(p=>`<p class="theory-line">${esc(p)}</p>`).join("")}</div>
 ${(courseNotes[g[0]]||[]).map(([title,theory,example])=>`<div class="topic"><h3>${esc(title)}</h3>
 <p class="theory-line">${esc(theory)}</p><div class="eyebrow">Worked example</div>
 <ol class="steps">${example.split(/(?<=\.)\s+(?=[A-Z])/).map(s=>`<li>${esc(s)}</li>`).join("")}</ol></div>`).join("")}
 <div class="topic"><h3>Worked example</h3><p class="muted">Follow the steps below to solve the example.</p>
 <ol class="steps">${(guideDetails[g[0]]?.[1]||[g[3]]).map(p=>`<li>${esc(p)}</li>`).join("")}</ol></div>
 <div class="topic"><div class="eyebrow">Common mistake</div><p>${esc(g[4])}</p></div></div>
 <div class="card"><h3>Original quiz questions</h3><p class="muted">Browse the supplied quizzes and their official solutions.</p><button data-source-lecture="${g[0]}">Practice this lecture topic</button> <button data-view="practice">Browse all quizzes</button></div>
 <div class="row between"><button data-guide="${g[0]-1}" ${g[0]===1?"disabled":""}>Previous lecture</button><button data-guide="${g[0]+1}" ${g[0]===36?"disabled":""}>Next lecture</button></div></section></div>`;
}
function progress(){return intro("Your results","Progress","Progress stays in this browser.")+`<div class="card">${topics.map((t,i)=>{let s=stat(i);return `<div class="topic"><div class="row between"><strong>${esc(t.name)}</strong><span>${mastered(i)?"Mastered":s.streak+"/4 streak"}</span></div><div class="bar"><i style="width:${Math.min(100,s.streak*25)}%"></i></div><span class="hint">${s.correct} correct / ${s.attempts} attempts</span></div>`}).join("")}<button id="reset" class="danger">Reset practice progress</button></div>`}
const baseProgress=progress;
progress=function(){
 let total=saved.history.length,correct=saved.history.filter(h=>h.correct).length,master=topics.filter((_,i)=>mastered(i)).length;
 let lectures=[...new Set(topics.flatMap(t=>t.lectures.split(",").flatMap(x=>{let m=x.trim().match(/^(\d+)(?:–(\d+))?$/);return m?Array.from({length:(+m[2]||+m[1])-(+m[1])+1},(_,j)=>+m[1]+j):[]})))].sort((a,b)=>a-b);
 return `<div class="grid"><div class="card"><div class="eyebrow">Attempts including repeats</div><div class="stat">${total}</div></div><div class="card"><div class="eyebrow">Correct</div><div class="stat">${correct}</div></div><div class="card"><div class="eyebrow">Concepts mastered</div><div class="stat">${master}/${topics.length}</div></div></div>`+baseProgress()+`<div class="card"><h3>Mastery by lecture</h3>${lectures.map(l=>{let ids=topics.map((t,i)=>[t,i]).filter(([t])=>t.lectures.split(",").some(x=>{let m=x.trim().match(/^(\d+)(?:–(\d+))?$/);return m&&l>=+m[1]&&l<=(+m[2]||+m[1])}));return `<div class="topic">Lecture ${l} · ${ids.filter(([,i])=>mastered(i)).length}/${ids.length} linked concepts mastered</div>`}).join("")}</div>`;
};
function history(){return intro("Saved attempts","Attempt history","Review previous answers and explanations, including repeated questions.")+
 (saved.history.length?[...saved.history].reverse().map(h=>`<div class="card"><div class="row between"><span class="tag">${esc(topics[h.i].name)}</span><span>${h.correct?"Correct":"Incorrect"}</span></div><p class="question">${esc(h.q)}</p><p>Your answer · ${esc(h.value||"Needs practice")}</p><details><summary>Show solution</summary><div class="solution">${esc(h.work)}\nAnswer: ${esc(h.answer)}</div></details></div>`).join(""):'<div class="card">No attempts yet.</div>')+
 (saved.exams.length?`<div class="card"><h3>Past mock finals</h3>${saved.exams.map((e,i)=>`<div class="topic">${new Date(e.start).toLocaleString()} · ${e.qs.slice(0,18).filter((q,j)=>e.answers[j]===q.answer).length}/18 MC correct <button data-restore="${i}">Review</button></div>`).join("")}</div>`:"");
}
function render(){
 document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 root.innerHTML=({study:studyView,quiz:()=>completeQuizView(),walkthrough:walkthroughView,practice:()=>sourcePracticeView(false),exam:sourceMockView,lectures,progress:sourceProgressView,history:sourceHistoryView}[view])();
 formatMath(root);
}
document.addEventListener("click",ev=>{
 let b=ev.target.closest("button");if(!b)return;
 let d=b.dataset,id=b.id;
 if(d.quizVersion!==undefined){quizVersion=d.quizVersion;render()}
 else if(d.fullQuizStep!==undefined){fullQuizIndex+=+d.fullQuizStep;render();window.scrollTo(0,0)}
 else if(d.fullQuizChoice!==undefined){selectFullQuizChoice(d.fullQuizChoice);render()}
 else if(d.sourceZoom!==undefined){const dialog=document.querySelector("#sourceZoom");document.querySelector("#sourceZoomImage").src=d.sourceZoom;dialog.classList.remove("zoomed");dialog.querySelector("[data-source-zoom-toggle]").textContent="Zoom in";dialog.showModal()}
 else if(d.sourceAlternative!==undefined)selectSourceAlternative(d.sourceAlternative);
 else if(d.sourceCheck!==undefined)checkSourceAlternative();
 else if(d.sourceZoomToggle!==undefined){const dialog=document.querySelector("#sourceZoom"),zoomed=dialog.classList.toggle("zoomed");b.textContent=zoomed?"Fit to screen":"Zoom in"}
 else if(d.sourceRestart!==undefined){sourceIndex=0;sourceComplete=false;sourceRevealed=false;render();window.scrollTo(0,0)}
 else if(d.sourceMissed!==undefined){sourceScope="missed";sourceIndex=0;sourceComplete=false;sourceRevealed=false;render();window.scrollTo(0,0)}
 else if(d.sourceClose!==undefined)document.querySelector("#sourceZoom").close();
 else if(d.sourceOpen!==undefined)sourceOpen(d.sourceOpen);
 else if(d.sourceLecture!==undefined){sourceScope="l"+d.sourceLecture;sourceIndex=0;sourceRevealed=false;sourceComplete=false;view="practice";render()}
 else if(d.sourceQuiz!==undefined){sourceScope="q"+d.sourceQuiz;sourceIndex=0;sourceRevealed=false;sourceComplete=false;view="practice";render()}
 else if(d.sourceIndex!==undefined){sourceIndex=+d.sourceIndex;sourceRevealed=false;render()}
 else if(d.sourceStep!==undefined){sourceIndex+=+d.sourceStep;sourceRevealed=false;render();window.scrollTo(0,0)}
 else if(d.sourceReveal!==undefined){sourceRevealed=true;render();document.querySelector(".source-answer")?.scrollIntoView({behavior:"smooth",block:"start"})}
 else if(d.sourceGrade!==undefined){sourceGrade(d.sourceGrade==="yes");window.scrollTo(0,0)}
 else if(d.sourceMockStart!==undefined){if(!saved.sourceMock||saved.sourceMock.finished||confirm("Replace the unfinished timed practice?"))sourceMockStart()}
 else if(d.sourceMockIndex!==undefined){sourceMockIndex=+d.sourceMockIndex;render()}
 else if(d.sourceMockStep!==undefined){sourceMockIndex+=+d.sourceMockStep;render()}
 else if(d.sourceMockFinish!==undefined){if(confirm("Finish and show solutions?")){saved.sourceMock.finished=true;save();render()}}
 else if(d.sourceMockGrade!==undefined){saved.sourceMock.grades[sourceMockIndex]=d.sourceMockGrade==="yes";save();render()}
 else if(d.view){view=d.view;render()}
 else if(d.choice!==undefined)answer(current.choices[+d.choice]);
 else if(id==="next")next();
 else if(id==="reveal"){feedback={written:true};let draft=document.querySelector("#written").value;render();document.querySelector("#written").value=draft}
 else if(id==="selfyes"||id==="selfno"){feedback=null;answer(id==="selfyes"?current.answer:"");next()}
 else if(d.practice!==undefined){view="practice";filter=d.practice;current=make(+filter);feedback=null;render()}
 else if(d.guide!==undefined){guideNumber=+d.guide;render()}
 else if(d.guidejump!==undefined){guideNumber=+d.guidejump;view="lectures";render();window.scrollTo(0,0)}
 else if(d.lecturequiz!==undefined){
  if(saved.quiz&&!saved.quiz.finished&&!confirm("Replace the unfinished quiz?"))return;
  quizScope="l"+d.lecturequiz;quizCount=5;view="quiz";startQuiz();window.scrollTo(0,0)
 }
 else if(id==="start"||id==="restart")startExam();
 else if(d.restore!==undefined){saved.exam=saved.exams[+d.restore];view="exam";examIndex=0;save();render()}
 else if(d.index!==undefined){examIndex=+d.index;render()}
 else if(id==="prev"||id==="nextEx"){examIndex+=id==="prev"?-1:1;render()}
 else if(d.exchoice!==undefined){saved.exam.answers[examIndex]=saved.exam.qs[examIndex].choices[+d.exchoice];save();render()}
 else if(id==="finish"&&confirm("Finish the mock final and show solutions?")){saved.exam.finished=true;save();render()}
 else if(id==="reset"&&confirm("Reset all practice progress?")){saved.stats={};saved.seen={};current=null;feedback=null;save();render()}
});
document.addEventListener("change",ev=>{
 let el=ev.target;
 if(el.id==="fullQuizSelect"){fullQuizNumber=+el.value;fullQuizIndex=0;render()}
 if(el.id==="fullQuizJump"){fullQuizIndex=+el.value;render()}
 if(el.id==="sourceJump"){sourceIndex=+el.value;sourceRevealed=false;sourceComplete=false;render()}
 if(el.id==="sourceScope"){sourceScope=el.value;sourceIndex=0;sourceRevealed=false;sourceComplete=false;render()}
 if(el.id==="filter"){filter=el.value;next()}
 if(el.id==="level"){level=el.value;next()}
 if(el.id==="mode"){mode=el.value;render()}
 if(el.id==="guideSelect"){guideNumber=+el.value;render()}
 if(el.id==="walkthroughSet"){walkthroughSet=+el.value;render()}
 if(el.id==="grade"){saved.exam.grades[examIndex]=el.value;save()}
});
document.addEventListener("input",ev=>{if(ev.target.id==="fullQuizWork"){(saved.fullQuizWork??={})[ev.target.dataset.key]=ev.target.value;save()}if(ev.target.id==="sourceWork"){(saved.sourceWork??={})[ev.target.dataset.questionKey]=ev.target.value;save()}if(ev.target.id==="exwritten"&&!saved.exam.finished){saved.exam.written[examIndex]=ev.target.value;save()}});
render();
