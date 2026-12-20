// Additional original questions based on the skills exercised in the course notes
// and practice papers. Each row contains a question, answer, explanation and distractors.
const supplementLinks={}, firstExamTopic=topics.length;
function addExamTopic(name,lectures,rule,standard,hard){
 const i=topics.length;
 const makeRow=rows=>()=>{let [q,a,w,...wrong]=rows[pick(0,rows.length-1)];return symbolic(q,a,w,...wrong)};
 topic(name,lectures.join(", "),rule,makeRow(standard));
 topics[i].hard=makeRow(hard);
 for(const l of lectures)(supplementLinks[l]??=[]).push(i);
}
addExamTopic("Derivative definition and units",[1,3],"Use the difference quotient for the derivative and keep track of output units per input unit.",[
 ["For f(x)=x², evaluate (f(3+h)−f(3))/h as h→0.","6","Expand to 6+h for h≠0, then take the limit 6.","3","9","0"],
 ["A distance s(t) is measured in metres and t in seconds. What are the units of s′(4)?","Metres per second.","A derivative divides a change in distance by a change in time.","Metres","Seconds","Seconds per metre."]
],[
 ["For f(x)=1/x, what is f′(2) from the difference quotient?","−1/4","The quotient is (1/(2+h)−1/2)/h=−1/[2(2+h)]. Let h→0.","1/4","−1/2","2"],
 ["A cost C(q) is in dollars and C′(20)=7. What does this mean?","Near q=20, cost increases by about $7 per additional unit.","The derivative is marginal cost at q=20, in dollars per unit.","The total cost is $7.","Cost is $20 per unit.","Exactly $7 is added for every possible increase."]
]);
addExamTopic("Products, quotients and higher derivatives",[1,3,16],"Differentiate each factor using the product rule and apply the chain rule inside compositions.",[
 ["Differentiate x² cos x.","2x cos x−x² sin x","Use (uv)′=u′v+uv′ with u=x² and v=cos x.","2x cos x+x² sin x","−2x sin x","x² sin x"],
 ["Differentiate x/(x+2).","2/(x+2)²","The quotient rule gives ((x+2)−x)/(x+2)².","1/(x+2)","x/(x+2)²","−2/(x+2)²"]
],[
 ["Find the second derivative of x²eˣ.","eˣ(x²+4x+2)","First derivative is eˣ(x²+2x). Differentiate again and combine terms.","eˣ(x²+2x)","eˣ(2x+2)","2eˣ"],
 ["Differentiate sin²(3x).","6 sin(3x) cos(3x)","Use the power rule on sin(3x), then multiply by 3 cos(3x).","2 sin(3x) cos(3x)","3 cos²(3x)","−6 sin(3x) cos(3x)"]
]);
addExamTopic("Tangents and differentials",[2,3,16],"Use the tangent at a known point for a local approximation. A differential is not generally the exact change.",[
 ["Find the tangent line to f(x)=x²+1 at x=2.","y=5+4(x−2)","Compute f(2)=5 and f′(2)=4, then use point slope form.","y=4+5(x−2)","y=5+2(x−2)","y=4x+1"],
 ["For y=x³ at x=2, estimate Δy when dx=0.1.","1.2","dy=3x²dx=3·4·0.1=1.2.","0.6","1.3","0.3"]
],[
 ["Use the tangent line to √x at x=9 to estimate √9.3.","3.05","The slope is 1/6 and the increment is 0.3. Add 0.3/6 to 3.","3.1","3.3","2.95"],
 ["For y=x² at x=2, compare dy and Δy when dx=0.5.","dy=2, Δy=2.25","dy=4·0.5=2. The exact change is 2.5²−2²=2.25.","dy=2.25, Δy=2","dy=1, Δy=2","dy=2, Δy=2"]
]);
addExamTopic("Differential equations and initial values",[3,5,6],"Verify solutions by substitution. Integrate a given derivative and use the initial value to determine the constant.",[
 ["What is the order of y″+(y′)⁴=y?","2","The highest derivative is y″. The fourth power of y′ does not change the order.","1","4","5"],
 ["Solve y′=2x with y(1)=4.","y=x²+3","Integrate to x²+C. The condition gives 1+C=4.","y=x²+4","y=2x²+2","y=x²−3"]
],[
 ["Solve y′=sec²x with y(0)=2 on the interval containing 0 where sec x is defined.","y=tan x+2","An antiderivative of sec²x is tan x. At x=0, tan 0=0, so C=2.","y=sec x+2","y=tan x−2","y=sec²x+1"],
 ["Which function solves y″=2 and y(0)=1, y′(0)=3?","y=x²+3x+1","Integrate twice: y′=2x+C₁ and y=x²+C₁x+C₂. The conditions give C₁=3, C₂=1.","y=2x+3","y=2x²+3x+1","y=x²+1"]
]);
addExamTopic("Piecewise functions and absolute value",[6,7,18,19,20],"Evaluate the branch at the input, then compare one sided limits. Rewrite absolute values by sign.",[
 ["Let f(x)=x² for x<1 and f(x)=2x+1 for x≥1. What is f(1)?","3","The second branch includes 1, so evaluate 2·1+1.","1","2","The value is undefined."],
 ["Solve |x−2|≤3.","[−1,5]","Rewrite as −3≤x−2≤3 and add 2.","[−5,1]","(−∞,−1] ∪ [5,∞)","[2,5]"]
],[
 ["Classify the discontinuity at 1 for f(x)=ln x when x<1 and x²+x when x>1.","Jump","The left limit is ln 1=0 and the right limit is 2. The finite limits differ.","Removable","Infinite","Continuous"],
 ["Differentiate |x²−4| at x=1.","−2","Near 1, x²−4<0, so |x²−4|=4−x² and the derivative is −2x.","2","0","−1"]
]);
addExamTopic("Riemann sums and integral units",[4,8,34],"Compute the width and sample points before summing. A rate integrated over its input units gives a change in the output units.",[
 ["For f(x)=x² on [0,2], what is the right sum with n=2?","5","Δx=1 and the right endpoints are 1 and 2. Add 1²+2²=5.","1","4","6"],
 ["A rate is measured in newtons per centimetre and integrated with respect to centimetres. What are the units?","Newtons","Multiplying N/cm by cm gives N.","N/cm","cm","N²"]
],[
 ["Evaluate lim as n→∞ of the right sum for f(x)=2x on [0,1].","1","Δx=1/n and xᵢ=i/n. The sum is 2∑i/n²=(n+1)/n→1.","2","1/2","0"],
 ["Write the right Riemann sum for ∫ from 1 to 3 of x² dx with n equal pieces.","∑ᵢ₌₁ⁿ (1+2i/n)²·2/n","The width is 2/n and the right endpoint is 1+2i/n.","∑ᵢ₌₁ⁿ (2i/n)²·2/n","∑ᵢ₌₁ⁿ (1+i/n)²/n","∑ᵢ₌₁ⁿ (3+2i/n)²·2/n"]
]);
addExamTopic("Antiderivatives and integral properties",[5,8,35],"Differentiate an antiderivative to check it. Reverse bounds change the sign and adjacent intervals add.",[
 ["Evaluate ∫(3x²+2)dx.","x³+2x+C","Integrate each term with the power rule.","3x³+2x+C","x³+2+C","6x+2+C"],
 ["If ∫ from 0 to 2 of f is 4, what is ∫ from 2 to 0 of f?","−4","Reversing the bounds negates the integral.","4","0","8"]
],[
 ["If ∫ from 0 to 4 of f is 6 and ∫ from 2 to 4 of f is 1, what is ∫ from 0 to 2 of 3f?","15","Subtract the last interval from the total to get 5, then multiply by 3.","21","5","−15"],
 ["Evaluate ∫ from −2 to −1 of (1/x+1/x²)dx.","ln(1/2)+1/2","An antiderivative is ln|x|−1/x. At −1 it is 1; at −2 it is ln 2+1/2. Subtract to get 1/2−ln 2.","ln 2+1/2","−ln 2−1/2","1/2"]
]);
addExamTopic("FTC and graph interpretation",[7,8,34,35],"For F(x)=∫ from a to x of f(t)dt, F′(x)=f(x) at continuity points. Signed area gives F values, and the sign of f gives increasing intervals.",[
 ["If G(x)=∫ from 1 to x of t²dt, what is G′(3)?","9","The FTC gives G′(x)=x², so G′(3)=9.","6","27","8/3"],
 ["If f is positive on (1,4), what does that imply for G(x)=∫ from 1 to x of f(t)dt?","G is increasing on (1,4).","G′(x)=f(x)>0 on that interval.","G is decreasing on (1,4).","G is constant on (1,4).","G must be concave up."]
],[
 ["Let f(t)=2t−1 and G(x)=∫ from 0 to x² of f(t)dt. Find G′(x).","2x(2x²−1)","Evaluate f at x², then multiply by the derivative of x².","2x²−1","4x−1","2x(2x−1)"],
 ["If f is differentiable and G(x)=∫ from 0 to x of f(t)dt, what determines where G is concave up?","f′(x)>0","G′=f and G″=f′. Positive f′ gives concavity up.","f(x)>0","f(x)<0","f′(x)<0"]
]);
addExamTopic("Inverse functions and restricted domains",[9,17],"An inverse reverses a one-to-one map. Its domain is the original range, and its derivative is the reciprocal slope at the corresponding input.",[
 ["If f is one to one and f(−3)=9, find f⁻¹(9).","−3","The inverse reverses the input and output.","3","9","−9"],
 ["For f(x)=x² on [0,3], give the inverse and its domain.","f⁻¹(x)=√x on [0,9]","The restricted function has range [0,9]. Solve y=x² for the nonnegative x.","f⁻¹(x)=−√x on [0,9]","f⁻¹(x)=√x on [0,3]","f⁻¹(x)=x² on [0,9]"]
],[
 ["For f(x)=√(x²+1) on [0,3], give f⁻¹ and its domain.","√(x²−1) on [1,√10]","The original range is [1,√10]. Solve y=√(x²+1) for the nonnegative x.","−√(x²−1) on [1,√10]","√(x²+1) on [0,3]","x²−1 on [1,√10]"],
 ["If f(2)=5 and f′(2)=4, find (f⁻¹)′(5).","1/4","Use the reciprocal of f′ at the original input 2.","4","1/5","1/2"]
]);
addExamTopic("Exponents, logarithms and scales",[10,11],"Use logarithm laws only on valid positive arguments. A change in a logarithmic scale corresponds to a ratio.",[
 ["Differentiate 2^(3x).","3 ln(2)·2^(3x)","Differentiate aᵘ as aᵘ ln(a)u′, with u′=3.","3·2^(3x)","ln(2)·2^(3x)","3·2ˣ"],
 ["If p=−log₁₀(c), solve for c.","c=10^(−p)","Negate p, then exponentiate in base 10.","c=−10ᵖ","c=10ᵖ","c=−p/10"]
],[
 ["Differentiate ln|x²−4| where defined.","2x/(x²−4)","The derivative of ln|u| is u′/u for u≠0. Here u′=2x.","1/(x²−4)","2x ln|x²−4|","2/(x²−4)"],
 ["Evaluate ∫ from 1 to e of 1/x dx.","1","An antiderivative is ln|x|. Evaluate ln e−ln 1.","e−1","e","0"]
]);
addExamTopic("Trig equations and identities",[12,14],"Find a reference angle, determine the quadrants, then list all solutions in the specified interval.",[
 ["Solve sin x=1/2 on [0,2π).","π/6 and 5π/6","The reference angle is π/6. Sine is positive in quadrants I and II.","π/6 and 7π/6","π/3 and 2π/3","5π/6 and 7π/6"],
 ["Simplify 1−cos²x.","sin²x","Rearrange sin²x+cos²x=1.","cos²x","tan²x","1"]
],[
 ["Solve cos(2x)=0 on [0,π).","π/4 and 3π/4","The angle 2x ranges over [0,2π). Cosine is zero at π/2 and 3π/2. Divide by 2.","π/2","π/4 and π/2","0 and π/2"],
 ["Evaluate cos(arcsin(1/4)).","√15/4","The principal arcsin angle has positive cosine. Use cos²θ=1−1/16=15/16.","−√15/4","1/4","√17/4"]
]);
addExamTopic("Sinusoidal models",[13],"Amplitude is half the range, the midline is the average of extrema, and period determines |B|=2π/T.",[
 ["For y=4cos(3t)+7, what are the amplitude and period?","4 and 2π/3","The amplitude is |4|. Divide 2π by 3 for the period.","7 and 3","4 and 3","3 and 2π/7"],
 ["A sinusoid has maximum 10 and minimum 2. What is its midline?","y=6","Average the extrema: (10+2)/2=6.","y=4","y=8","y=12"]
],[
 ["A sinusoid peaks at t=0, ranges from 15 to 20 and has period 3. Which model fits?","2.5cos(2πt/3)+17.5","Amplitude=(20−15)/2=2.5, midline=17.5 and B=2π/3. Cosine peaks at t=0.","5cos(3t)+15","2.5sin(2πt/3)+17.5","2.5cos(3t)+17.5"],
 ["For y=−3sin(2t)+1, what is the range?","[−2,4]","Sine ranges from −1 to 1. Multiplying by −3 and adding 1 gives −2 to 4.","[−3,3]","[−4,2]","[1,4]"]
]);
addExamTopic("Inverse trigonometry and trig calculus",[14,15],"Respect principal ranges for inverse trig functions. Use chain and product rules when differentiating compositions.",[
 ["Evaluate arccos(−1/2).","2π/3","Arccos returns an angle in [0,π]. Cosine is −1/2 at 2π/3.","−π/3","π/3","5π/3"],
 ["Differentiate arctan x.","1/(1+x²)","The inverse tangent derivative is 1/(1+x²).","1/√(1−x²)","−1/(1+x²)","sec²x"]
],[
 ["Differentiate 2arcsin(x).","2/√(1−x²)","Multiply the derivative of arcsin x by 2.","−2/√(1−x²)","2/(1+x²)","1/√(1−x²)"],
 ["Differentiate x arctan x.","arctan x+x/(1+x²)","Use the product rule: 1·arctan x+x·1/(1+x²).","1/(1+x²)","arctan x+x","x/(1+x²)"]
]);
addExamTopic("Factorial and implicit tangent problems",[16],"Cancel factorials by expanding the larger factorial. For an implicit tangent, differentiate the relation and evaluate the slope at the point.",[
 ["Simplify (n+1)!/n! for n≥0.","n+1","Expand (n+1)!=(n+1)n! and cancel.","n","1/(n+1)","(n+1)²"],
 ["For x²+y²=25 at (3,4), find dy/dx.","−3/4","Differentiate to get 2x+2yy′=0. Substitute into y′=−x/y.","3/4","−4/3","4/3"]
],[
 ["Find the tangent to x²+4y²=8 at (2,1).","y−1=−(x−2)/2","Differentiate: 2x+8yy′=0. The slope at (2,1) is −1/2.","y−1=(x−2)/2","y−2=−(x−1)/2","y−1=−2(x−2)"],
 ["Simplify (n−2)!/n! for integer n≥2.","1/[n(n−1)]","Expand n!=n(n−1)(n−2)! and cancel the common factorial.","n(n−1)","1/(n−2)","1/n"]
]);
addExamTopic("Logarithmic differentiation",[17],"Take logarithms to differentiate variable powers or products. Differentiate the resulting equation and multiply by y.",[
 ["Differentiate xˣ for x>0.","xˣ(ln x+1)","Take ln y=x ln x. Differentiate to get y′/y=ln x+1.","xˣ ln x","x·xˣ⁻¹","xˣ⁺¹"],
 ["Differentiate ln|x²−1| where x≠±1.","2x/(x²−1)","Apply the chain rule to ln|u| with u=x²−1.","1/(x²−1)","2x ln|x²−1|","1/(2x)"]
],[
 ["Differentiate (x²+1)ˣ for x>0.","(x²+1)ˣ[ln(x²+1)+2x²/(x²+1)]","Take ln y=x ln(x²+1). Differentiate with the product and chain rules, then multiply by y.","(x²+1)ˣ ln(x²+1)","(x²+1)ˣ·2x/(x²+1)","x(x²+1)ˣ⁻¹"],
 ["Differentiate ln(x²√(x+1)) for x>0.","2/x+1/[2(x+1)]","Expand the logarithm as 2ln x+(1/2)ln(x+1), then differentiate.","2/x+1/(x+1)","1/x+1/[2(x+1)]","2x+√(x+1)"]
]);
addExamTopic("Continuity and discontinuity",[18,19,20],"At a point, compare the two one sided limits and the function value. Distinguish a hole from a jump or infinite behaviour.",[
 ["For f(x)=(x²−4)/(x−2) when x≠2, what value makes f continuous at 2?","4","Factor and cancel x−2 to get x+2 near 2. The limit is 4.","0","2","The limit does not exist."],
 ["If the left limit at a is 1 and the right limit is 3, classify the discontinuity.","Jump","Both one sided limits are finite and unequal.","Removable","Infinite","Continuous"]
],[
 ["Let f(x)=kx for x<2 and f(x)=x+4 for x≥2. Find k for continuity at 2.","3","The left limit is 2k. The right limit and f(2) are 6. Solve 2k=6.","2","4","6"],
 ["For f(x)=1/(x−1), what happens at x=1?","Infinite discontinuity","The one sided values are unbounded, so x=1 is a vertical asymptote.","Removable discontinuity","Jump discontinuity","Continuous"]
]);
addExamTopic("IVT and existence arguments",[20,29],"Check continuity on the closed interval and whether the target lies between endpoint values. The theorem gives existence, not uniqueness.",[
 ["What does IVT guarantee if f is continuous on [0,1], f(0)=−2 and f(1)=3?","At least one zero in (0,1).","Zero lies strictly between −2 and 3.","Exactly one zero.","A zero at 0.","A local maximum in (0,1)."],
 ["Can IVT alone guarantee a zero when f is continuous on [0,1] and f(0)=f(1)=2?","No","Zero is not between the endpoint values. A zero is possible but not guaranteed.","Yes","Only if f is linear","The function has no zero"]
],[
 ["Which interval establishes a root of x³−x−1=0 by a sign change?","[1,2]","The polynomial is continuous. Its values are −1 and 5 at 1 and 2.","[0,1]","[2,3]","[−2,−1]"],
 ["What extra condition is needed for IVT on [1,2] to prove f(x)=0 has a solution?","0 lies between f(1) and f(2).","Continuity is assumed. The target must lie between the endpoint values.","f′(1)=0","f(1)=f(2)","f is increasing everywhere."]
]);
addExamTopic("Limits and asymptotes",[21,22,24],"For rational expressions compare leading powers. For radicals at negative infinity use √(x²)=|x|.",[
 ["Evaluate lim x→∞ (3x²+1)/(2x²+5).","3/2","Divide numerator and denominator by x².","0","2/3","∞"],
 ["Find the vertical asymptote of 1/(x−3).","x=3","The denominator tends to zero while the numerator stays nonzero.","x=−3","y=3","y=0"]
],[
 ["Evaluate lim x→−∞ √(x²+4)/x.","−1","Factor |x| from the root. For x<0, |x|=−x, so the quotient tends to −1.","1","0","∞"],
 ["Evaluate lim x→0 (√(1+x)−1)/x.","1/2","Multiply by the conjugate. The quotient becomes 1/(√(1+x)+1), which tends to 1/2.","0","1","2"]
]);
addExamTopic("L’Hospital and indeterminate forms",[22,23],"Check for 0/0 or ∞/∞ before applying L’Hospital. Rewrite products and powers first when needed.",[
 ["Evaluate lim x→0 (e^(2x)−1)/x.","2","The form is 0/0. Differentiate numerator and denominator to get 2e^(2x).","0","1","4"],
 ["Evaluate lim x→0⁺ x ln x.","0","Rewrite ln x/(1/x). L’Hospital gives −x, which tends to 0.","−∞","1","∞"]
],[
 ["Evaluate lim x→0 (eˣ−1−x)/x².","1/2","Apply L’Hospital twice to obtain eˣ/2, then substitute 0.","1","0","2"],
 ["Evaluate lim x→0⁺ (1−x)^(1/x).","e⁻¹","Take ln: ln(1−x)/x tends to −1. Exponentiate the limit.","1","0","e"]
]);
addExamTopic("Critical numbers and sign charts",[24,25,26],"Split the domain at zeros and undefined points of the derivative. Use the sign of f′ to find increasing intervals and local extrema.",[
 ["For f(x)=x³−3x, where are the critical numbers?","−1 and 1","Set f′=3x²−3=0, so x²=1.","0 only","−3 and 3","−1, 0 and 1"],
 ["For f(x)=x², what happens at x=0?","Local minimum","The derivative 2x changes from negative to positive.","Local maximum","Inflection with no extremum","No critical number"]
],[
 ["For f(x)=x^(2/3) using the real cube root, what happens at x=0?","Local minimum","The function is nonnegative and equals zero at 0. Its derivative is undefined at 0, so 0 is critical.","Local maximum","No critical number","A horizontal tangent"],
 ["If f′ is positive on (−∞,−2), negative on (−2,1), and positive on (1,∞), what are the extrema?","Local maximum at −2 and local minimum at 1","A + to − change gives a maximum. A − to + change gives a minimum.","Local minimum at −2 and local maximum at 1","Both are local maxima","Neither is an extremum"]
]);
addExamTopic("Concavity and inflection",[26,27,28],"Use the sign of f″ to identify concavity. An inflection point requires a change in concavity at a point of the graph.",[
 ["For f(x)=x³, where is the graph concave down?","(−∞,0)","The second derivative is 6x, which is negative for x<0.","(0,∞)","All real x","Nowhere"],
 ["Does f(x)=x⁴ have an inflection at x=0?","No","f″=12x² is positive on both sides of 0, so concavity does not change.","Yes, because f″(0)=0","Yes, because f′(0)=0","No, because f″(0) is undefined"]
],[
 ["For f(x)=x³−3x², find the x-coordinate of the inflection point.","1","f″=6x−6 changes from negative to positive at x=1.","−1","0","2"],
 ["For f(x)=x³−3x, what is the local maximum point?","(−1,2)","f′=3(x²−1) changes from + to − at −1. f(−1)=2.","(1,−2)","(−1,−2)","(0,0)"]
]);
addExamTopic("Curve sketching and asymptotes",[24,27,28],"Combine domain, intercepts, asymptotes, critical points and concavity. Check each statement against the function.",[
 ["For f(x)=1/(x−2)+3, identify the asymptotes.","x=2 and y=3","The denominator vanishes at 2. At either infinity the fraction tends to zero.","x=3 and y=2","x=2 only","y=3 only"],
 ["For f(x)=x²−4, what are the x-intercepts?","−2 and 2","Solve x²−4=0 by factoring.","0 and 4","−4 and 4","0 only"]
],[
 ["For f(x)=(x−2)eˣ, what is the horizontal asymptote as x→−∞?","y=0","The exponential tends to zero faster than the linear factor grows in magnitude. The product tends to zero.","y=−2","y=2","There is no horizontal asymptote"],
 ["For f(x)=(x−2)eˣ, where is the local minimum?","x=1","f′=(x−1)eˣ. Since eˣ>0, f′ changes from negative to positive at 1.","x=0","x=2","There is no local minimum"]
]);
addExamTopic("Absolute extrema on intervals",[29],"For a continuous function on a closed interval, compare values at endpoints and interior critical numbers.",[
 ["Find the absolute minimum of f(x)=x²−2x on [0,3].","−1","The critical number is 1. Compare f(0)=0, f(1)=−1 and f(3)=3.","0","1","3"],
 ["Does f(x)=x on (0,1) attain an absolute maximum?","No","Values approach 1 but x=1 is not in the domain.","Yes, at 1","Yes, at 0","Yes, at 1/2"]
],[
 ["Find the absolute maximum of f(x)=x³−3x on [−2,2].","2","Check endpoints and x=±1. The values are −2, 2, −2 and 2 respectively.","−2","1","6"],
 ["For f(x)=|x−1| on [0,3], find the absolute minimum.","0","Check endpoints and the nondifferentiable critical number 1. The value there is 0.","1","2","3"]
]);
addExamTopic("Optimization with constraints",[30],"Define the objective and constraint, express the objective in one variable, then justify the optimum on the feasible domain.",[
 ["A rectangle has perimeter 12. What dimensions maximize area?","3 by 3","With sides x and 6−x, A=x(6−x). A′=6−2x=0 at x=3 and A″=−2.","2 by 4","1 by 5","6 by 6"],
 ["A rectangle has area 9. What is the minimum perimeter?","12","P=2x+18/x for x>0. P′=2−18/x²=0 at x=3, giving P=12.","6","9","18"]
],[
 ["A rectangle of area 12 has a divider parallel to a side of length x. What total fencing expression applies?","3x+24/x","The three x-length fences and two sides of length 12/x total 3x+24/x.","2x+12/x","3x+12/x","2x+24/x"],
 ["For F(x)=3x+24/x with x>0, which x minimizes F?","2√2","Set F′=3−24/x²=0. Then x²=8, and the positive solution is 2√2. F″>0.","√8/2","4","8"]
]);
addExamTopic("Linear and binomial approximation",[2,3,31],"Use the tangent line near the centre. Factor a non-unit constant before applying the binomial approximation.",[
 ["Approximate √9.3 by linearizing √x at 9.","3.05","The slope at 9 is 1/6. Add 0.3/6 to 3.","3.3","3.15","2.95"],
 ["Approximate (1+x)³ near x=0 to first order.","1+3x","Use (1+u)ʳ≈1+ru with r=3.","1+x","3+3x","1+3x²"]
],[
 ["Find the first order approximation of (2−x)³ at x=0.","8−12x","Factor 2³(1−x/2)³. The first order term is 8(1−3x/2).","8+12x","2−3x","8−3x"],
 ["For f(x)=ln x, estimate f(2.1) using the tangent at 2.","ln 2+0.05","The derivative at 2 is 1/2. Multiply by 0.1 and add to ln 2.","ln 2+0.1","ln 2+0.2","ln 2−0.05"]
]);
addExamTopic("Quadratic approximation and error bounds",[31,32],"A quadratic approximation includes f″(a)(x−a)²/2. A linear error bound is M|x−a|²/2 when |f″|≤M throughout the interval.",[
 ["Find the quadratic Taylor polynomial of eˣ at 0.","1+x+x²/2","At 0, the value and first two derivatives are all 1.","1+x+x²","x+x²/2","1+x²/2"],
 ["If |f″|≤4 between 0 and 0.1, what is the linear error bound?","0.02","Use M|x−a|²/2=4·0.1²/2.","0.04","0.2","0.01"]
],[
 ["Find the quadratic Taylor polynomial of (1+x)^(1/3) at 0.","1+x/3−x²/9","The first two derivatives at 0 are 1/3 and −2/9. Divide the second derivative by 2.","1+x/3+x²/9","1+3x−3x²","1+x/3−2x²/9"],
 ["For f(x)=ln x on [2,2.1], use |f″|≤1/4. What linear error bound follows?","0.00125","M=1/4 and |x−a|=0.1. Compute (1/4)·0.1²/2.","0.025","0.0125","0.00025"]
]);
addExamTopic("Substitution with bounds and identities",[15,33,34],"Choose an inner expression with a matching differential. For a definite integral, transform the bounds or substitute back before evaluating.",[
 ["Evaluate ∫2x(x²+1)³dx.","(x²+1)⁴/4+C","Set u=x²+1 and du=2x dx. Integrate u³.","(x²+1)³+C","2(x²+1)⁴+C","(x²+1)⁴/8+C"],
 ["Evaluate ∫cos(4x)dx.","sin(4x)/4+C","Differentiate sin(4x) to get 4cos(4x), so divide by 4.","4sin(4x)+C","−sin(4x)/4+C","cos(4x)/4+C"]
],[
 ["Evaluate ∫ from 1 to e of 1/[x(1+ln x)] dx.","ln 2","Let u=1+ln x. The bounds become 1 and 2, and ∫du/u=ln 2.","1","2","e−1"],
 ["Evaluate ∫ from 0 to 1 of 2x(x²+1)²dx.","7/3","Set u=x²+1. The integral from 1 to 2 of u²du is (8−1)/3.","8/3","2","7/2"]
]);
addExamTopic("Sigma notation and integral limits",[34,35],"Use summation formulas to turn finite sums into closed expressions. A Riemann sum limit can identify a definite integral.",[
 ["Expand ∑ from i=1 to 3 of (2i+1).","3+5+7","Substitute i=1,2,3 into 2i+1.","2+4+6","1+3+5","3+5+7+9"],
 ["Evaluate ∑ from i=1 to n of 1/n.","1","There are n terms of size 1/n.","n","1/n","n²"]
],[
 ["Evaluate lim as n→∞ of ∑ from i=1 to n of 2i/n².","1","Use ∑i=n(n+1)/2. The sum is (n+1)/n→1.","2","0","∞"],
 ["For ∫ from 1 to 3 of x²dx, which is the right sum with n equal pieces?","∑ᵢ₌₁ⁿ (1+2i/n)²·2/n","The width is 2/n and the right endpoint is 1+2i/n.","∑ᵢ₌₁ⁿ (2i/n)²/n","∑ᵢ₌₁ⁿ (3+2i/n)²·2/n","∑ᵢ₌₁ⁿ (1+i/n)²/n"]
]);
addExamTopic("Area between curves and slice choice",[35,36],"Find intersections and choose a slice direction. Geometric area is nonnegative, so split where the boundary order changes.",[
 ["Find the area between y=x and y=x² on [0,1].","1/6","The upper curve is x. Integrate x−x² to get 1/2−1/3=1/6.","1/3","1/2","−1/6"],
 ["For horizontal slices, what expression gives the width?","x_right−x_left","A horizontal segment runs from the left x-value to the right x-value.","y_top−y_bottom","x_left−x_right","y_right−y_left"]
],[
 ["Find the area enclosed by x=y² and x=2−y².","8/3","Intersections occur at y=±1. Integrate (2−y²)−y² from −1 to 1 to get 8/3.","4/3","2","16/3"],
 ["For y=2−x² and y=−x on [−1,2], which integral gives the area?","∫ from −1 to 2 of (2−x²+x)dx","The curves meet at −1 and 2. The parabola is above the line between them.","∫ from −1 to 2 of (2−x²−x)dx","∫ from 0 to 2 of (2−x²+x)dx","∫ from −1 to 2 of (−2+x²−x)dx"]
]);
addExamTopic("Accumulation from a graph",[20,21,22],"For G(x)=∫₀ˣ f(t)dt, signed areas give G(x), G′(x)=f(x), and G is concave up where f increases.",[
 ["The graph of f joins (0,0), (2,2), (4,0), (6,−2) by straight segments. If G(x)=∫₀ˣ f(t)dt, find G(4).","4","The two triangles above the axis each have area 2. Add them.","2","−4","6"],
 ["The graph of f joins (0,0), (2,2), (4,0), (6,−2) by straight segments. Where is G(x)=∫₀ˣ f(t)dt increasing?","(0,4)","G′=f. The graph is above the axis between 0 and 4.","(4,6)","(0,6)","(2,4)"]
],[
 ["The graph of f joins (0,0), (2,2), (4,0), (6,−2) by straight segments. Find G(6) for G(x)=∫₀ˣ f(t)dt.","2","Add signed triangle areas 2+2−2=2.","6","4","−2"],
 ["The graph of f joins (0,0), (2,2), (4,0), (6,−2) by straight segments. Where is G(x)=∫₀ˣ f(t)dt concave down?","(2,6)","G′=f decreases throughout (2,6), so G is concave down there.","(0,2)","(0,4)","(4,6)"]
]);
addExamTopic("Implicit tangent lines",[16,17],"Differentiate both sides with respect to x, treating y as a function of x. Substitute the point before solving for the slope.",[
 ["Find the slope of x²+y²=25 at (3,4).","−3/4","Differentiate to get 2x+2yy′=0. Substitute (3,4).","3/4","−4/3","−3"],
 ["Find the tangent line to xy=6 at (2,3).","y−3=−(3/2)(x−2)","Differentiate xy=6 to get y+xy′=0. The slope is −3/2.","y−3=(3/2)(x−2)","y−2=−(2/3)(x−3)","y−3=−2(x−2)"]
],[
 ["For e^(xy)−y²=x, find y′ at (1,0).","1","Differentiate to obtain e^(xy)(y+xy′)−2yy′=1. Substitute (1,0).","0","−1","2"],
 ["For x²+y²=25, find y″ at (3,4).","−25/64","From y′=−x/y, differentiate to get y″=−(y²+x²)/y³=−25/64.","−3/4","−1/4","25/64"]
]);
addExamTopic("Inverse trigonometry and compositions",[12,13,16],"Use the principal ranges of inverse trig functions. Draw a right triangle or apply the chain rule to simplify a composition.",[
 ["Evaluate arcsin(1/2).","π/6","Sine of π/6 is 1/2, and π/6 is in the principal range of arcsin.","5π/6","π/3","−π/6"],
 ["Differentiate arcsin(2x), for |x|<1/2.","2/√(1−4x²)","The derivative of arcsin u is u′/√(1−u²).","1/√(1−4x²)","2/√(1−2x²)","−2/√(1−4x²)"]
],[
 ["For x>0, simplify cos(arctan x).","1/√(1+x²)","Use a triangle with opposite side x and adjacent side 1. Its hypotenuse is √(1+x²).","x/√(1+x²)","√(1+x²)","1/x"],
 ["Differentiate arctan(x²).","2x/(1+x⁴)","Apply the chain rule to arctan u with u=x².","1/(1+x⁴)","2x/(1+x²)","−2x/(1+x⁴)"]
]);
addExamTopic("Curve sketching from derivatives",[24,25,26],"Find intercepts and domain, then use f′ for increasing intervals and extrema and f″ for concavity. Check limits for asymptotes.",[
 ["For f(x)=(x−2)eˣ, where does f attain its minimum?","x=1","f′=(x−1)eˣ changes from negative to positive at 1.","x=−1","x=0","x=2"],
 ["For f(x)=(x−2)eˣ, where is the inflection point?","(0,−2)","f″=xeˣ changes sign at 0. Evaluate f(0)=−2.","(1,−e)","(2,0)","(0,0)"]
],[
 ["For f(x)=(x−2)eˣ, what horizontal asymptote occurs as x→−∞?","y=0","The exponential tends to zero faster than the linear factor grows in magnitude.","y=−2","y=1","There is none."],
 ["For f(x)=x³−3x, what are the local maximum and minimum points?","Maximum (−1,2), minimum (1,−2)","f′=3(x²−1) changes + to − at −1 and − to + at 1.","Maximum (1,−2), minimum (−1,2)","Maximum (0,0), no minimum","Both extrema occur at x=0."]
]);
addExamTopic("Riemann sums and bounds",[32,33,34],"For equal subintervals, Δx=(b−a)/n. Right endpoints are a+iΔx and left endpoints are a+(i−1)Δx.",[
 ["Find the right Riemann sum for f(x)=2x on [1,4] with n=3.","18","The width is 1 and right endpoints are 2,3,4. Add 4+6+8.","15","12","21"],
 ["For an increasing function, which sum underestimates its integral?","Left sum","Each left endpoint gives the minimum on its subinterval.","Right sum","Both sums overestimate","Both sums are always exact"]
],[
 ["Find the right Riemann sum for f(x)=x² on [0,2] with n=3.","112/27","Use Δx=2/3 and right endpoints 2/3, 4/3, 2. Multiply their squared sum by 2/3.","8/3","56/27","16/3"],
 ["Find the right sum for f(x)=2x on [1,4] with n=20.","15.45","The exact integral is 15. The right sum exceeds it by (4−1)²/20=0.45.","14.55","15","18"]
]);
addExamTopic("Limits with repeated differentiation",[29,30],"Check for 0/0 or ∞/∞ before applying L’Hôpital’s rule. Repeat only when the new quotient still has an indeterminate form.",[
 ["Evaluate lim as x→0 of (sin x−x)/x³.","−1/6","Apply L’Hôpital three times. The resulting limit is −cos(0)/6.","1/6","0","−1/3"],
 ["Evaluate lim as x→0 of (1−cos x)/x².","1/2","Differentiate twice to obtain cos x/2, then substitute 0.","1","0","−1/2"]
],[
 ["Evaluate lim as x→0 of (ln(1+x)−x)/x².","−1/2","Differentiate numerator and denominator twice. The resulting limit is −1/(2(1+x)²).","1/2","−1","0"],
 ["Evaluate lim as x→∞ of ln x/√x.","0","L’Hôpital gives (1/x)/(1/(2√x))=2/√x, which tends to zero.","1","∞","1/2"]
]);
// Lecture numbers follow the published lecture guide.
const examLectureMap=[
 [1],[1],[2,3,31],[3,5,6],[6,7,18,19],[4,34],[5,35],[5,8],[9,17],
 [10,11],[12],[13],[14,15],[16],[17],[18,19,20],[20],[21,24],[22,23],
 [24,25],[26],[27,28],[29],[30],[2,31,32],[32],[33,34],[34],[35,36],
 [5,8],[16,17],[14,15],[27,28],[4,34,35],[22,23]
];
// Keep practice labels and progress summaries consistent with the lecture guide.
const originalLectureMap=[
 [6,9,18,19],[9,17],[16,31,32],[2,3,31],[10,11],[17],[12,13],[14,15],
 [1,2,3,16,17],[16,17],[18,19,20],[20,29],[21,24],[22,23],[23],[24,25,26,29],
 [26,27,28],[29],[30],[33,34],[4,5,8,34,35],[35,36],[3],[3,6],
 [12,15,16],[8],[1,3,17],[12],[5,6],[6,7],[32]
];
if(originalLectureMap.length!==firstExamTopic)throw Error("Practice lecture map length mismatch");
originalLectureMap.forEach((ls,i)=>topics[i].lectures=ls.join(", "));
for(const k of Object.keys(supplementLinks))delete supplementLinks[k];
if(examLectureMap.length!==topics.length-firstExamTopic)throw Error("Lecture map length mismatch");
examLectureMap.forEach((ls,j)=>{
 const i=firstExamTopic+j;
 topics[i].lectures=ls.join(", ");
 for(const l of ls)(supplementLinks[l]??=[]).push(i);
});
