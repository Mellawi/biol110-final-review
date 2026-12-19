// Each factory creates a fresh problem with an exact answer and a worked explanation.
const topics = [];
function topic(name, lectures, rule, make){topics.push({name,lectures,rule,make})}
function numeric(q, answer, work, wrong){return {q,answer:String(answer),work,choices:[String(answer),...wrong.map(String)]}}
function symbolic(q, answer, work, ...wrong){return {q,answer,work,choices:[answer,...wrong]}}
const pick=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
topic("Domains and composition","2–3","Check denominator, radical and logarithm restrictions before composing. Substitute the entire inner expression.",()=>{
 let a=pick(1,8);return symbolic(`What is the domain of f(x) = √(x − ${a})?`,`[${a}, ∞)`,`The radicand must be nonnegative: x − ${a} ≥ 0, so x ≥ ${a}.`,`(${a}, ∞)`,`(−∞, ${a}]`,"(−∞, ∞)")});
topic("Inverse functions","9, 17","Solve y = f(x) for x. The inverse derivative at f(a) is 1/f′(a) when f′(a) ≠ 0.",()=>{
 let a=pick(2,8),b=pick(1,7);return symbolic(`For f(x) = ${a}x + ${b}, find f⁻¹(x).`,`(x − ${b})/${a}`,`Set y = ${a}x + ${b}. Swap x and y, then solve x = ${a}y + ${b} for y.`,`(${a}x − ${b})`,`(x + ${b})/${a}`,`${a}x − ${b}`)});
topic("Factorials and binomial approximation","3–5, 31–32","n! = n(n−1)!; near u = 0, (1+u)^r ≈ 1+ru.",()=>{
 let n=pick(4,15);return numeric(`Simplify n!/(n−2)! when n = ${n}.`,n*(n-1),`Cancel (n−2)! to obtain n(n−1) = ${n*(n-1)}.`,[n*n,n*(n+1),n-1])});
topic("First order approximation","31–32","Linearize with L(x) = f(a) + f′(a)(x−a). For small changes the tangent line approximates the function.",()=>{
 let a=pick(2,7);return numeric(`Use linear approximation at x = ${a*a} to estimate √${a*a+1}.`,`${a} + 1/${2*a}`,`For f(x)=√x, f(${a*a})=${a} and f′(${a*a})=1/${2*a}. Add (1/${2*a})·1.`,[`${a} + 1/${a}`,`${a+1}`,`${a} − 1/${2*a}`])});
topic("Exponential and logarithmic functions","10–11","ln(ab)=ln a+ln b. The derivative of e^(kx) is k e^(kx).",()=>{
 let k=pick(2,9);return symbolic(`Differentiate f(x) = e^(${k}x).`,`${k}e^(${k}x)`,`Apply the chain rule: derivative of e^u is e^u u′, with u′ = ${k}.`,`e^(${k}x)`,`e^(${k}x)/${k}`,`${k}e^x`)});
topic("Logarithmic differentiation","17","For positive u, differentiate ln y = v ln u when y = u^v.",()=>{
 let k=pick(2,7);return symbolic(`For x > 0, differentiate y = x^(${k}x).`,`x^(${k}x) · ${k}(ln x + 1)`,`Take logs: ln y = ${k}x ln x. Differentiate to get y′/y = ${k}(ln x + 1), then multiply by y.`,`${k}x^(${k}x−1)`,`x^(${k}x) · ${k} ln x`,`x^(${k}x) · ${k}x`)});
topic("Trigonometry","12–13","Sine and cosine have period 2π. For A sin(Bx+C)+D, the period is 2π/|B|.",()=>{
 let k=pick(2,9);return symbolic(`What is the period of y = 3 sin(${k}x) + 2?`,`2π/${k}`,`The horizontal frequency factor is ${k}, so divide 2π by ${k}. Vertical shifts do not change the period.`,`π/${k}`,`${k}π`,"2π")});
topic("Inverse trigonometry","14–15","arcsin has range [−π/2, π/2]; arccos has range [0, π]. Evaluate using these ranges.",()=>{
 let vals=[["1/2","π/6","π/3","−π/6","π/2"],["−1/2","−π/6","π/6","5π/6","−π/2"],["√3/2","π/3","π/6","−π/3","π/2"]];let [v,a,...w]=vals[pick(0,2)];return symbolic(`Evaluate arcsin(${v}).`,a,`Find the angle in [−π/2, π/2] whose sine is ${v}. It is ${a}.`,...w)});
