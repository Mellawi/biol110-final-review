// Additional explanations and worked examples for each lecture.
// Each section contains a topic, explanation, and a worked example.
const courseNotes={
1:[
 ["Definition of a derivative","The difference quotient (f(a+h)−f(a))/h measures the average rate between two inputs. Taking h→0 gives the derivative if the limit exists. The equivalent x→a form uses (f(x)−f(a))/(x−a).","For f(x)=x² at a=2, expand the quotient to (4h+h²)/h=4+h. Its limit is 4."],
 ["Rules and rates","Use the product rule (uv)′=u′v+uv′ and the quotient rule (u/v)′=(u′v−uv′)/v². For a composition, multiply the outer derivative by the inner derivative.","For f(x)=x² cos x, differentiate each factor. The result is 2x cos x−x² sin x. If x is time, the derivative's units are output units per unit time."],
 ["When derivatives fail","A corner has unequal one sided slopes. A discontinuity prevents differentiability, and a vertical tangent can produce an unbounded difference quotient.","For |x| at 0, the left slope is −1 and the right slope is 1. They disagree, so the derivative does not exist there."]],
2:[
 ["Point slope form","A line through (a,f(a)) with slope m satisfies y−f(a)=m(x−a). For a tangent line, use m=f′(a).","For f(x)=x³ at a=2, f(2)=8 and f′(2)=12. The tangent line is y−8=12(x−2)."],
 ["Linear approximation","The tangent line L(x)=f(a)+f′(a)(x−a) approximates f(x) near a. Curvature can make the estimate less accurate farther from a.","For √9.2, choose f(x)=√x and a=9. Then f(9)=3 and f′(9)=1/6. Estimate 3+(0.2)/6=3.0333… ."]],
3:[
 ["Differentials and units","Set dx to a small input change and dy=f′(x)dx. The actual change Δy=f(x+dx)−f(x) can differ from dy. The units of dy are the units of y.","For y=t²+t, at t=3 and dt=0.1, dy=(2·3+1)·0.1=0.7. The exact change is 3.1²+3.1−12=0.71."],
 ["Differential equations","The order is the highest derivative appearing in the equation. To check a proposed solution, differentiate it as many times as needed and substitute into both sides.","For y=x³+C and y′=3x², differentiate y to obtain 3x². The equation holds for every constant C, so this is a family of solutions."]],
4:[
 ["Left and right sums","Divide [a,b] into n equal pieces of width Δx=(b−a)/n. A left sum uses the left endpoint of each piece. A right sum uses the right endpoint.","For f(x)=x² on [0,2] with n=2, Δx=1. The left sum is f(0)+f(1)=1; the right sum is f(1)+f(2)=5."],
 ["Net change","If F′ is a rate of change, integrating F′ over an interval gives the net change in F. Negative rates subtract from the accumulated amount.","For a rate r(t)=2t−1 on [0,2], the net change is ∫ from 0 to 2 of (2t−1)dt. Evaluate [t²−t] at the endpoints to get 2."]],
5:[
 ["FTC Part 2","If F′=f on [a,b], the definite integral equals F(b)−F(a). The endpoint subtraction is essential even if F has an arbitrary constant.","For ∫ from 1 to 3 of 2x dx, take F=x². Then F(3)−F(1)=9−1=8."],
 ["Antiderivatives and initial values","An indefinite integral represents a family of functions with the same derivative. Use an initial value to find the constant when solving y′=f(x).","For y′=3x² and y(1)=5, integrate to y=x³+C. Substitute x=1 to get C=4. The solution is y=x³+4."]],
6:[
 ["Piecewise functions","A piecewise function uses a different formula on each stated interval. To evaluate it, select the branch whose condition includes the input. At a boundary, check the inequality carefully.","If f(x)=x² for x<1 and 2x+1 for x≥1, then f(0)=0 and f(1)=3. The left limit at 1 is 1 while the right limit is 3."],
 ["Absolute value and roots","The identity √(x²)=|x| holds for real x. Absolute value is nonnegative and measures distance from zero. Write |u| as u when u≥0 and −u when u<0.","For √((x−2)²), use |x−2|. When x<2, this equals 2−x. When x≥2, it equals x−2."]],
7:[
 ["Absolute value inequalities","For c>0, |x−a|<c means the distance from a is less than c. This becomes a−c<x<a+c. For |x−a|>c, use the two outside intervals.","Solve |x−3|≤2. Rewrite as −2≤x−3≤2 and add 3. The solution is [1,5]."],
 ["Derivative of absolute value","Where u(x) is nonzero, differentiate |u| using its sign. At a zero, check one sided derivatives because the formula may fail there.","For |x²−1|, split at −1 and 1. Outside those points the derivative is 2x when |x|>1 and −2x when |x|<1."]],
8:[
 ["Composition with an integral","Define F(x)=∫ from a to x of f(t)dt. The FTC gives F′(x)=f(x) when f is continuous. For a bound g(x), compose with F and use the chain rule.","For H(x)=∫ from 1 to x³ of t²dt, evaluate the integrand at x³ to get x⁶. Multiply by 3x² to get H′=3x⁸."],
 ["Two moving bounds","If both endpoints depend on x, subtract the contribution from the lower endpoint. Each endpoint also contributes its derivative.","For H(x)=∫ from x to 2x of t dt, the derivative is (2x)·2−x·1=3x."]],
9:[
 ["Finding an inverse","An inverse exchanges inputs and outputs. It exists as a function on the range when the original function is one to one. Restrict the domain if necessary.","For f(x)=3x+2, write y=3x+2. Swap x and y and solve x=3y+2 to get f⁻¹(x)=(x−2)/3."],
 ["Evaluating without a formula","The identities f⁻¹(f(x))=x and f(f⁻¹(y))=y hold on the corresponding domains. To evaluate f⁻¹(b), find the input that produces b.","If f(4)=7 and f is one to one, then f⁻¹(7)=4. The range of f becomes the domain of f⁻¹."]],
10:[
 ["Exponential functions","For a>0, aˣ is defined for all real x. Its derivative is aˣ ln a. The special base e has derivative eˣ.","For f(x)=2^(3x), write it as e^(3x ln 2). Differentiate to get 3 ln(2)·2^(3x)."],
 ["Logarithms as inverses","The equation log base a of x = y means aʸ=x. For positive inputs, logarithms convert products to sums and powers to factors.","Solve ln(x)+ln(3)=ln(12). Combine to ln(3x)=ln(12), so 3x=12 and x=4."]],
11:[
 ["Natural logarithm","For x>0, ln x can be represented by ∫ from 1 to x of 1/t dt. The FTC gives its derivative 1/x. For x≠0, an antiderivative of 1/x is ln|x|+C.","Differentiate ln|3x| for x≠0. The chain rule gives 3/(3x)=1/x."],
 ["Logarithmic scales","A difference of d on a base-b logarithmic scale represents a ratio bᵈ in the original quantity. Keep track of the base and the units of the scale.","If two base-10 logarithmic readings differ by 2, their original quantities have ratio 10²=100."]],
12:[
 ["Unit circle","In radians, a full turn is 2π. The unit circle coordinates are (cos θ,sin θ). Tangent is their ratio sin θ/cos θ when cosine is nonzero.","At θ=7π/6, the reference angle is π/6 in quadrant III. Sine is −1/2 and cosine is −√3/2, so tangent is 1/√3."],
 ["Identities and equations","The identity sin²θ+cos²θ=1 follows from the unit circle. When solving a trig equation, find all angles in the requested interval, including the correct quadrants.","For sin θ=1/2 on [0,2π), the reference angle is π/6. Sine is positive in quadrants I and II, giving π/6 and 5π/6."]],
13:[
 ["Reading a sinusoid","For y=A sin(B(x−C))+D, the amplitude is |A|, period is 2π/|B|, horizontal shift is C and midline is D. Cosine uses the same parameters.","For y=3sin(2(x−1))+4, the amplitude is 3, period π, shift right 1 and midline 4. The maximum is 7 and minimum is 1."],
 ["Building a model","Use half the difference of maximum and minimum for amplitude. Their average gives the midline. Use the time between peaks for the period.","If a tide ranges from 2 to 8 and repeats every 12 hours, amplitude=3, midline=5 and B=π/6. If a peak occurs at t=0, one model is 3cos(πt/6)+5."]],
14:[
 ["Principal intervals","Inverse trig functions require restricted domains because trig functions repeat. Arcsin returns angles in [−π/2,π/2], arccos in [0,π] and arctan in (−π/2,π/2).","For arccos(−1/2), find the angle in [0,π] with cosine −1/2. It is 2π/3."],
 ["Compositions","An inverse cancels the corresponding trig function only on its principal interval. For other angles, determine the trig value first and then choose the principal output.","For arcsin(sin(5π/6)), first compute sin(5π/6)=1/2. The principal arcsin value is π/6."]],
15:[
 ["Inverse trig derivatives","The derivatives of arcsin u, arccos u and arctan u are u′/√(1−u²), −u′/√(1−u²) and u′/(1+u²), respectively, on their differentiability domains.","For arctan(3x), set u=3x. Then u′=3 and the derivative is 3/(1+9x²)."],
 ["Trig antiderivatives","Reverse the derivative formulas to integrate basic trig functions. For a constant inner slope, divide by that slope when it is nonzero.","Since d(sin(4x))/dx=4cos(4x), ∫cos(4x)dx=sin(4x)/4+C."]],
16:[
 ["Factorials","For a nonnegative integer n, n! is the product of positive integers through n, with 0!=1. Cancel factorials by expanding the larger one.","For 8!/6!, expand 8!=8·7·6!. Cancel 6! to get 56."],
 ["Implicit tangent lines","Differentiate both sides of a relation with respect to x, treating y as a function of x. Solve for y′ and evaluate it at the point before writing the tangent line.","For x²+y²=5 at (1,2), y′=−x/y=−1/2. The tangent line is y−2=−(x−1)/2."]],
17:[
 ["Derivative of an inverse","If f(a)=b and f′(a)≠0, then (f⁻¹)′(b)=1/f′(a). Find the corresponding original input a before differentiating.","For f(x)=x³+1, f(2)=9 and f′(2)=12. Thus (f⁻¹)′(9)=1/12."],
 ["Logarithmic differentiation","For y=u(x)^v(x) with u>0, take ln on both sides. Differentiate ln y=v ln u using the product rule, then multiply by y.","For y=xˣ with x>0, ln y=x ln x. Then y′/y=ln x+1, so y′=xˣ(ln x+1)."]],
 18:[
 ["One sided limits","A left limit uses inputs smaller than the target. A right limit uses larger inputs. A two sided limit exists when both agree.","For f(x)=x+1 when x<2 and f(x)=2x when x≥2, the left limit is 3 and the right limit is 4. The two sided limit does not exist."],
 ["Algebraic limits","If direct substitution gives 0/0, factor or rationalize when possible. Cancellation is valid near the point even when the original function is undefined at it.","For lim x→3 (x²−9)/(x−3), factor to (x−3)(x+3). Cancel for x≠3, then substitute to get 6."]],
 19:[
 ["Continuity at a point","Check three conditions at a. The value f(a) must exist, the limit must exist, and the two must agree. A mismatch can occur even when both are finite.","For f(x)=(x²−1)/(x−1) except f(1)=2, the limit at 1 is 2. Since f(1)=2, the function is continuous there."],
 ["Intervals of continuity","Polynomials are continuous on the real line. Rational functions are continuous wherever their denominators are nonzero. For roots and logs, check the domain first.","For f(x)=ln(x−2)/(x−3), require x>2 and x≠3. It is continuous on (2,3) and (3,∞)."]],
 20:[
 ["Intermediate values","If f is continuous on [a,b], every value between f(a) and f(b) is attained. To prove a root exists, check that zero lies between the endpoint values.","For f(x)=x²−2 on [1,2], f(1)=−1 and f(2)=2. Continuity and the sign change imply a root in (1,2)."],
 ["Classifying discontinuities","A removable hole has a finite common limit that differs from or lacks the function value. A jump has different finite one sided limits. An infinite discontinuity has unbounded behaviour.","For f(x)=1/(x−2), the one sided limits at 2 are unbounded. This is an infinite discontinuity."]],
 21:[
 ["Rational functions at infinity","Compare degrees in a rational function. A smaller numerator degree gives limit zero. Equal degrees give the ratio of leading coefficients. A larger numerator degree needs further analysis.","For (5x²+1)/(2x²−3), divide by x². As x→∞, the terms containing 1/x² vanish and the limit is 5/2."],
 ["Indeterminate forms","Expressions such as 0/0 and ∞/∞ do not determine a limit by themselves. The rates of the numerator and denominator matter.","Both x/x and x²/x tend to 1 and 0 respectively as x→0, despite having the form 0/0. Simplify each before evaluating."]],
 22:[
 ["Factoring and conjugates","For a radical difference, multiply by its conjugate to remove the difference of squares. For polynomial ratios, factor and cancel common factors near the target.","For lim x→0 (√(1+x)−1)/x, multiply by (√(1+x)+1)/(√(1+x)+1). Cancel x to get 1/(√(1+x)+1), which tends to 1/2."],
 ["L’Hospital’s rule","For suitable differentiable numerator and denominator with form 0/0 or ∞/∞, evaluate the limit of their derivative ratio. Check the form again before repeating the rule.","For lim x→0 (e^(3x)−1)/x, the form is 0/0. Differentiate top and bottom to get 3e^(3x)/1, then substitute to get 3."]],
 23:[
 ["Products and differences","For 0·∞, rewrite one factor in the denominator. For ∞−∞, combine terms or rationalize to obtain a form you can evaluate.","For x ln x as x→0⁺, write ln x/(1/x). L’Hospital gives (1/x)/(−1/x²)=−x, which tends to 0."],
 ["Indeterminate powers","For a positive base and a form such as 1^∞, set y to the expression and take ln y. Evaluate the logarithm's limit, then exponentiate.","For (1+3/x)^x as x→∞, ln y=x ln(1+3/x)→3. Thus y→e³."]],
 24:[
 ["Horizontal and vertical asymptotes","A finite limit as x→∞ or −∞ gives a horizontal asymptote in that direction. A vertical asymptote occurs at a finite input if a one sided limit is infinite.","For f(x)=(2x+1)/(x−3), x=3 is a vertical asymptote. Dividing by x gives limit 2 at either infinity, so y=2 is horizontal."],
 ["Increasing and decreasing","The sign of f′ on an interval tells whether f increases or decreases there. Split the domain at critical numbers and excluded points before testing signs.","For f(x)=x²−4x, f′=2x−4. It is negative for x<2 and positive for x>2, so f decreases then increases."]],
 25:[
 ["Critical numbers","A critical number is an input in the domain where the derivative is zero or undefined. Such numbers are candidates for local extrema.","For f(x)=x³−3x, f′=3x²−3 vanishes at −1 and 1. These split the line into three intervals for a sign test."],
 ["First derivative test","A positive to negative change in f′ gives a local maximum. A negative to positive change gives a local minimum. No sign change means neither by this test.","For x³−3x, f′ has signs +, −, + across −1 and 1. Thus x=−1 is a local maximum and x=1 is a local minimum."]],
 26:[
 ["Concavity","The second derivative measures how the first derivative changes. Where f″>0 the graph is concave up, and where f″<0 it is concave down.","For f(x)=x³−3x², f″=6x−6. It is negative below 1 and positive above 1, so concavity changes at 1."],
 ["Inflection points","An inflection point is on the graph where concavity changes. Solve f″=0 and examine undefined points as candidates, then test the intervals.","For f(x)=x⁴, f″=12x² vanishes at 0 but is positive on both sides. There is no inflection at 0."]],
 27:[
 ["Curve sketching procedure","Start with the domain and intercepts. Find asymptotes, critical numbers, intervals of increase or decrease, and concavity. Combine these facts in a sketch.","For f(x)=1/x, exclude 0. Both asymptotes are coordinate axes. Since f′=−1/x², the graph decreases on each side of 0."],
 ["Sign charts","Mark zeros and undefined inputs on a number line. Test one value in each interval where the derivative is continuous and nonzero. Record the sign before interpreting the graph.","For f′(x)=(x−1)(x+2), the signs on (−∞,−2), (−2,1), (1,∞) are +, −, +. The function has a local maximum at −2 and minimum at 1."]],
 28:[
 ["Combining graph facts","A sketch must satisfy all given conditions at once. Mark intercepts, asymptotes, extrema and inflection points, then connect intervals using slope and concavity.","For f(x)=x³−3x, mark critical numbers −1 and 1. The first derivative signs are +, −, + and f″=6x changes sign at 0."],
 ["Checking a proposed sketch","Compare the drawn behaviour to the domain, limits and derivative signs. A graph can have a horizontal tangent without turning around.","For f(x)=x³, f′(0)=0, but f′ is positive on both sides of 0. The graph has a horizontal tangent and an inflection there."]],
 29:[
 ["Extreme value theorem","A continuous function on a closed bounded interval attains an absolute maximum and minimum. On an open interval this guarantee does not apply.","For f(x)=x on (0,1), no point attains the upper bound 1. On [0,1], the maximum is f(1)=1."],
 ["Closed interval method","Find all interior critical numbers and evaluate the function at them and at both endpoints. Compare the resulting values.","For f(x)=x²−2x on [0,3], f′=2x−2 gives x=1. Values at 0, 1 and 3 are 0, −1 and 3, so the minimum is −1 and maximum is 3."]],
 30:[
 ["Setting up an objective","Identify what is being maximized or minimized. Use the constraint to express it in one variable and determine the feasible domain. Differentiate, then check candidates and boundaries.","For a rectangle with perimeter 20, the sides are x and 10−x. A=x(10−x), so A′=10−2x. The maximum occurs at x=5, giving area 25."],
 ["Checking the result","A critical number is only a candidate. Use a sign test, second derivative or endpoint comparison to justify the optimum. Report the requested quantity with units.","For fixed area 16, perimeter is P=2x+32/x for x>0. Solve P′=2−32/x²=0 to get x=4. The derivative changes from negative to positive, giving minimum perimeter 16."]],
 31:[
 ["Linearization and differentials","Linearization uses L(x)=f(a)+f′(a)(x−a). The differential dy=f′(a)dx estimates the change from a when dx is small.","For √4.1, choose f(x)=√x and a=4. Then L=2+(x−4)/4. Substituting 4.1 gives 2.025."],
 ["Binomial approximation","For small u, (1+u)ʳ≈1+ru. Identify u and r before substituting. This is the linear approximation at u=0.","For (1.02)^(3/4), use u=0.02 and r=3/4. The estimate is 1+(3/4)(0.02)=1.015."]],
 32:[
 ["Quadratic approximation","A quadratic approximation includes the second derivative: Q(x)=f(a)+f′(a)(x−a)+f″(a)(x−a)²/2. It uses local curvature as well as slope.","For f(x)=eˣ at a=0, all three derivative values are 1. Thus Q(x)=1+x+x²/2. At x=0.1, Q=1.105."],
 ["Error bounds","If |f″(x)|≤M between a and x, the linear approximation error is at most M(x−a)²/2. A bound must hold over the whole interval.","For f(x)=x² at a=1 and x=1.1, M=2. The error bound is 2·0.1²/2=0.01. The exact difference between f(1.1) and L(1.1) is 0.01."]],
 33:[
 ["Substitution","Look for an inner expression whose derivative appears in the integrand. Set u equal to it, replace the differential, integrate and substitute back. Include C for indefinite integrals.","For ∫2x(x²+1)³dx, let u=x²+1 and du=2x dx. Integrate u³ to get u⁴/4+C, then substitute back to get (x²+1)⁴/4+C."],
 ["Definite substitution","When changing variables in a definite integral, convert both bounds to the new variable. Alternatively, substitute back before evaluating the original bounds.","For ∫ from 0 to 1 of 2x(x²+1)²dx, u=x²+1 changes the bounds to 1 and 2. Evaluate [u³/3] from 1 to 2 to get 7/3."]],
 34:[
 ["Sigma notation","A sum with index i adds the term for each integer in its range. Constants can be factored out. Useful formulas include ∑i=n(n+1)/2 for i from 1 to n.","For ∑ from i=1 to 4 of (2i+1), expand as 3+5+7+9=24. Using linearity gives 2·10+4=24."],
 ["Riemann sums","For n equal subintervals, Δx=(b−a)/n. A right endpoint is xᵢ=a+iΔx. The limit of the sum f(xᵢ)Δx gives the integral for a Riemann integrable function.","For f(x)=x on [0,1], the right sum is ∑(i/n)(1/n)=(n+1)/(2n). Its limit is 1/2."]],
 35:[
 ["Integral properties","Definite integrals are linear. Reversing bounds changes the sign, and adjacent intervals can be added. These properties apply to signed integrals.","If ∫ from 0 to 1 of f is 3 and ∫ from 1 to 2 of f is −1, then ∫ from 2 to 0 of 2f is −2(3−1)=−4."],
 ["Area between curves","Find intersections, determine which graph is above, and integrate upper minus lower. Split the region if the ordering changes.","For y=x and y=x², intersections are 0 and 1. On [0,1], integrate x−x² to get [x²/2−x³/3] from 0 to 1=1/6."]],
 36:[
 ["Horizontal slices","When integrating with respect to y, write boundaries as x functions of y. A slice has width x_right−x_left. Find y bounds from intersections.","For x=y² and x=2−y², solve 2y²=2 to get y=±1. Integrate 2−2y² from −1 to 1 to obtain 8/3."],
 ["Choosing dx or dy","Choose slices that describe the whole region with the fewest changes of boundary. If a slice needs different formulas on different intervals, split the integral.","For the region between x=y² and x=2−y², horizontal slices have one width formula. Vertical slices require solving for y and splitting at x=1."]]
};
