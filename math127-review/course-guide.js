// Course outline and original study notes, organized by lecture.
const chapters=[
 {name:"1 · Introduction to Differential Calculus",range:[1,7]},
 {name:"2 · Important Functions",range:[8,17]},
 {name:"3 · Analyzing Functions",range:[18,28]},
 {name:"4 · Extrema, Optimization and Approximation",range:[29,32]},
 {name:"5 · Integrals",range:[33,36]}
];
const outlineUpdates={
 1:["Derivatives","The derivative is the limit of the difference quotient. It describes the tangent slope and instantaneous rate of change.","For f(x)=x² at x=3, the slope is 6.","A derivative may fail to exist at a corner or discontinuity."],
 2:["Tangent lines and approximation","A tangent line provides a local approximation to a differentiable function. Its slope is f′(a).","For f(x)=√x at a=4, L(x)=2+(x−4)/4. Thus √4.1≈2.025.","Choose a nearby point where f(a) and f′(a) are easy to find."],
 3:["Differentials and differential equations","A differential dy=f′(x)dx estimates a small change in y. A differential equation relates a function to its derivatives.","For y=x³, dy=3x²dx. At x=2 and dx=0.1, dy=1.2.","A differential is an estimate of Δy for a small change."],
 4:["Net change and Riemann sums","The definite integral accumulates signed change. Riemann sums approximate it by adding f(xᵢ*)Δx over subintervals.","For f(x)=x on [0,2], the right sum with two equal intervals is 1·1+2·1=3.","A finite Riemann sum is generally an approximation."],
 5:["FTC and antiderivatives","The FTC evaluates a definite integral using an antiderivative. An antiderivative F satisfies F′=f.","For ∫ from 0 to 2 of 3x² dx, use F=x³ and evaluate F(2)−F(0)=8.","An indefinite integral needs +C."],
 6:["Initial values and absolute value","An initial value selects a member of an antiderivative family. Absolute value gives the distance from zero and can be written in pieces.","If y′=2x and y(1)=4, then y=x²+C, so C=3.","For |x|, use x when x≥0 and −x when x<0."],
 7:["Absolute value and integral functions","The derivative of |u(x)| follows the sign of u where u≠0. For an integral with variable bounds, use the FTC and chain rule.","If F(x)=∫ from 0 to x² of t dt, then F′(x)=2x·x²=2x³.","Check differentiability at zeros of an absolute value expression."],
 8:["Integral functions and the FTC","The derivative of ∫ from a to g(x) of f(t)dt is f(g(x))g′(x) when the conditions hold.","If F(x)=∫ from 0 to x² of t³dt, then F′(x)=2x⁷.","A moving lower bound contributes a minus sign."],
 16:["Factorials and implicit differentiation","For integers n≥1, n!=n(n−1)!. Implicit differentiation treats y as a function of x.","For x²+y²=1, differentiate to get 2x+2yy′=0, hence y′=−x/y where y≠0.","A power on a derivative does not change the order of a differential equation."],
 23:["Indeterminate products and powers","Rewrite products or differences in an indeterminate form before using L’Hospital. For variable powers with a positive base, take logarithms.","For (1+2/x)^x as x→∞, the logarithm tends to 2, so the limit is e².","Exponentiate the limit of the logarithm."],
 24:["Asymptotes and increasing or decreasing functions","A vertical asymptote occurs when a one sided limit is infinite. The sign of f′ identifies intervals of increase and decrease.","For f(x)=1/x, x=0 is a vertical asymptote and f′=−1/x² is negative on each domain interval.","Do not include points outside the domain in sign intervals."],
 32:["Quadratic approximation and error","A quadratic approximation adds f″(a)(x−a)²/2 to the tangent line. Taylor error bounds use a bound on the next derivative over the interval.","For f(x)=eˣ at 0, the quadratic approximation is 1+x+x²/2. At x=0.1 it gives 1.105.","An error bound needs a bound on the derivative throughout the interval."]
};
for(const [n,entry] of Object.entries(outlineUpdates)){
 let old=guides.find(g=>g[0]===+n);
 if(old)old.splice(1,4,...entry);else guides.push([+n,...entry]);
}
guides.sort((a,b)=>a[0]-b[0]);
Object.assign(guideDetails,{
 7:[["For real u, |u|=u when u≥0 and |u|=−u when u<0. Use these branches to solve inequalities and differentiate.","For F(x)=∫ from a to x of f(t)dt, the FTC gives F′(x)=f(x) where f is continuous."],["To solve |x−2|≤3, write −3≤x−2≤3.","Add 2 to obtain −1≤x≤5.","The solution is [−1,5]."]],
 1:[["The derivative is the limit of the difference quotient as the input change tends to zero.","Power, product, quotient and chain rules let you differentiate many expressions without expanding the definition."],["For f(x)=x², form (f(3+h)−f(3))/h.","Expand to get (6h+h²)/h=6+h for h≠0.","Let h→0. The slope is 6."]],
 2:[["The tangent line at a is L(x)=f(a)+f′(a)(x−a). It approximates f near a.","Use a nearby input where the derivative is easy to evaluate."],["For f(x)=√x, choose a=4. Then f(4)=2.","Compute f′(4)=1/(2√4)=1/4.","Substitute x=4.1 into L(x)=2+(x−4)/4 to get 2.025."]],
 3:[["The differential dy=f′(x)dx estimates a small change in y. The exact change is f(x+dx)−f(x).","A differential equation contains derivatives of an unknown function. Its order is the highest derivative."],["For y=x³, differentiate to get f′(x)=3x².","Write dy=3x²dx.","At x=2 and dx=0.1, dy=3·4·0.1=1.2."]],
 4:[["A Riemann sum adds rectangle areas f(xᵢ*)Δx. The limit of these sums gives the definite integral for an integrable function.","A net change integral can include negative contributions."],["For f(x)=x on [0,2] with two equal intervals, Δx=1.","The right endpoints are 1 and 2.","Add f(1)·1+f(2)·1=3. This is the right sum."]],
 5:[["An antiderivative F satisfies F′=f. The FTC gives ∫ from a to b of f(x)dx=F(b)−F(a).","All antiderivatives on an interval differ by a constant."],["For ∫ from 0 to 2 of 3x² dx, choose F(x)=x³.","Check F′(x)=3x².","Evaluate F(2)−F(0)=8−0=8."]],
 6:[["An initial condition determines the constant in an antiderivative family.","Write |x| as x for x≥0 and −x for x<0. Piecewise functions use different formulas on different intervals."],["For y′=2x, integrate to obtain y=x²+C.","Use y(1)=4 to get 1+C=4.","Solve C=3, giving y=x²+3."]],
 7:[["For u≠0, the derivative of |u| is u′ when u>0 and −u′ when u<0.","For a variable upper bound, the FTC evaluates the integrand at the bound and multiplies by its derivative."],["Let F(x)=∫ from 0 to x² of t dt.","Evaluate the integrand at x² to get x².","Multiply by the derivative 2x to get F′(x)=2x³."]],
 16:[["For positive integer n, n!=n(n−1)!. This identity simplifies factorial ratios.","Implicit differentiation treats y as a function of x. Differentiating y² gives 2yy′."],["For x²+y²=1, differentiate both sides.","Obtain 2x+2yy′=0.","Solve for y′=−x/y where y≠0."]],
 24:[["A vertical asymptote occurs when a one sided limit is infinite. Horizontal asymptotes come from finite limits at infinity.","The sign of f′ determines where the function increases or decreases."],["For f(x)=1/x, exclude x=0.","The function is unbounded near 0 and tends to 0 as |x|→∞.","Since f′=−1/x²<0, the function decreases on each domain interval."]],
 32:[["A quadratic approximation adds f″(a)(x−a)²/2 to the linear approximation.","An error bound requires control of the next derivative over the interval."],["For f(x)=eˣ at a=0, f(0)=f′(0)=f″(0)=1.","The quadratic polynomial is 1+x+x²/2.","At x=0.1, evaluate 1+0.1+0.01/2=1.105."]]
});