topic("Differentiation rules","6–8, 16","Use the product, quotient and chain rules. For xⁿ, the derivative is nxⁿ⁻¹.",()=>{
 let n=pick(3,9),k=pick(2,6);return symbolic(`Differentiate f(x) = (${k}x + 1)^${n}.`,`${n*k}(${k}x + 1)^${n-1}`,`Differentiate the outer power and multiply by the inner derivative ${k}.`,`${n}(${k}x + 1)^${n-1}`,`${n*k}(${k}x + 1)^${n}`,`${n*k}x^${n-1}`)});
topic("Implicit differentiation","16–17","Treat y as a function of x. Differentiating y² gives 2y y′.",()=>{
 let k=pick(2,8);return symbolic(`For x² + ${k}y² = 1, find dy/dx where y ≠ 0.`,`−x/(${k}y)`,`Differentiate: 2x + ${2*k}y y′ = 0. Solve for y′.`,`x/(${k}y)`,`−${k}x/y`,"−x/y")});
topic("Limits and continuity","18–20","A two sided limit exists when the one sided limits agree. Continuity also requires f(a) to equal the limit.",()=>{
 let a=pick(2,9);return numeric(`Evaluate lim x→${a} (x² − ${a*a})/(x − ${a}).`,2*a,`Factor the numerator as (x−${a})(x+${a}). Cancel for x ≠ ${a}, then substitute to get ${2*a}.`,[0,a,2*a+1])});
topic("Intermediate Value Theorem","20","A continuous function on [a,b] takes every value between f(a) and f(b).",()=>{
 let a=pick(1,5);return symbolic(`If f is continuous on [0, 1], f(0)=−${a} and f(1)=${a+2}, what follows?`,"There is a c in (0, 1) with f(c)=0.","Zero lies strictly between the endpoint values, so the Intermediate Value Theorem applies.","There is exactly one root.","The root must be at x=1.","The function is differentiable everywhere.")});
topic("Limits at infinity","21","For rational functions of equal degree, the limit at infinity is the ratio of leading coefficients.",()=>{
 let a=pick(2,9),b=pick(2,9);return symbolic(`Evaluate lim x→∞ (${a}x² + 1)/(${b}x² + 3).`,a===b?"1":`${a}/${b}`,`Divide numerator and denominator by x². The terms with 1/x² vanish, leaving ${a}/${b}.`,"0","∞",`${a+b}`)});
topic("L’Hospital’s rule","22–23","For a quotient with form 0/0 or ∞/∞, differentiate numerator and denominator separately when the rule applies.",()=>{
 let a=pick(2,9);return numeric(`Evaluate lim x→0 (e^(${a}x) − 1)/x.`,a,`The form is 0/0. Differentiate top and bottom to obtain ${a}e^(${a}x), which tends to ${a}.`,[0,1,a*a])});
topic("Indeterminate powers","24","For a positive base, take the logarithm of the expression, evaluate the resulting product limit, then exponentiate.",()=>{
 let a=pick(2,8);return symbolic(`Evaluate lim x→∞ (1 + ${a}/x)^x.`,`e^${a}`,`Let y=(1+${a}/x)^x. Then ln y=x ln(1+${a}/x) → ${a}. Thus y → e^${a}.`,"1","∞",`${a}`)});
topic("Critical numbers and extrema","25–26","Critical numbers occur where f′=0 or f′ is undefined, provided f is defined. Check sign changes of f′.",()=>{
 let a=pick(1,8);return symbolic(`For f(x)=(x−${a})², what occurs at x=${a}?`,"A local minimum.","f′(x)=2(x−a) changes from negative to positive at x=a.","A local maximum.","An inflection point.","No critical point.")});
topic("Concavity and curve sketching","26–28","Positive f″ indicates concavity up. An inflection point requires a change in concavity.",()=>{
 let a=pick(1,7);return symbolic(`For f(x)=x³−${3*a}x, where is the graph concave down?`,"(−∞, 0)","f″(x)=6x. It is negative exactly when x<0.","(0, ∞)","(−∞, ∞)",`x=${a}`)});
