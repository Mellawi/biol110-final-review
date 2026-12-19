let quizScope="all",quizCount=10,quizLevel="standard",quizIndex=0;
function quizView(){
 let qz=saved.quiz;
 let top=intro("Self assessment","Practice quiz","Choose a lecture or chapter, then answer a fresh set. Review your score and solutions when you finish.");
 if(!qz||qz.finished){
  let results=qz?.finished?`<div class="card"><h3>Quiz results</h3><div class="stat">${qz.qs.filter((q,i)=>qz.answers[i]===q.answer).length}/${qz.qs.length}</div>
   ${qz.qs.map((q,i)=>`<details class="topic"><summary>${i+1}. ${qz.answers[i]===q.answer?"Correct":"Incorrect or unanswered"} · ${esc(topics[q.i].name)}</summary><p>${esc(q.q)}</p><p>Your answer: ${esc(qz.answers[i]??"Unanswered")}</p><div class="solution">Answer: ${esc(q.answer)}<br>${esc(q.work)}</div></details>`).join("")}</div>`:"";
  return top+results+`<div class="card"><label>Scope</label><select id="quizScope"><option value="all">All lectures</option>
  ${chapters.map((c,i)=>`<option value="c${i}" ${quizScope==="c"+i?"selected":""}>${esc(c.name)}</option>`).join("")}
  <optgroup label="Individual lectures">${guides.map(g=>`<option value="l${g[0]}" ${quizScope==="l"+g[0]?"selected":""}>Lecture ${g[0]} · ${esc(g[1])}</option>`).join("")}</optgroup></select>
  <label>Questions</label><select id="quizCount">${[5,10,15,20].map(n=>`<option ${quizCount===n?"selected":""}>${n}</option>`).join("")}</select>
  <label>Difficulty</label><select id="quizLevel"><option value="standard" ${quizLevel==="standard"?"selected":""}>Standard</option><option value="hard" ${quizLevel==="hard"?"selected":""}>Hard</option></select>
  <button class="primary" id="quizStart">Start quiz</button></div>`;
 }
 let q=qz.qs[quizIndex];return top+`<div class="card"><div class="row between"><span class="tag">Question ${quizIndex+1} / ${qz.qs.length}</span><span>${Object.keys(qz.answers).length} answered</span></div>
 <div class="bar"><i style="width:${100*Object.keys(qz.answers).length/qz.qs.length}%"></i></div>
 <div class="question">${esc(q.q)}</div><div class="options">${q.choices.map((c,i)=>`<button class="option ${qz.answers[quizIndex]===c?"selected":""}" data-qchoice="${i}">${String.fromCharCode(65+i)}. ${esc(c)}</button>`).join("")}</div>
 <div class="row between"><button id="quizPrev" ${quizIndex===0?"disabled":""}>Previous</button><button id="quizNext" ${quizIndex===qz.qs.length-1?"disabled":""}>Next</button></div>
 <button class="primary" id="quizFinish">Finish and see results</button></div>`;
}
function startQuiz(){
 let ids;
 if(quizScope==="all")ids=topics.map((_,i)=>i);
 else if(quizScope.startsWith("l"))ids=(guideLinks[+quizScope.slice(1)]||[]);
 else {let [a,b]=chapters[+quizScope.slice(1)].range;ids=[...new Set(Array.from({length:b-a+1},(_,j)=>guideLinks[a+j]||[]).flat())]}
 if(!ids.length)ids=topics.map((_,i)=>i);
 let qs=[],seen=new Set(),pool=shuffle(ids);
 for(let tries=0;qs.length<quizCount&&tries<500;tries++){
  let q=make(pool[tries%pool.length],quizLevel==="hard");
  if(!seen.has(q.q)){seen.add(q.q);qs.push(q)}
 }
 saved.quiz={qs,answers:{},finished:false,start:Date.now()};quizIndex=0;save();render();
}
document.addEventListener("change",e=>{
 if(e.target.id==="quizScope")quizScope=e.target.value;
 if(e.target.id==="quizCount")quizCount=+e.target.value;
 if(e.target.id==="quizLevel")quizLevel=e.target.value;
});
document.addEventListener("click",e=>{
 let b=e.target.closest("button");if(!b)return;
 let z=saved.quiz;
 if(b.id==="quizStart")startQuiz();
 else if(b.dataset.qchoice!==undefined&&z&&!z.finished){z.answers[quizIndex]=z.qs[quizIndex].choices[+b.dataset.qchoice];save();render()}
 else if(b.id==="quizPrev"||b.id==="quizNext"){quizIndex+=b.id==="quizPrev"?-1:1;render()}
 else if(b.id==="quizFinish"&&z&&!z.finished&&confirm("Finish this quiz and reveal the answers?")){
  z.finished=true;
  z.qs.forEach((q,i)=>{
   let value=z.answers[i];if(value===undefined)return;
   let correct=value===q.answer,s=stat(q.i);s.attempts++;if(correct){s.correct++;s.streak++}else s.streak=0;
   saved.history.push({date:Date.now(),q:q.q,answer:q.answer,work:q.work,i:q.i,value,correct});
  });
  save();render();
 }
});
