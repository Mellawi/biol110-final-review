// Worked solutions to the supplied practice finals. Questions are summarized.
const finalWalkthroughs=[
[
 [19,14,"Evaluate cos(arcsin(1/4)).",["Let θ=arcsin(1/4). Then sin θ=1/4 and θ lies in the principal arcsin range.","A right triangle has opposite side 1 and hypotenuse 4, so the adjacent side is √15.","Cosine is adjacent over hypotenuse."],"√15/4"],
 [20,6,"Solve y′=1/(1+x²), with y(1)=2.",["Integrate to get y=arctan x+C.","At x=1, 2=π/4+C, so C=2−π/4.","Differentiate the result to check the equation."],"y=arctan x+2−π/4"],
 [21,23,"Evaluate (a) lim as x→∞ of (3eˣ+2)/(5eˣ+1) and (b) lim as x→0⁺ of (1+2x)^(cot x).",["For (a), divide numerator and denominator by eˣ. The terms with e⁻ˣ tend to zero.","For (b), take the logarithm: ln(1+2x)/tan x. This is 0/0.","Differentiate top and bottom. The limit is 2. Exponentiate to recover the original limit."],"(a) 3/5; (b) e²"],
 [22,24,"Find the horizontal asymptotes of f(x)=√(x²+3)/(2x+1).",["Factor x² from the radical to get |x|√(1+3/x²).","For x→∞, divide by x and obtain 1/2.","For x→−∞, |x|/x=−1, giving −1/2."],"y=1/2 and y=−1/2"],
 [23,8,"Differentiate (a) 2arcsin x, (b) (sec x)ˣ, and (c) ∫ from 1 to eˣ of t² sin t dt.",["For (a), multiply the arcsin derivative by 2.","For (b), on intervals where sec x>0, take logs. Then ln y=x ln(sec x), so y′/y=ln(sec x)+x tan x.","For (c), the FTC evaluates the integrand at eˣ and multiplies by eˣ."],"(a) 2/√(1−x²); (b) (sec x)ˣ[ln(sec x)+x tan x]; (c) e^(3x)sin(eˣ)"],
 [24,33,"Evaluate (a) ∫(eˣ+1/x)dx, (b) ∫(x+1)/√x dx, and (c) ∫ from 2 to e of 1/[x(ln x)²]dx.",["For (a), integrate the terms separately. The integral of 1/x is ln|x|.","For (b), rewrite as x^(1/2)+x^(−1/2) and apply the power rule.","For (c), set u=ln x and du=dx/x. Integrate u^(−2) to get −1/u, then evaluate from ln 2 to 1."],"(a) eˣ+ln|x|+C; (b) 2x^(3/2)/3+2√x+C; (c) 1/ln 2−1"],
 [25,16,"For 1+x=sin(xy²), find dy/dx.",["Differentiate both sides. The right side becomes cos(xy²)(y²+2xy y′).","Divide by cos(xy²) where the derivative formula applies.","Subtract y² and divide by 2xy where it is nonzero."],"y′=[sec(xy²)−y²]/(2xy)"],
 [26,32,"Find the quadratic Taylor polynomial of arccos x at 0.",["Use P₂(x)=f(0)+f′(0)x+f″(0)x²/2.","Here f(0)=π/2 and f′(0)=−1.","Since f″(x)=−x/(1−x²)^(3/2), f″(0)=0."],"P₂(x)=π/2−x"],
 [27,20,"Use the IVT to show ln x=x−2 has a solution.",["Define g(x)=ln x−x+2. It is continuous for x>0.","Compute g(3)=ln 3−1>0 and g(4)=ln 4−2<0.","The IVT gives c in (3,4) with g(c)=0."],"A solution exists in (3,4)."],
 [28,30,"A rectangular garden has area 15 m² and one dividing fence of length x. Minimize total fencing.",["The other side has length 15/x. The total fence is 3x+2(15/x).","Differentiate: F′=3−30/x². For x>0, the only critical number is √10.","F′ is negative before √10 and positive after it. The total is 6√10 metres."],"x=√10 m; minimum fencing 6√10 m"],
 [29,7,"Solve (1/3)|x+2|>5.",["Multiply by 3 to get |x+2|>15.","This means x+2<−15 or x+2>15.","Subtract 2 in each inequality."],"x<−17 or x>13"],
 [30,35,"Set up a right Riemann sum for the area between y=2−x² and y=−x on [−1,2].",["The upper minus lower function is 2+x−x², nonnegative on this interval.","Use n equal pieces of width 3/n. The right endpoint is xᵢ=−1+3i/n.","Sum height times width and take n→∞."],"lim as n→∞ of ∑ᵢ₌₁ⁿ [2+xᵢ−xᵢ²]·3/n, xᵢ=−1+3i/n"],
 [31,32,"Bound the linearization error for the fourth root of 1.2, centered at 1.",["For f(x)=x^(1/4), f″(x)=−(3/16)x^(−7/4).","On [1,1.2], |f″|≤3/16.","The linear error bound is M(0.2)²/2."],"Error ≤3/800=0.00375"],
 [32,9,"Find the inverse of f(t)=√(t²+1) on [0,3], including its domain and range.",["Write x=√(t²+1), then square to get t²=x²−1.","Since t≥0, take the positive root.","The original range is [1,√10], which becomes the inverse domain."],"f⁻¹(x)=√(x²−1); domain [1,√10], range [0,3]"],
 [33,4,"Approximate ∫ from 1 to 4 of 2x dx using 20 right rectangles.",["The width is 3/20 and xᵢ=1+3i/20.","Compute ∑ᵢ₌₁²⁰ 2(1+3i/20)·3/20.","Use ∑i=210. The sum is 6+(18/400)·210=15.45."],"15.45"],
 [34,27,"Analyze f(x)=(x²−1)^(2/3) and sketch its graph.",["The domain is all real numbers. Intercepts are (−1,0), (1,0) and (0,1). Both ends tend to infinity, so there are no horizontal asymptotes.","For x≠±1, f′=4x/[3(x²−1)^(1/3)]. The derivative is zero at 0 and undefined at ±1, which are in the domain.","The function decreases on (−∞,−1) and (0,1), and increases on (−1,0) and (1,∞). Thus ±1 give minima and (0,1) is a local maximum.","For x≠±1, f″=4(x²−3)/[9(x²−1)^(4/3)]. Concavity is up for |x|>√3 and down for |x|<√3, split at ±1.","The inflection points are (±√3,2^(2/3)). At ±1 there are sharp minima with no change in concavity. Sketch symmetrically about the y-axis."],"Minima (±1,0); local maximum (0,1); inflections (±√3,2^(2/3))."]
],
[
 [19,16,"Find the tangent to e^(xy)−y²=x at (1,0).",["Differentiate to get e^(xy)(y+xy′)−2yy′=1.","At (1,0), this becomes y′=1.","Use point slope form through (1,0)."],"y=x−1"],
 [20,6,"Solve y′=sec²x with y(π/6)=1.",["Integrate sec²x to get y=tan x+C.","Use tan(π/6)=1/√3 to get C=1−1/√3.","The solution applies on the interval containing π/6 where tan is defined."],"y=tan x+1−1/√3"],
 [21,23,"Evaluate (a) lim as x→∞ of √(x³+1)/(2x²−x), (b) lim as x→0⁺ of sin x ln x, (c) lim as x→0⁺ of (1−x)^(1/x).",["For (a), divide by x². The numerator behaves like x^(3/2), so the ratio tends to zero.","For (b), write ln x/(1/sin x) or use sin x/x→1 and x ln x→0.","For (c), take logs. ln(1−x)/x→−1 by L’Hospital. Exponentiate."],"(a) 0; (b) 0; (c) e⁻¹"],
 [22,17,"Differentiate (a) x arccos(x+1), (b) ∫ from 0 to 3x+1 of cos(t²)dt, (c) x^(arctan x).",["For (a), apply the product rule and the arccos chain rule on the interior of its domain.","For (b), use the FTC and multiply by 3.","For (c), take logs for x>0. Differentiate ln y=(arctan x)ln x and multiply by y."],"(a) arccos(x+1)−x/√(1−(x+1)²); (b) 3cos((3x+1)²); (c) x^(arctan x)[ln x/(1+x²)+(arctan x)/x]"],
 [23,33,"Evaluate (a) ∫ from −2 to −1 of (1/x+1/x²)dx and (b) ∫ (x+1)/√(1−x²) dx.",["For (a), the antiderivative is ln|x|−1/x. Evaluate at −1 and −2 and subtract.","For (b), split into x/√(1−x²) and 1/√(1−x²).","The first term integrates to −√(1−x²); the second to arcsin x."],"(a) 1/2−ln 2; (b) −√(1−x²)+arcsin x+C"],
 [24,32,"Bound the error in the linear approximation to ln(2.1) centered at 2.",["For f(x)=ln x, |f″(x)|=1/x².","On [2,2.1], take M=1/4.","Compute M(0.1)²/2."],"Error ≤1/800=0.00125"],
 [25,13,"A cosine model has maximum 20 cm, minimum 15 cm and period 3 seconds. Find A, B, C in H(t)=A cos(Bt)+C.",["The amplitude is (20−15)/2=5/2.","The midline is (20+15)/2=35/2.","Use 2π/B=3. Choosing positive A and B gives one model."],"A=5/2, B=2π/3, C=35/2"],
 [26,27,"Analyze and sketch f(x)=(x−2)eˣ.",["The domain is all real numbers. The intercepts are (2,0) and (0,−2). As x→−∞, f→0; as x→∞, f→∞.","Since f′=(x−1)eˣ, f decreases before 1 and increases after 1. The minimum is (1,−e).","Since f″=xeˣ, f is concave down before 0 and up after 0. The inflection point is (0,−2).","Sketch with horizontal asymptote y=0 on the left, crossing at (2,0) and passing through the labelled points."],"Minimum (1,−e); inflection (0,−2); left asymptote y=0."],
 [27,32,"Find the quadratic Taylor polynomial of (1+x²)^(1/3) at 0.",["Use P₂(x)=f(0)+f′(0)x+f″(0)x²/2.","The value is 1 and f′(0)=0.","Differentiating twice gives f″(0)=2/3."],"P₂(x)=1+x²/3"],
 [28,15,"Derive the derivative of arcsec x using sec on (0,π/2).",["Let y=arcsec x, so sec y=x and x>1.","Differentiate: sec y tan y · y′=1.","On this range tan y>0, so tan y=√(x²−1). Divide by sec y tan y."],"y′=1/[x√(x²−1)] for x>1"],
 [29,19,"Classify the discontinuities of f(x)=2x−5 for x<2, x²−1 for 2<x<4, and 3x+3 for x>4.",["At 2 the left limit is −1 and the right limit is 3. They differ.","At 4 both one sided limits are 15, but f(4) is undefined.","Each formula is continuous on its open interval."],"Jump at 2; removable at 4."],
 [30,7,"Solve (1/4)|x−3|≤2.",["Multiply by 4 to obtain |x−3|≤8.","Write −8≤x−3≤8.","Add 3 throughout."],"−5≤x≤11"],
 [31,34,"Approximate the area between y=x²+1 and y=x on [−1,1] using four right rectangles.",["The height is x²+1−x. The width is 2/4=1/2.","The right endpoints are −1/2, 0, 1/2 and 1. The heights are 7/4, 1, 3/4 and 1.","Multiply the sum of heights by 1/2."],"9/4"],
 [32,20,"Use the IVT to show x²=eˣ has a solution.",["Let g(x)=x²−eˣ. It is continuous on [−1,0].","g(−1)=1−e⁻¹>0 and g(0)=−1<0.","The IVT gives a zero in (−1,0)."],"A solution exists in (−1,0)."],
 [33,29,"Find absolute extrema of f(x)=√(4+x²)/6+(3−x)/3 on [0,3].",["The function is continuous on the interval. Its derivative is x/[6√(4+x²)]−1/3.","For x≥0 the derivative is negative because x/√(4+x²)<1. There are no interior critical numbers.","Compare f(0)=4/3 and f(3)=√13/6."],"Maximum 4/3 at 0; minimum √13/6 at 3."],
 [34,33,"Find the total product when Q′(t)=t·2^(−t²) over 0≤t≤2.",["The amount produced is ∫ from 0 to 2 of t·2^(−t²)dt.","Set u=−t² ln 2, so du=−2t ln 2 dt.","The integral is (1−2⁻⁴)/(2 ln 2)."],"15/[32 ln 2] grams"]
]
];
finalWalkthroughs[0].unshift(
 [1,3,"Find the order of y″−y²y′=xy‴.",["Identify each derivative appearing in the equation.","The highest derivative is y‴. Powers of y do not change the order."],"Order 3"],
 [2,16,"Simplify (n−2)!/n! for n≥2.",["Expand n!=n(n−1)(n−2)!.","Cancel the common factorial."],"1/[n(n−1)]"],
 [3,14,"State the domain and range of arccos x.",["Cosine restricted to [0,π] takes every value in [−1,1] exactly once.","The inverse swaps domain and range."],"Domain [−1,1]; range [0,π]"],
 [4,11,"On a base-10 logarithmic scale, compare magnitudes 8 and 6.5.",["Subtract the magnitudes to get 1.5.","The intensity ratio is 10^1.5≈31.6. Choose the closest listed value."],"About 30 times"],
 [5,32,"Approximate (1+x^(3/4))⁴ for small |x^(3/4)|.",["Let u=x^(3/4).","Use (1+u)⁴≈1+4u."],"1+4x^(3/4)"],
 [6,17,"Take ln of y=x^(sin x)·2ˣ for x>0.",["Apply the product rule for logarithms.","Bring each exponent down as a factor."],"ln y=sin x·ln x+x ln 2"],
 [7,13,"For H(t)=4sin((2/3)t)+5, find the time between consecutive maxima.",["A sine wave repeats every 2π/|B|.","Here B=2/3, so the period is 3π."],"3π seconds"],
 [8,5,"If ∫ from 1 to 4 of f=4 and ∫ from 1 to 4 of g=−5, find ∫(2f−g) on the same interval.",["Use linearity of the definite integral.","Compute 2·4−(−5)."],"13"],
 [9,19,"Classify the discontinuity at −1 for f(x)=3x/(x+1) when x<−1 and cos(πx²) when x≥−1.",["As x approaches −1 from the left, 3x/(x+1) tends to +∞.","The right branch has value cos π=−1."],"Infinite discontinuity"],
 [10,7,"For x<0, simplify |x|.",["The input is negative.","By definition, |x|=−x for negative x."],"−x"],
 [11,3,"If u=ln x, find du.",["Differentiate to get du/dx=1/x.","Multiply by dx."],"du=dx/x"],
 [12,5,"Find the area under y=√x from 1 to 4.",["Integrate x^(1/2) to get (2/3)x^(3/2).","Evaluate (2/3)(8−1)."],"14/3"],
 [13,8,"For g(x)=∫ from 1 to x of f(t)dt, use the practice paper graph to find g(0).",["Reverse the bounds: g(0)=−∫ from 0 to 1 of f(t)dt.","The triangle from 0 to 1 has base 1 and height 1."],"−1/2"],
 [14,8,"For g(x)=∫ from 1 to x of f(t)dt, find g(1).",["Both bounds equal 1.","A definite integral over zero width is zero."],"0"],
 [15,8,"For g(x)=∫ from 1 to x of f(t)dt, find where g increases using the practice paper graph.",["The graph joins (0,0),(2,2),(3,2),(5,−2),(7,0).","Since g′=f, g increases where f is positive, from 0 to 4."],"[0,4]"],
 [16,6,"Solve y′=3ˣ.",["The derivative of 3ˣ is 3ˣ ln 3.","Divide by ln 3 to get an antiderivative."],"y=3ˣ/ln 3+C"],
 [17,34,"Evaluate lim as n→∞ of ∑ᵢ₌₁ⁿ 2i/n².",["Use ∑ᵢ₌₁ⁿ i=n(n+1)/2.","The sum is (n+1)/n, which tends to 1."],"1"],
 [18,20,"A continuous f on [0,3] has f(0)=2 and f(3)=10. Which statements are guaranteed?",["The IVT guarantees f(c)=2.5 for some c in (0,3).","The extreme value theorem guarantees an absolute maximum on the closed interval.","The endpoints do not determine an interior local maximum or the absolute minimum."],"A value 2.5 is attained and an absolute maximum exists."]
);
finalWalkthroughs[1].unshift(
 [1,3,"Find the order of y⁴+(y′)³−(y″)²=xy′.",["Find the highest derivative, y″.","Its square does not change the derivative order."],"Order 2"],
 [2,11,"Compare magnitudes 8.5 and 8 on a base-10 logarithmic scale.",["Subtract the magnitudes to get 0.5.","The ratio is 10^0.5≈3.16."],"About 3 times"],
 [3,16,"Simplify (n+1)!/n!.",["Expand (n+1)!=(n+1)n!.","Cancel n!."],"n+1"],
 [4,29,"If f is continuous on [2,6] and differentiable inside, with f′=0 only at 4, where can the absolute maximum occur?",["Check endpoints and interior critical numbers.","Without values or a sign chart, each of the three candidates remains possible."],"At 2, 4 or 6"],
 [5,34,"Expand ∑ from n=1 to 3 of (−1)ⁿxⁿ/n.",["Substitute n=1, 2 and 3.","The terms are −x, x²/2 and −x³/3."],"−x+x²/2−x³/3"],
 [6,14,"Evaluate arccos(−1/2).",["The principal range of arccos is [0,π].","The angle in that range with cosine −1/2 is 2π/3."],"2π/3"],
 [7,3,"If f′(2)=5, estimate f(2.3)−f(2) with a differential.",["The input change is 0.3.","Multiply by f′(2)=5."],"Approximately 1.5"],
 [8,32,"Approximate (2−x)³ for small x.",["Factor out 8 to get 8(1−x/2)³.","Use the binomial approximation 1+3u with u=−x/2."],"8(1−3x/2)"],
 [9,19,"Classify the discontinuity at 1 for ln x when x<1 and x²+x when x>1.",["The left limit is 0.","The right limit is 2. The finite limits differ."],"Jump discontinuity"],
 [10,19,"Classify the discontinuity at 0 for x²+1 when x≤0 and tan x when x>0.",["The left limit and value at zero are 1.","The right limit is 0."],"Jump discontinuity"],
 [11,5,"If ∫ from −1 to 4 of f=3 and ∫ from 2 to 4 of 2f=5, find ∫ from −1 to 2 of f.",["Divide the second integral by 2 to get 5/2.","Subtract from the first integral."],"1/2"],
 [12,9,"Find the domain and range of the inverse of f(x)=x³+x+1 restricted to [−1,2].",["Since f′=3x²+1>0, f is strictly increasing.","The endpoint values are f(−1)=−1 and f(2)=11.","Swap the domain and range."],"Domain [−1,11]; range [−1,2]"],
 [13,8,"For g(x)=∫ from 1 to x of f(t)dt, use the practice paper graph to find g(3).",["The graph joins (0,−2),(3,1),(5,−1),(7,1).","From 1 to 2 the signed triangle area is −1/2. From 2 to 3 it is 1/2."],"0"],
 [14,8,"For g(x)=∫ from 1 to x of f(t)dt, find g′(2) from the practice paper graph.",["The FTC gives g′(2)=f(2).","The first line segment crosses the axis at 2."],"0"],
 [15,8,"Find where g(x)=∫ from 1 to x of f(t)dt increases using the practice paper graph.",["The graph joins (0,−2),(3,1),(5,−1),(7,1).","The graph is positive from 2 to 4 and from 6 to 7.","Use g′=f."],"[2,4] and [6,7]"],
 [16,9,"For f(x)=x² on (−∞,0], evaluate f⁻¹(f(−3)).",["Compute f(−3)=9.","The inverse on the restricted interval is −√x.","Evaluate −√9."],"−3"],
 [17,11,"If pH=−log₁₀[H⁺] and pH=3.7, find [H⁺].",["Rearrange to log₁₀[H⁺]=−3.7.","Raise 10 to both sides."],"10^(−3.7) mol/L"],
 [18,4,"If f(r) is measured in newtons per centimetre, what units does ∫ from 0 to 3 of f(r)dr have?",["The differential dr has centimetre units.","Multiply N/cm by cm."],"Newtons"]
);
finalWalkthroughs.push(
[
 [13,17,"Differentiate (a) sec(3−x), (b) ∫ from 4 to 3x+eˣ of √(w+1)dw, and (c) (ln x)^(eˣ) for x>1.",["For (a), the inner derivative of 3−x is −1.","For (b), evaluate the integrand at 3x+eˣ and multiply by 3+eˣ.","For (c), take logs: ln y=eˣ ln(ln x). Differentiate and multiply by y."],"(a) −sec(3−x)tan(3−x); (b) (3+eˣ)√(3x+eˣ+1); (c) (ln x)^(eˣ)eˣ[ln(ln x)+1/(x ln x)]"],
 [14,33,"Evaluate (a) ∫(x+1/x+1/x²)dx and (b) ∫ from 0 to 1 of 1/(1+x²)dx.",["For (a), integrate each term. The last term is x⁻².","For (b), use arctan x and evaluate at 1 and 0."],"(a) x²/2+ln|x|−1/x+C; (b) π/4"],
 [15,6,"Solve y′=sec x tan x with y(3π/4)=1.",["Integrate to get y=sec x+C.","Since sec(3π/4)=−√2, the initial condition gives C=1+√2."],"y=sec x+1+√2"],
 [16,4,"Approximate ∫ from 0 to 2 of g(t)dt using four left rectangles. At t=0,0.5,1,1.5, the values are 1,1.2,0.8,1.4.",["The width is (2−0)/4=0.5.","Multiply the sum of the four left values by 0.5."],"2.2"],
 [17,31,"Use the tangent line at 0 for f(x)=(1+x)^(−1/4) to approximate f(0.01).",["Compute f(0)=1 and f′(0)=−1/4.","Evaluate L(0.01)=1−0.01/4."],"399/400=0.9975"],
 [18,14,"Evaluate cos(arctan(1/3)).",["Use a right triangle with opposite side 1 and adjacent side 3.","The hypotenuse is √10. Divide adjacent by hypotenuse."],"3/√10"],
 [19,7,"Solve |x²−1|≤1/2.",["Rewrite as −1/2≤x²−1≤1/2.","Add 1 to get 1/2≤x²≤3/2.","Take both the positive and negative square root intervals."],"[−√(3/2),−√(1/2)] ∪ [√(1/2),√(3/2)]"],
 [20,15,"Derive the derivative of arccos x using implicit differentiation.",["Let y=arccos x, so cos y=x.","Differentiate to obtain −sin y · y′=1.","On 0<y<π, sin y=√(1−x²)."],"y′=−1/√(1−x²) for −1<x<1"]
],
[
 [13,17,"Differentiate x ln(x²−1), ∫ from −3 to tan x of eᵗ/t dt, and x arcsin x.",["For the first, apply product and chain rules.","For the second, use the FTC and differentiate tan x.","For the third, apply the product rule and the arcsin derivative."],"(a) ln(x²−1)+2x²/(x²−1); (b) e^(tan x)sec²x/(tan x); (c) arcsin x+x/√(1−x²)"],
 [14,33,"Evaluate (a) ∫ from 0 to 2 of 3ᵗdt and (b) ∫ (x+2)²/x dx.",["For (a), integrate to 3ᵗ/ln 3 and evaluate the bounds.","For (b), expand the integrand to x+4+4/x."]," (a) 8/ln 3; (b) x²/2+4x+4ln|x|+C"],
 [15,11,"If D=10log₁₀(I/10⁻¹²), find I when D=95.",["Divide by 10 to get log₁₀(I/10⁻¹²)=9.5.","Exponentiate and multiply by 10⁻¹²."],"I=10^(−2.5) W/m²"],
 [16,12,"If sin θ=1/5 and π/2<θ<π, find cos θ.",["Use cos²θ=1−sin²θ=24/25.","Cosine is negative in quadrant II."],"−2√6/5"],
 [17,6,"Solve y′=2/√(1−x²) with y(1)=3.",["Integrate on −1<x<1 to get y=2arcsin x+C.","Use the continuous limit at x=1. Since arcsin 1=π/2, C=3−π."],"y=2arcsin x+3−π"],
 [18,7,"Solve 2|x−1|>5.",["Divide by 2 to get |x−1|>5/2.","Then x−1<−5/2 or x−1>5/2."],"x<−3/2 or x>7/2"],
 [19,4,"For f(x)=∫ from 2 to x of g(t)dt, approximate f(3) with two left rectangles. The values at 2 and 2.5 are −0.8 and 0.6.",["The width is (3−2)/2=0.5.","Use the two left values and multiply their sum by 0.5."],"−0.1"],
 [20,16,"Differentiate 1+x=sin(xy²) implicitly.",["Differentiate both sides to get 1=cos(xy²)(y²+2xy y′).","Solve for y′ where the denominator is nonzero."],"y′=[sec(xy²)−y²]/(2xy)"]
]
);
finalWalkthroughs.push([
 [13,17,"Differentiate (a) x² arccos x, (b) ∫ from 1 to ln x of sin(t)/t dt, and (c) (cos x)ˣ.",["For (a), apply product and chain rules.","For (b), apply the FTC and multiply by 1/x.","For (c), where cos x>0, take logs and differentiate x ln(cos x)."],"(a) 2x arccos x−x²/√(1−x²); (b) sin(ln x)/(x ln x); (c) (cos x)ˣ[ln(cos x)−x tan x]"],
 [14,33,"Evaluate (a) ∫ from 0 to π/6 of sec²x dx and (b) ∫ (x²+1)/√x dx.",["For (a), use tan x and evaluate at the bounds.","For (b), rewrite as x^(3/2)+x^(−1/2) and use the power rule."],"(a) 1/√3; (b) (2/5)x^(5/2)+2√x+C"],
 [15,6,"Solve y′=1/t with y(−1)=3.",["Integrate to get y=ln|t|+C.","At t=−1, ln 1=0, so C=3. Use the interval t<0."],"y=ln|t|+3"],
 [16,14,"Evaluate sec(arcsin(2/5)).",["Let θ=arcsin(2/5). Its cosine is positive.","Use cos θ=√(1−4/25)=√21/5. Take the reciprocal."],"5/√21"],
 [17,7,"Solve |4−x²|>3.",["Split into 4−x²>3 or 4−x²<−3.","The first gives x²<1. The second gives x²>7."],"(−∞,−√7) ∪ (−1,1) ∪ (√7,∞)"],
 [18,13,"A tide model is d(t)=10+A cos(πt/6), A>0. The high-to-low difference is 15 m. Find A, the period, and an inverse on the longest interval starting at 0.",["The range width is 2A=15, so A=7.5 m.","The period is 2π/(π/6)=12 hours.","Cosine decreases on [0,6]. Solve cos(πt/6)=(d−10)/7.5 for t.","The inverse gives hours since midnight on this decreasing interval."],"A=7.5 m; period 12 h; r=6 h; d⁻¹(u)=(6/π)arccos((u−10)/7.5), 2.5≤u≤17.5"],
 [19,4,"Approximate ∫ from 1 to 2 of g(t)dt by three left rectangles. The values at 1, 4/3 and 5/3 are 2, −1.2 and −0.4.",["The width is 1/3.","Multiply (2−1.2−0.4) by 1/3."],"2/15"],
 [20,16,"Differentiate e^(2x+3y)=ln(xy²) implicitly.",["Differentiate both sides: e^(2x+3y)(2+3y′)=1/x+2y′/y.","Collect the y′ terms and divide where the coefficient is nonzero."],"y′=[1/x−2e^(2x+3y)]/[3e^(2x+3y)−2/y]"]
]);
const paperNames=["Practice Final 1","Practice Final 2","Midterm F26 · Written","Practice Midterm · Written","Practice Midterm B · Written"];
let walkthroughSet=0;
function paperGraph(set){
 const points=set?[[0,-2],[3,1],[5,-1],[7,1]]:[[0,0],[2,2],[3,2],[5,-2],[7,0]];
 const X=x=>42+40*x,Y=y=>105-35*y;
 return `<svg viewBox="0 0 350 210" width="350" role="img" aria-label="Graph of f, with vertices ${points.map(p=>"("+p.join(",")+")").join(", ")}" style="max-width:100%;display:block;color:inherit">
 ${Array.from({length:8},(_,x)=>`<path d="M${X(x)} 21 V189" stroke="currentColor" opacity=".18"/><text x="${X(x)}" y="207" text-anchor="middle" font-size="11" fill="currentColor">${x}</text>`).join("")}
 ${[-2,-1,0,1,2].map(y=>`<path d="M35 ${Y(y)} H330" stroke="currentColor" opacity="${y===0?0.7:0.18}"/><text x="29" y="${Y(y)+4}" text-anchor="end" font-size="11" fill="currentColor">${y}</text>`).join("")}
 <path d="M42 21 V189" stroke="currentColor" opacity=".7"/>
 <polyline points="${points.map(([x,y])=>X(x)+","+Y(y)).join(" ")}" fill="none" stroke="#e46a48" stroke-width="3" stroke-linejoin="round"/>
 <text x="306" y="95" fill="currentColor" font-size="12">t</text><text x="46" y="16" fill="currentColor" font-size="12">f(t)</text></svg>`;
}
function walkthroughView(){
 return intro("Practice papers","Exam walkthroughs","Open a problem to compare your work with the solution.")+
 `<div class="card"><label>Paper</label><select id="walkthroughSet">${paperNames.map((name,i)=>`<option value="${i}" ${i===walkthroughSet?"selected":""}>${esc(name)}</option>`).join("")}</select></div>
 <div class="card">${finalWalkthroughs[walkthroughSet].map(([n,l,q,steps,a])=>`<details class="topic"><summary>Question ${n} · Lecture ${l}</summary><p class="question">${esc(q)}</p>${walkthroughSet<2&&n>=13&&n<=15?paperGraph(walkthroughSet):""}<details><summary>Show worked solution</summary><ol class="steps">${steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol><div class="solution">${esc(a)}</div></details></details>`).join("")}</div>`;
}