topic("Absolute extrema","29","On a closed interval, compare values at endpoints and all interior critical numbers.",()=>{
 let a=pick(1,6);return numeric(`Find the absolute minimum of f(x)=(x−${a})²+2 on [0, ${a+2}].`,2,`The critical number x=${a} lies in the interval. Its value is 2, smaller than either endpoint value.`,[a*a+2,3,0])});
topic("Optimization","30","Express the objective in one variable using the constraint. Check critical numbers and boundaries.",()=>{
 let a=pick(4,12);return numeric(`A rectangle has perimeter ${4*a}. What side length maximizes its area?`,a,`If one side is x, the other is ${2*a}−x. A=x(${2*a}−x), so A′=${2*a}−2x=0 gives x=${a}. The second derivative is negative.`,[2*a,4*a,a/2])});
topic("Substitution","33–34","Choose u as an inner expression whose derivative appears in the integrand. Replace dx terms consistently.",()=>{
 let n=pick(2,6);return symbolic(`Find ∫ 2x (x² + 1)^${n} dx.`,`(x²+1)^${n+1}/${n+1} + C`,`Let u=x²+1, du=2x dx. Integrate u^${n} using the power rule and substitute back.`,`(x²+1)^${n+1} + C`,`2(x²+1)^${n}/${n} + C`,`x²(x²+1)^${n+1}/${n+1} + C`)});
topic("Riemann sums and FTC","8, 34–35","The definite integral is the limit of Riemann sums. If F′=f, ∫ from a to b f(x)dx = F(b)−F(a).",()=>{
 let b=pick(2,8);return numeric(`Evaluate ∫ from 0 to ${b} 2x dx.`,b*b,`An antiderivative is x². Evaluate at the bounds: ${b}²−0² = ${b*b}.`,[b*b+1,b*b*2,b])});
topic("Area between curves","35–36","Integrate upper minus lower with respect to x, or right minus left with respect to y. Split where the ordering changes.",()=>{
 let a=pick(1,6);return numeric(`Find the area between y=${a}x and y=0 for 0≤x≤2.`,2*a,`Integrate ${a}x from 0 to 2: [${a}x²/2]₀² = ${2*a}.`,[a,4*a,0])});

