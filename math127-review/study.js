const formulaSections=[
 ["Derivatives",["d(xⁿ)/dx = nxⁿ⁻¹","(uv)′ = u′v + uv′","(u/v)′ = (u′v−uv′)/v²","(f(g(x)))′ = f′(g(x))g′(x)","d(eᵘ)/dx = eᵘu′","d(ln u)/dx = u′/u"]],
 ["Approximations",["L(x) = f(a)+f′(a)(x−a)","dy = f′(x)dx","(1+u)ʳ ≈ 1+ru for small u","Q(x) = L(x)+f″(a)(x−a)²/2"]],
 ["Integrals and FTC",["∫xⁿ dx = xⁿ⁺¹/(n+1)+C for n≠−1","∫1/x dx = ln|x|+C","∫ from a to b of f(x)dx = F(b)−F(a)","d(∫ from a to g(x) of f(t)dt)/dx = f(g(x))g′(x)"]],
 ["Trigonometry",["sin²x+cos²x = 1","tan x = sin x/cos x","(sin u)′ = cos u · u′","(cos u)′ = −sin u · u′","(arctan u)′ = u′/(1+u²)"]],
 ["Function analysis",["f′>0 means increasing, f′<0 means decreasing","f″>0 means concave up, f″<0 means concave down","Critical numbers occur where f′=0 or is undefined within the domain"]]
];
const methods=[
 ["Evaluate a limit","Substitute first. If the result is 0/0, try factoring or rationalizing. For an eligible 0/0 or ∞/∞ quotient, consider L’Hospital’s rule."],
 ["Find an antiderivative","Check the power rule and basic formulas. If an inner expression and its derivative appear together, try substitution. Differentiate your result to check."],
 ["Find an extremum","Write the objective and its domain. Find critical numbers, check endpoints when relevant, and compare values."],
 ["Find area between curves","Find intersections. For vertical slices integrate upper minus lower. For horizontal slices integrate right minus left. Split where boundaries change."]
];
function studyView(){
 return intro("MATH 127","Final exam study guide","Browse the course by chapter, review formulas, and practice with the original quizzes.")+
 `<div class="card"><h3>Exam format</h3><p>The final has 18 multiple choice and 16 full answer problems. The allotted time is 150 minutes. Show your work for full answer problems.</p>
 <div class="row"><button class="primary" data-view="quiz">Start a quiz</button><button data-view="exam">Timed practice</button></div></div>
 <div class="card"><h3>Chapter map</h3>${chapters.map(c=>`<details class="topic"><summary>${esc(c.name)}</summary><div class="numbergrid">${guides.filter(g=>g[0]>=c.range[0]&&g[0]<=c.range[1]).map(g=>`<button data-guidejump="${g[0]}">Lec ${g[0]} · ${esc(g[1])}</button>`).join("")}</div></details>`).join("")}</div>
 <div class="card"><h3>Formula sheet</h3>${formulaSections.map(([name,items])=>`<details class="topic"><summary>${esc(name)}</summary>${items.map(f=>`<div class="solution">${esc(f)}</div>`).join("")}</details>`).join("")}</div>
 <div class="card"><h3>Choosing a method</h3>${methods.map(([name,body])=>`<details class="topic"><summary>${esc(name)}</summary><p>${esc(body)}</p></details>`).join("")}</div>
 <p class="hint">Chapter layout inspired by <a href="https://jayahn123.github.io/math127-review/" target="_blank" rel="noopener">the MATH 127 reference review</a>.</p>`;
}
