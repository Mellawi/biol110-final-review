// Additional function types checked against the supplied practice quizzes.
addExamTopic("Critical numbers with fractional powers",[24,25,26],"For real cube roots, check the derivative on each side of zero. A point with an undefined derivative can still be in the function domain.",[
 ["For f(x)=6x^(1/3)−3x^(2/3), what is the largest interval on which f is increasing?","(−∞,1)","For x≠0, f′=2(1−∛x)/x^(2/3), positive for x<1. The function is continuous and increases through 0 as well.","(1,∞)","(−∞,0)","(0,∞)"],
 ["For f(x)=6x^(1/3)−3x^(2/3), what happens at x=0?","No local extremum","The derivative is positive on both sides of zero. The function is defined there and increases through it.","Local maximum","Local minimum","The function is undefined."]
],[
 ["For f(x)=6x^(1/3)−3x^(2/3), find its local maximum point.","(1,3)","The derivative changes from positive to negative at 1, and f(1)=3.","(0,0)","(−1,−9)","(1,−3)"],
 ["For f(x)=x e^(−1/x), what are the intervals of decrease?","(−1,0)","For x≠0, f′=e^(−1/x)(x+1)/x. This is negative only when −1<x<0.","(−∞,−1)","(0,∞)","(−∞,0)"]
]);
addExamTopic("Variable powers and extrema",[17,25,29],"For x>0, logarithmic differentiation handles x raised to a variable power. Test the derivative sign around the critical number.",[
 ["Differentiate x^(1/x) for x>0.","x^(1/x)(1−ln x)/x²","Differentiate ln y=(ln x)/x, then multiply by y.","x^(1/x)/x","x^(1/x)(ln x−1)/x²","x^(1/x)(ln x+1)/x²"],
 ["Where does x^(1/x) attain its maximum on (0,∞)?","x=e","The derivative has the sign of 1−ln x. It changes from positive to negative at e.","x=1","x=0","x=ln 2"]
],[
 ["What is the maximum value of x^(1/x) on (0,∞)?","e^(1/e)","The derivative changes from positive to negative at x=e. Evaluate f(e).","e","1","1/e"],
 ["For f(x)=x/(x²+1) on [−1,2], what is the absolute minimum?","−1/2","The derivative is (1−x²)/(x²+1)². Compare f(−1)=−1/2, f(1)=1/2 and f(2)=2/5.","2/5","1/2","−1"]
]);
addExamTopic("Optimization with geometry and travel",[30],"Write time as distance divided by speed. For a geometric objective, use the diagram to express area in one variable and check the feasible interval.",[
 ["Two sides of a triangle are 2 m and their included angle is θ. What is its area?","2 sin θ m²","Use A=ab sin θ/2 with a=b=2.","4 sin θ m²","2 cos θ m²","4 cos θ m²"],
 ["A boat is 4 km offshore. A village is 3 km along the shore. Row at 4 km/h and walk at 5 km/h. Land x km along the shore, 0≤x≤3. Write the time.","√(16+x²)/4+(3−x)/5","The rowing distance is √(16+x²). The walking distance is 3−x.","(4+x)/4+(3−x)/5","√(16+x²)/5+(3−x)/4","(16+x²)/4+(3−x)/5"]
],[
 ["Two 2 m poles form the equal sides of a triangle. What base angle θ maximizes its area?","π/4","The base is 4cos θ and height is 2sin θ. The area is 2sin(2θ), maximized when 2θ=π/2.","π/2","π/6","π/3"],
 ["For T(x)=√(16+x²)/4+(3−x)/5 on [0,3], where is the minimum?","x=3","T′=x/[4√(16+x²)]−1/5 is negative throughout [0,3]. The minimum is at the right endpoint.","x=0","x=16/3","x=2"]
]);
addExamTopic("Taylor polynomials for trigonometric functions",[32],"Use the function value and its first two derivatives at the centre to form the quadratic Taylor polynomial.",[
 ["Find the quadratic Taylor polynomial of sec x at 0.","1+x²/2","At 0, sec x=1, its first derivative is 0, and its second derivative is 1.","1+x/2","1+x²","1−x²/2"],
 ["Use the quadratic Taylor polynomial of sec x at 0 to estimate sec(1/3).","19/18","Evaluate 1+x²/2 at x=1/3.","10/9","17/18","7/6"]
],[
 ["Approximate (7.7)^(1/3) using the binomial approximation about 8.","79/40","Write 7.7=8(1−0.3/8). Then 2(1−0.3/8)^(1/3)≈2[1−0.3/24]=1.975.","39/20","2.025","2−0.3/3"],
 ["Find the quadratic Taylor polynomial of cos x at 0.","1−x²/2","The value at 0 is 1, the first derivative is 0 and the second derivative is −1.","1+x²/2","1−x","x−x³/6"]
]);
addExamTopic("Limits with trigonometric factors",[21,22,23],"Use standard trigonometric limits or take logarithms for positive variable powers. Check the original one sided domain.",[
 ["Evaluate lim as x→0 of cot(2x)sin(6x).","3","Write cos(2x)sin(6x)/sin(2x). The ratio tends to 6/2=3.","6","0","1/3"],
 ["Evaluate lim as x→0 of (1+tan²x)^(cos x).","1","The base tends to 1 and the exponent tends to 1.","e","0","∞"]
],[
 ["Evaluate lim as x→0⁺ of (cos x)^(1/x²).","e^(−1/2)","Take logs: ln(cos x)/x² tends to −1/2 by L’Hospital. Exponentiate.","1","e^(1/2)","0"],
 ["Classify the discontinuity of arctan(1/x) at x=0.","Jump","The left limit is −π/2 and the right limit is π/2.","Removable","Infinite","Continuous"]
]);