// Hard variants require combining rules or checking conditions.
const hard = [
 ()=>{let a=pick(2,8);return symbolic(`Find the domain of ln(x−${a})/√(x−${a+1}).`,`(${a+1}, ∞)`,"The log requires x>a and the denominator requires x>a+1. Intersect the restrictions.",`[${a+1}, ∞)`,`(${a}, ∞)`,"(−∞, ∞)")},
 ()=>{let a=pick(2,7);return numeric(`If f(x)=x³+${a} and g=f⁻¹, find g′(${a+8}).`,"1/12",`Since f(2)=${a+8}, g′(${a+8})=1/f′(2)=1/12.`,["1/6","12","6"])},
 ()=>{let n=pick(3,8);return symbolic(`Use a first order binomial approximation to estimate (1+x)^${n}/(1−x) near x=0.`,`1+${n+1}x`,`The factors are approximately 1+${n}x and 1+x. Multiply and discard terms of order x² and higher.`,`1+${n}x`,`1−${n+1}x`,`${n+1}x`)},
 ()=>{let a=pick(2,7);return symbolic(`Linearize f(x)=√x at x=${a*a}, then estimate f(${a*a+1}).`,`${a}+1/${2*a}`,`L(x)=${a}+(x−${a*a})/${2*a}. Substitute x=${a*a+1}.`,`${a}+1/${a}`,`${a+1}`,`${a}−1/${2*a}`)},
 ()=>{let k=pick(2,7);return symbolic(`Solve e^(${k}t)=3 for t.`,`ln(3)/${k}`,`Take natural logs: ${k}t=ln 3. Divide by ${k}.`,`${k}ln(3)`,`ln(3)/${k*k}`,"3")}, 
 ()=>{let k=pick(2,7);return symbolic(`Differentiate y=(x²+1)^(${k}x) for x>0.`,`y′=y[${k}ln(x²+1)+${2*k}x²/(x²+1)]`,`Write ln y=${k}x ln(x²+1). Differentiate using the product and chain rules.`,`y′=y[${k}ln(x²+1)]`,`y′=y[${2*k}x/(x²+1)]`,"y′=0")},
 ()=>{let k=pick(2,7);return symbolic(`For y=2 cos(${k}x)+1, find the smallest positive x with y=1.`,`π/(2·${k})`,`Set cos(${k}x)=0. The first positive angle is π/2, so divide by ${k}.`,`π/${k}`,`2π/${k}`,`3π/(2·${k})`)},
 ()=>{let k=pick(2,7);return symbolic(`Differentiate arcsin(${k}x) on its differentiability interval.`,`${k}/√(1−${k*k}x²)`,`Use the chain rule on arcsin u: u′/√(1−u²).`,"1/√(1−x²)",`${k}/(1−${k*k}x²)`,`−${k}/√(1−${k*k}x²)`)},
 ()=>{let k=pick(2,7);return symbolic(`Differentiate x²e^(${k}x).`,`e^(${k}x)(2x+${k}x²)`,`Apply the product rule and use the chain rule on the exponential.`,`2xe^(${k}x)`,`${k}x²e^(${k}x)`,`e^(${k}x)(2x+x²)`)},
 ()=>{let k=pick(2,7);return symbolic(`For x²+${k}y²=1, find y″ where y≠0.`,`−1/(${k}²y³)`,`From y′=−x/(${k}y), differentiate again. Substitute y′ and use x²+${k}y²=1 to simplify to −1/(${k*k}y³).`,`1/(${k}y)`,`−1/(${k}y³)`,"0")},
 ()=>{let a=pick(2,8);return numeric(`Evaluate lim x→${a} (x³−${a**3})/(x²−${a*a}).`,`${3*a}/2`,`Factor and cancel x−${a}. Substitute into (x²+${a}x+${a*a})/(x+${a}) to get ${3*a}/2.`,[`${a}/2`,3*a,a])},
 ()=>{let a=pick(1,6);return symbolic(`A continuous f on [0,2] satisfies f(0)=f(2)=${a}. Does IVT guarantee a zero?`,"No.","The endpoint values have the same positive sign. A zero is possible, but IVT does not guarantee one.","Yes, exactly one.","Yes, at x=1.","No, a zero is impossible.")},
 ()=>{let a=pick(2,8);return numeric(`Evaluate lim x→∞ (√(x²+${2*a}x)−x).`,a,`Rationalize. The expression becomes ${2*a}x/(√(x²+${2*a}x)+x). Divide by x to obtain ${2*a}/2.`,[2*a,0,a*a])},
 ()=>{let a=pick(2,7);return numeric(`Evaluate lim x→0 (e^(${a}x)−1−${a}x)/x².`,a*a/2,`Apply L’Hospital twice. The quotient becomes ${a*a}e^(${a}x)/2, giving ${a*a}/2.`,[a*a,a+1,0])},
 ()=>{let a=pick(2,7);return symbolic(`Evaluate lim x→∞ (1+${a}/x)^(2x).`,`e^${2*a}`,`The logarithm is 2x ln(1+${a}/x) → ${2*a}. Exponentiate.`,`e^${a}`,"1",`e^${2*a+1}`)},
 ()=>{let a=pick(2,8);return symbolic(`For f(x)=x³−${3*a*a}x, identify the local maximum.`,`x=−${a}`,`f′=3(x²−${a*a}) is positive outside [−${a},${a}] and negative inside. The change at −${a} gives a maximum.`,`x=${a}`,"x=0","No local maximum")},
 ()=>{let a=pick(1,6);return symbolic(`For f(x)=(x−${a})³, which statement is true at x=${a}?`,"Horizontal tangent and inflection.","f′=3(x−a)² vanishes and f″=6(x−a) changes sign.","Local minimum.","Local maximum.","Neither stationary nor an inflection.")},
 ()=>{let a=pick(2,7);return numeric(`Find the absolute maximum value of f(x)=x²−${2*a}x on [0,${3*a}].`,3*a*a,`Check x=0, x=${a}, and x=${3*a}. Values are 0, −${a*a}, and ${3*a*a}.`,[0,-a*a,a*a])},
 ()=>{let a=pick(3,9);return numeric(`A rectangle has area ${a*a}. What is its minimum perimeter?`,4*a,`With sides x and ${a*a}/x, P=2x+2·${a*a}/x. Set P′=0 to get x=${a}; P=${4*a}.`,[2*a,4*a+1,4*a*a])},
 ()=>{let a=pick(2,7);return symbolic(`Use the tangent line to f(x)=1/x at x=${a} to estimate f(${a+1}).`,`${a-1}/${a*a}`,`L(x)=1/${a}−(x−${a})/${a*a}. At ${a+1}, this is ${a-1}/${a*a}.`,`1/${a+1}`,`1/${a}`,`${a+1}/${a*a}`)},
 ()=>{let n=pick(2,6);return symbolic(`Evaluate ∫ from 0 to 1 of 2x(x²+1)^${n} dx.`,`(2^${n+1}−1)/${n+1}`,`Set u=x²+1. Bounds become 1 and 2. Integrate u^${n} to obtain [u^${n+1}/${n+1}] from 1 to 2.`,`2^${n}/${n}`,"0",`2^${n+1}/${n+1}`)},
 ()=>{let a=pick(2,7);return numeric(`If ∫₀¹ f(x)dx=${a} and ∫₁³ f(x)dx=−2, evaluate ∫₃⁰ 2f(x)dx.`,4-2*a,`Add the integrals to get ${a}-2, multiply by 2, and reverse the bounds to change the sign.`,[2*a-3,2*a+4,a+2])},
 ()=>{let a=pick(2,7);return numeric(`Find the area enclosed by y=x² and y=${a*a}.`,`4·${a**3}/3`,`Intersections are x=±${a}. Integrate ${a*a}−x² from −${a} to ${a}, giving 4a³/3.`,[`2·${a**3}/3`,`${a**3}/3`,`4·${a**2}/3`])}
];
topics.forEach((t,i)=>t.hard=hard[i]);

