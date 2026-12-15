/* Senior School (Grades 10-12) maths quizzes. Adds to window.QUIZ_BANK from quiz-data.js. */
(function(){
  var B = window.QUIZ_BANK = window.QUIZ_BANK || {};
  function Q(t,q,o,a,s){ return {t:t,q:q,o:o,a:a,s:s}; }
  B['Grade 10'] = [
    Q('Algebra','Solve for x: 3x − 7 = 11',['x = 4','x = 6','x = 18','x = 3'],1,'Step 1: Add 7 to both sides: 3x = 18.\nStep 2: Divide both sides by 3: x = 6.'),
    Q('Algebra','Factorise: x² + 5x + 6',['(x + 1)(x + 6)','(x + 2)(x + 3)','(x − 2)(x − 3)','(x + 5)(x + 1)'],1,'Find two numbers that multiply to 6 and add to 5: 2 and 3.\nSo x² + 5x + 6 = (x + 2)(x + 3).'),
    Q('Indices','Simplify: 2³ × 2⁴',['2⁷','2¹²','4⁷','2¹'],0,'When multiplying powers of the same base, add the powers.\n2³ × 2⁴ = 2³⁺⁴ = 2⁷.'),
    Q('Surds','Simplify: √50',['5√2','2√5','25√2','10√5'],0,'Step 1: Write 50 = 25 × 2.\nStep 2: √50 = √25 × √2 = 5√2.'),
    Q('Geometry','The angles of a triangle are x, 2x and 3x. Find x.',['20°','30°','60°','45°'],1,'Angles in a triangle add up to 180°.\nx + 2x + 3x = 6x = 180°.\nx = 180° ÷ 6 = 30°.'),
    Q('Pythagoras','A right-angled triangle has sides 6 cm and 8 cm. Find the hypotenuse.',['10 cm','14 cm','12 cm','100 cm'],0,'c² = 6² + 8² = 36 + 64 = 100.\nc = √100 = 10 cm.'),
    Q('Percentages','A phone costing Ksh 20,000 is sold at a 15% discount. What is the new price?',['Ksh 3,000','Ksh 17,000','Ksh 18,500','Ksh 15,000'],1,'Discount = 15% of 20,000 = 0.15 × 20,000 = 3,000.\nNew price = 20,000 − 3,000 = Ksh 17,000.'),
    Q('Linear equations','Find the gradient of the line through (1, 2) and (3, 8).',['2','3','4','6'],1,'Gradient = change in y ÷ change in x.\n= (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3.'),
    Q('Inequalities','Solve: 2x + 3 > 11',['x > 4','x > 7','x < 4','x > 14'],0,'Step 1: Subtract 3: 2x > 8.\nStep 2: Divide by 2: x > 4.'),
    Q('Ratio','Share Ksh 600 in the ratio 1 : 2 : 3.',['100, 200, 300','200, 200, 200','50, 100, 450','100, 150, 350'],0,'Total parts = 1 + 2 + 3 = 6.\nOne part = 600 ÷ 6 = 100.\nShares: 100, 200, 300.')
  ];
  B['Grade 11'] = [
    Q('Quadratics','Solve: x² − 5x + 6 = 0',['x = 2 or x = 3','x = −2 or x = −3','x = 1 or x = 6','x = 5 or x = 1'],0,'Factorise: (x − 2)(x − 3) = 0.\nSo x = 2 or x = 3.'),
    Q('Quadratics','Find the discriminant of x² + 4x + 4 = 0.',['0','8','16','−16'],0,'Discriminant = b² − 4ac = 4² − 4(1)(4) = 16 − 16 = 0.\nSo the equation has one repeated root.'),
    Q('Logarithms','Evaluate: log₁₀ 1000',['2','3','10','100'],1,'10³ = 1000, so log₁₀ 1000 = 3.'),
    Q('Trigonometry','Find sin 30°.',['1/2','√3/2','1','√2/2'],0,'From the special triangle, sin 30° = 1/2.'),
    Q('Trigonometry','In a right-angled triangle, the opposite side is 5 and the hypotenuse is 10. Find the angle θ.',['30°','45°','60°','90°'],0,'sin θ = opposite ÷ hypotenuse = 5 ÷ 10 = 1/2.\nθ = 30°.'),
    Q('Sequences','Find the 10th term of the arithmetic sequence 3, 7, 11, …',['39','43','40','37'],0,'a = 3, d = 4.\nTₙ = a + (n − 1)d.\nT₁₀ = 3 + 9 × 4 = 3 + 36 = 39.'),
    Q('Sequences','Find the sum of the first 5 terms of the geometric sequence 2, 4, 8, …',['62','32','30','64'],0,'a = 2, r = 2, n = 5.\nS = a(rⁿ − 1) ÷ (r − 1) = 2(32 − 1) ÷ 1 = 62.'),
    Q('Statistics','Find the mean of 4, 6, 8, 10, 12.',['7','8','9','10'],1,'Sum = 4 + 6 + 8 + 10 + 12 = 40.\nMean = 40 ÷ 5 = 8.'),
    Q('Probability','A fair die is rolled once. What is the probability of getting a number greater than 4?',['1/6','1/3','1/2','2/3'],1,'Numbers greater than 4: 5 and 6, so 2 outcomes.\nP = 2/6 = 1/3.'),
    Q('Coordinate geometry','Find the distance between (0, 0) and (6, 8).',['10','14','7','100'],0,'Distance = √(6² + 8²) = √(36 + 64) = √100 = 10.')
  ];
  B['Grade 12'] = [
    Q('Differentiation','Differentiate y = 3x⁴ with respect to x.',['12x³','3x³','12x⁴','4x³'],0,'Multiply by the power and reduce the power by 1.\ndy/dx = 3 × 4 × x³ = 12x³.'),
    Q('Differentiation','Find dy/dx of y = x² + 5x − 3.',['2x + 5','x + 5','2x − 3','2x² + 5'],0,'Differentiate each term: x² gives 2x, 5x gives 5, −3 gives 0.\ndy/dx = 2x + 5.'),
    Q('Integration','Evaluate ∫ 6x² dx',['2x³ + c','12x + c','6x³ + c','3x³ + c'],0,'Add 1 to the power and divide by the new power.\n∫ 6x² dx = 6 × x³/3 + c = 2x³ + c.'),
    Q('Integration','Evaluate ∫₀² 2x dx',['2','4','8','1'],1,'∫ 2x dx = x².\nSubstitute limits: 2² − 0² = 4.'),
    Q('Binomial','What is the coefficient of x² in the expansion of (1 + x)⁴?',['4','6','8','1'],1,'The coefficients of (1 + x)⁴ are 1, 4, 6, 4, 1.\nThe coefficient of x² is 6.'),
    Q('Vectors','If a = (2, 3) and b = (1, −1), find a + b.',['(3, 2)','(1, 4)','(3, 4)','(2, 2)'],0,'Add matching components.\n(2 + 1, 3 + (−1)) = (3, 2).'),
    Q('Matrices','Find the determinant of the matrix [[3, 2], [1, 4]].',['10','14','12','2'],0,'Determinant = (3 × 4) − (2 × 1) = 12 − 2 = 10.'),
    Q('Logarithms','Solve: 2ˣ = 32',['x = 4','x = 5','x = 6','x = 16'],1,'32 = 2⁵.\nSo 2ˣ = 2⁵ and x = 5.'),
    Q('Trigonometry','Solve sin x = 1/2 for 0° ≤ x ≤ 90°.',['30°','45°','60°','90°'],0,'sin 30° = 1/2, so x = 30°.'),
    Q('Finance','Ksh 10,000 is invested at 10% simple interest per year. What is the interest after 3 years?',['Ksh 1,000','Ksh 3,000','Ksh 3,310','Ksh 13,000'],1,'Simple interest = P × R × T ÷ 100.\n= 10,000 × 10 × 3 ÷ 100 = Ksh 3,000.')
  ];
})();
