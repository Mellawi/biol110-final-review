let quizVersion="solved",fullQuizNumber=1,fullQuizIndex=0;
const fullQuizList=()=>practiceQuestions.filter(q=>q.quiz===fullQuizNumber&&!(q.quiz===1&&q.number<=5)&&!(q.quiz===2&&q.number===6));
function selectFullQuizChoice(letter){
 const q=fullQuizList()[fullQuizIndex];if(!q||!q.choices.includes(letter))return;
 const key=sourceKey(q),store=saved.fullQuizChoices??={},old=store[key]||[];
 store[key]=q.multiple?(old.includes(letter)?old.filter(x=>x!==letter):[...old,letter]):[letter];save();
}
function completeQuizView(){
 const tabs=`<div class="quiz-tabs row"><button data-quiz-version="full" class="${quizVersion==="full"?"primary":""}">Practice PDF with original choices</button>
 <button data-quiz-version="solved" class="${quizVersion==="solved"?"primary":""}">Quiz questions and practice choices</button></div>`;
 if(quizVersion==="solved")return tabs+sourcePracticeView(true);
 const list=fullQuizList();fullQuizIndex=Math.max(0,Math.min(fullQuizIndex,list.length-1));
 const q=list[fullQuizIndex],key=sourceKey(q),chosen=saved.fullQuizChoices?.[key]||[];
 return intro("MATH 127","Quiz practice","Use the complete practice quiz questions, including their choices and diagrams.")+tabs+
 `<div class="source-controls card"><div><label for="fullQuizSelect">Choose a practice quiz</label>
 <select id="fullQuizSelect">${Array.from({length:10},(_,i)=>`<option value="${i+1}" ${i+1===fullQuizNumber?"selected":""}>Practice Quiz ${i+1}</option>`).join("")}</select></div>
 <div><label for="fullQuizJump">Jump to question</label><select id="fullQuizJump">${list.map((x,i)=>`<option value="${i}" ${i===fullQuizIndex?"selected":""}>Question ${x.number}</option>`).join("")}</select></div></div>
 <article class="card source-card"><div class="row between"><span class="tag">Practice Quiz ${q.quiz} · Question ${q.number}</span><span class="muted">${fullQuizIndex+1} of ${list.length}</span></div>
 <h3>Question</h3>${sourceImage(q.image,"Complete practice quiz question with its answer choices and diagrams")}
 <div class="row"><button class="source-zoom-button" data-source-zoom="${q.image}">Enlarge question</button>
</div>
 ${q.choices.length?`<div class="topic"><h3>Your choice</h3><p class="muted">${q.multiple?"Select all that apply.":"Select one answer."}</p>
 <div class="row">${q.choices.map(c=>`<button data-full-quiz-choice="${c}" class="${chosen.includes(c)?"primary":""}" aria-pressed="${chosen.includes(c)}">${c.toUpperCase()}</button>`).join("")}</div>
 <p class="hint">${chosen.length?"Saved choice: "+chosen.map(c=>c.toUpperCase()).join(", "):"Your choice will be saved on this device."}</p></div>`:""}
 <label for="fullQuizWork">Your working <span class="muted">(optional)</span></label>
 <textarea id="fullQuizWork" data-key="${key}" placeholder="Write your steps or notes here.">${esc(saved.fullQuizWork?.[key]||"")}</textarea>
 <div class="row between source-nav"><button data-full-quiz-step="-1" ${fullQuizIndex===0?"disabled":""}>Previous</button><button data-full-quiz-step="1" ${fullQuizIndex===list.length-1?"disabled":""}>Next question</button></div></article>
 <p class="hint source-note">The practice PDFs and solution PDFs contain different questions. Practice choices are saved without automatic grading. Use the worked-answer tab for the separate solved questions.</p>
 <dialog id="sourceZoom" class="source-dialog"><div class="row between"><strong>Enlarged view</strong><div class="row"><button data-source-zoom-toggle>Zoom in</button><button data-source-close>Close</button></div></div><div class="source-zoom-scroll"><img id="sourceZoomImage" alt="Enlarged quiz page"></div></dialog>`;
}