topic("Related rates","6–8","Differentiate the relationship with respect to time before substituting values.",()=>{
 let r=pick(2,8),v=pick(2,6);
 return numeric(`A circle's radius is ${r} cm and grows at ${v} cm/s. How fast is its area growing?`,`${2*r*v}π cm²/s`,`A=πr², so dA/dt=2πr dr/dt=${2*r*v}π cm²/s.`,[`${r*v}π cm²/s`,`${(r*r+1)*v}π cm²/s`,`${2*r*v+1}π cm²/s`])});
topics.at(-1).hard=()=>{let r=pick(2,8),v=pick(2,5);return numeric(`A sphere has radius ${r} cm and volume increasing at ${v} cm³/s. Find dr/dt.`,`${v}/(${4*r*r}π) cm/s`,`V=4πr³/3. Differentiate to get dV/dt=4πr² dr/dt and solve.`,[`${v}/(${r}π) cm/s`,`${4*r*r*v}π cm/s`,"0"])};
topic("Differential equations","6–8","The order of a differential equation is the highest derivative present.",()=>{
 return symbolic("What is the order of y″ + x(y′)³ = y?","2","The highest derivative is y″. The power on y′ does not change the order.","1","3","4")});
topics.at(-1).hard=()=>symbolic("Does y=e^(2x) solve y″−4y=0?","Yes.","Differentiate twice: y″=4e^(2x)=4y, so the equation holds.","No, because y′=2y.","No, because y″=2y.","Only at x=0.");
topic("Trigonometric derivatives","12–16","Differentiate trig functions in radians and multiply by the derivative of the inner expression.",()=>{
 let k=pick(2,8);return symbolic(`Differentiate sin(${k}x).`,`${k}cos(${k}x)`,`The derivative of sin u is cos u · u′, with u′=${k}.`,`cos(${k}x)`,`−${k}sin(${k}x)`,`${k}sin(${k}x)`)});
topics.at(-1).hard=()=>{let k=pick(2,7);return symbolic(`Differentiate x cos(${k}x).`,`cos(${k}x)−${k}x sin(${k}x)`,"Apply the product rule, then the chain rule to cosine.",`cos(${k}x)+${k}x sin(${k}x)`,`−${k}sin(${k}x)`,"cos(x)")};
topic("Fundamental Theorem with variable bounds","8, 34–35","If F(x)=∫ from a to g(x) of f(t)dt, then F′(x)=f(g(x))g′(x).",()=>{
 let k=pick(2,7);return symbolic(`Differentiate F(x)=∫ from 0 to ${k}x of t² dt.`,`${k**3}x²`,`The FTC gives (${k}x)² times ${k}.`,`${k*k}x²`,`${k**3}x³`,`${k}x²`)});
topics.at(-1).hard=()=>{let k=pick(2,7);return symbolic(`Differentiate F(x)=∫ from x to ${k}x of t² dt.`,`${k**3-1}x²`,"Differentiate both bounds: (kx)²·k − x²·1.",`${k**3}x²`,`${k*k-1}x²`,"0")};
topic("Rational and product derivatives","6–8, 16","The product rule is (uv)′=u′v+uv′. The quotient rule is (u/v)′=(u′v−uv′)/v².",()=>{
 let k=pick(2,8);return symbolic(`Differentiate x/(${k}+x).`,`${k}/(${k}+x)²`,"The quotient rule gives ((k+x)−x)/(k+x)².",`1/(${k}+x)²`,`1/(${k}+x)`,"1")});
topics.at(-1).hard=()=>{let k=pick(2,7);return symbolic(`Differentiate x²/(x+${k}).`,`x(x+${2*k})/(x+${k})²`,"Apply the quotient rule and factor the numerator.",`2x/(x+${k})²`,"2x","x²/(x+2)")};
topic("Unit circle and trig values","5, 12","On the unit circle, the point at angle θ is (cos θ, sin θ). Use the reference angle and quadrant to find signs.",()=>{
 let values=[["7π/6","−1/2","√3/2","1/2","−√3/2"],["5π/6","1/2","−√3/2","−1/2","√3/2"],["4π/3","−√3/2","√3/2","1/2","−1/2"]];
 let [angle,ans,...wrong]=values[pick(0,2)];return symbolic(`Find sin(${angle}).`,ans,"Find the reference angle and use the sign of sine in the given quadrant.",...wrong)
});
topics.at(-1).hard=()=>{let values=[["7π/6","1/√3","−1/√3","√3","−√3"],["5π/3","−√3","√3","1/√3","−1/√3"],["5π/6","−1/√3","1/√3","√3","−√3"]];let [a,b,...w]=values[pick(0,2)];return symbolic(`Find tan(${a}) using the unit circle.`,b,"Divide the sine value by the cosine value, keeping the quadrant signs.",...w)};
topic("Initial value problems","3, 5–6","Integrate the derivative, then use the initial condition to determine C.",()=>{
 let a=pick(2,8),b=pick(1,6);return numeric(`If y′=${2*a}x and y(0)=${b}, find y(1).`,a+b,`Integrate to get y=${a}x²+C. The initial value gives C=${b}. Substitute x=1 to get ${a+b}.`,[a,b,a+b+1])
});
topics.at(-1).hard=()=>{let a=pick(2,8);return numeric(`If y′=${a}x and y(2)=0, find y(0).`,-2*a,`Integrate to y=${a}/2·x²+C. At x=2, C=−${2*a}. Thus y(0)=−${2*a}.`,[2*a,-a,0])};
topic("Absolute value","6–7","For u≥0, |u|=u. For u<0, |u|=−u. Split an expression at its zeros.",()=>{
 let a=pick(2,9);return numeric(`Evaluate |−${a}| + |${a+1}−${a+3}|.`,a+2,`The terms are ${a} and 2. Add them to obtain ${a+2}.`,[a-2,a+4,-a+2])
});
topics.at(-1).hard=()=>{let a=pick(2,8);return symbolic(`Differentiate |x−${a}| for x≠${a}.`,"−1 for x<a; 1 for x>a","Use the negative branch below a and the positive branch above a.", "1 on both sides","−1 on both sides","0 on both sides")};
topic("Quadratic approximation","32","Use f(a)+f′(a)(x−a)+f″(a)(x−a)²/2 for a quadratic approximation.",()=>{
 let a=pick(2,8);return numeric(`For f(x)=eˣ, use the quadratic approximation at 0 to estimate f(0.1). What is the estimate?`,1.105,"At 0, f=f′=f″=1. Evaluate 1+0.1+0.1²/2=1.105.",[1.1,1.01,1.2])
});
topics.at(-1).hard=()=>{let a=pick(2,8);return numeric(`For f(x)=x³, find the quadratic approximation's value at x=${a+1} about x=${a}.`,a**3+3*a*a+3*a,`Use f(a)=${a**3}, f′(a)=${3*a*a}, f″(a)=${6*a}. Since x−a=1, add these terms with f″/2.`,[(a+1)**3,a**3+3*a*a,a**3+6*a*a])};
