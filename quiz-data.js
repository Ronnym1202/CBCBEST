/* ════════════════════════════════════════════════════════════
   CBC BEST — quiz-data.js  (Mathematics, Grades 4–9)
   To add questions: copy one line and change it.
   t = topic, q = question, o = 4 options, a = index of correct option (0-3),
   s = step-by-step solution (\n = new line)
════════════════════════════════════════════════════════════ */
window.QUIZ_BANK = {

"Grade 4": [
 {t:"Addition",q:"What is 348 + 275?",o:["613","623","633","523"],a:1,s:"Add the ones: 8 + 5 = 13. Write 3, carry 1.\nAdd the tens: 4 + 7 + 1 = 12. Write 2, carry 1.\nAdd the hundreds: 3 + 2 + 1 = 6.\nAnswer: 623."},
 {t:"Subtraction",q:"What is 1,000 − 457?",o:["543","553","643","453"],a:0,s:"Take away 400: 1,000 − 400 = 600.\nTake away 57: 600 − 57 = 543.\nCheck: 543 + 457 = 1,000. Answer: 543."},
 {t:"Multiplication",q:"What is 6 × 7?",o:["36","42","48","49"],a:1,s:"6 × 7 means 6 added 7 times.\n6 × 5 = 30, and 6 × 2 = 12.\n30 + 12 = 42. Answer: 42."},
 {t:"Word problem",q:"A box holds 8 oranges. How many oranges are in 9 boxes?",o:["64","72","81","63"],a:1,s:"Each box has 8 oranges and there are 9 boxes.\nMultiply: 8 × 9 = 72.\nAnswer: 72 oranges."},
 {t:"Fractions",q:"Which of these fractions is the biggest?",o:["1/2","1/3","1/4","1/8"],a:0,s:"All the fractions have 1 on top.\nThe smaller the number at the bottom, the bigger each piece.\n2 is the smallest bottom number, so 1/2 is the biggest."},
 {t:"Fractions",q:"What is 3/8 + 2/8?",o:["5/16","5/8","6/8","1/8"],a:1,s:"The bottom numbers are the same (8), so keep 8.\nAdd the top numbers: 3 + 2 = 5.\nAnswer: 5/8."},
 {t:"Perimeter",q:"A rectangle is 9 cm long and 4 cm wide. What is its perimeter?",o:["13 cm","18 cm","26 cm","36 cm"],a:2,s:"Perimeter = distance all the way around.\nP = 2 × (length + width) = 2 × (9 + 4).\n2 × 13 = 26. Answer: 26 cm."},
 {t:"Time",q:"A lesson starts at 8:15 a.m. and lasts 40 minutes. When does it end?",o:["8:45 a.m.","8:55 a.m.","9:05 a.m.","9:15 a.m."],a:1,s:"Start at 8:15 and add 40 minutes.\n15 minutes + 40 minutes = 55 minutes.\nThe hour stays 8. Answer: 8:55 a.m."}
],

"Grade 5": [
 {t:"Subtraction",q:"What is 4,562 − 1,879?",o:["2,683","2,783","3,683","2,693"],a:0,s:"Take away 1,800: 4,562 − 1,800 = 2,762.\nTake away 79: 2,762 − 79 = 2,683.\nCheck: 2,683 + 1,879 = 4,562. Answer: 2,683."},
 {t:"Rounding",q:"Round 7,846 to the nearest hundred.",o:["7,800","7,900","7,850","8,000"],a:0,s:"Look at the digit after the hundreds: the tens digit is 4.\n4 is less than 5, so round DOWN.\nAnswer: 7,800."},
 {t:"Multiplication",q:"What is 24 × 15?",o:["340","360","380","390"],a:1,s:"Split 15 into 10 + 5.\n24 × 10 = 240.\n24 × 5 = 120.\n240 + 120 = 360. Answer: 360."},
 {t:"Division",q:"What is 144 ÷ 12?",o:["10","11","12","14"],a:2,s:"Ask: 12 times what number gives 144?\n12 × 12 = 144.\nAnswer: 12."},
 {t:"Fractions",q:"Which fraction is equal to 2/3?",o:["3/4","4/6","2/6","6/8"],a:1,s:"Multiply the top AND the bottom by the same number.\n2 × 2 = 4 and 3 × 2 = 6.\nSo 2/3 = 4/6."},
 {t:"Decimals",q:"What is 0.6 + 0.25?",o:["0.31","0.85","0.75","0.9"],a:1,s:"Line up the decimal points: 0.60 + 0.25.\nHundredths: 0 + 5 = 5. Tenths: 6 + 2 = 8.\nAnswer: 0.85."},
 {t:"Area",q:"What is the area of a rectangle 12 m long and 5 m wide?",o:["34 m²","60 m²","17 m²","120 m²"],a:1,s:"Area of a rectangle = length × width.\n12 × 5 = 60.\nAnswer: 60 m² (square metres)."},
 {t:"Measures",q:"How many grams are in 2.5 kg?",o:["250 g","2,500 g","25 g","25,000 g"],a:1,s:"1 kg = 1,000 g.\nMultiply: 2.5 × 1,000 = 2,500.\nAnswer: 2,500 g."}
],

"Grade 6": [
 {t:"Factors & multiples",q:"What is the LCM (lowest common multiple) of 4 and 6?",o:["2","10","12","24"],a:2,s:"Multiples of 4: 4, 8, 12, 16 ...\nMultiples of 6: 6, 12, 18 ...\nThe first number in both lists is 12. Answer: 12."},
 {t:"Fractions",q:"What is 2/5 + 1/3?",o:["3/8","11/15","3/15","2/15"],a:1,s:"Find a common bottom number: 5 × 3 = 15.\n2/5 = 6/15 and 1/3 = 5/15.\nAdd the tops: 6 + 5 = 11. Answer: 11/15."},
 {t:"Percentages",q:"Express 3/4 as a percentage.",o:["34%","60%","75%","80%"],a:2,s:"Divide: 3 ÷ 4 = 0.75.\nMultiply by 100: 0.75 × 100 = 75.\nAnswer: 75%."},
 {t:"Percentages",q:"What is 15% of 200?",o:["15","30","20","45"],a:1,s:"10% of 200 = 20.\n5% of 200 = 10 (half of 20).\n15% = 20 + 10 = 30. Answer: 30."},
 {t:"Speed",q:"A car travels 60 km in 1 hour. How far does it go in 2½ hours at the same speed?",o:["120 km","130 km","150 km","160 km"],a:2,s:"Distance = speed × time.\n60 × 2.5 = 150.\nAnswer: 150 km."},
 {t:"Ratio",q:"Write the ratio 12 : 18 in its simplest form.",o:["2 : 3","3 : 2","4 : 5","6 : 9"],a:0,s:"Find the biggest number that divides both: 6.\n12 ÷ 6 = 2 and 18 ÷ 6 = 3.\nAnswer: 2 : 3."},
 {t:"Area",q:"A triangle has a base of 10 cm and a height of 6 cm. What is its area?",o:["16 cm²","30 cm²","60 cm²","32 cm²"],a:1,s:"Area of a triangle = ½ × base × height.\n½ × 10 × 6 = ½ × 60 = 30.\nAnswer: 30 cm²."},
 {t:"BODMAS",q:"What is the value of 3 + 4 × 2?",o:["14","11","10","9"],a:1,s:"BODMAS: multiply BEFORE you add.\n4 × 2 = 8.\n3 + 8 = 11. Answer: 11."}
],

"Grade 7": [
 {t:"Integers",q:"What is −5 + 8?",o:["−13","−3","3","13"],a:2,s:"Start at −5 on the number line.\nMove 8 steps to the right.\nYou land on 3. Answer: 3."},
 {t:"Integers",q:"What is (−6) × (−4)?",o:["−24","−10","10","24"],a:3,s:"Two negative numbers multiplied give a POSITIVE.\n6 × 4 = 24.\nAnswer: 24."},
 {t:"Algebra",q:"Simplify 3x + 5x − 2x.",o:["6x","10x","8x","6"],a:0,s:"These are like terms (all have x).\nCombine the numbers: 3 + 5 − 2 = 6.\nAnswer: 6x."},
 {t:"Equations",q:"Solve x + 7 = 15.",o:["6","7","8","22"],a:2,s:"Subtract 7 from both sides.\nx = 15 − 7 = 8.\nCheck: 8 + 7 = 15. Answer: x = 8."},
 {t:"Ratio",q:"KSh 2,400 is shared in the ratio 3 : 5. How much is the larger share?",o:["KSh 900","KSh 1,200","KSh 1,500","KSh 1,800"],a:2,s:"Total parts = 3 + 5 = 8.\nOne part = 2,400 ÷ 8 = 300.\nLarger share = 5 × 300 = 1,500.\nAnswer: KSh 1,500."},
 {t:"Substitution",q:"Find the value of 2a + 3b when a = 4 and b = 5.",o:["20","23","27","45"],a:1,s:"Replace a with 4 and b with 5.\n2(4) + 3(5) = 8 + 15.\nAnswer: 23."},
 {t:"Angles",q:"Two angles on a straight line add up to 180°. One angle is 115°. What is the other?",o:["55°","65°","75°","115°"],a:1,s:"Angles on a straight line add up to 180°.\n180° − 115° = 65°.\nAnswer: 65°."},
 {t:"Percentages",q:"A shirt costs KSh 800. After a 20% discount, what is the new price?",o:["KSh 600","KSh 640","KSh 660","KSh 780"],a:1,s:"20% of 800 = 800 ÷ 5 = 160.\nNew price = 800 − 160 = 640.\nAnswer: KSh 640."}
],

"Grade 8": [
 {t:"Pythagoras",q:"A right-angled triangle has short sides of 6 cm and 8 cm. What is the hypotenuse?",o:["9 cm","10 cm","12 cm","14 cm"],a:1,s:"Pythagoras: c² = a² + b².\nc² = 6² + 8² = 36 + 64 = 100.\nc = √100 = 10. Answer: 10 cm."},
 {t:"Equations",q:"Solve 3x − 5 = 16.",o:["x = 5","x = 7","x = 9","x = 11"],a:1,s:"Add 5 to both sides: 3x = 21.\nDivide both sides by 3: x = 7.\nCheck: 3(7) − 5 = 16. Answer: x = 7."},
 {t:"Circles",q:"Find the circumference of a circle of radius 7 cm. (Use π = 22/7)",o:["22 cm","44 cm","154 cm","49 cm"],a:1,s:"Circumference C = 2πr.\nC = 2 × 22/7 × 7 = 2 × 22 = 44.\nAnswer: 44 cm."},
 {t:"Algebra",q:"Simplify 2(x + 3) + 3(x − 1).",o:["5x + 3","5x + 9","6x + 3","5x − 3"],a:0,s:"Expand: 2x + 6 + 3x − 3.\nCollect x terms: 2x + 3x = 5x.\nCollect numbers: 6 − 3 = 3.\nAnswer: 5x + 3."},
 {t:"Number bases",q:"Convert binary 1011 to base 10.",o:["9","10","11","13"],a:2,s:"Place values from the right: 1, 2, 4, 8.\n1011 = (1×8) + (0×4) + (1×2) + (1×1).\n8 + 0 + 2 + 1 = 11. Answer: 11."},
 {t:"Interest",q:"KSh 10,000 earns simple interest at 5% per year for 3 years. How much interest is earned?",o:["KSh 150","KSh 500","KSh 1,500","KSh 15,000"],a:2,s:"Simple interest I = P × R × T ÷ 100.\nI = 10,000 × 5 × 3 ÷ 100.\nI = 150,000 ÷ 100 = 1,500.\nAnswer: KSh 1,500."},
 {t:"Volume",q:"What is the volume of a cuboid 5 cm long, 4 cm wide and 3 cm high?",o:["12 cm³","47 cm³","60 cm³","120 cm³"],a:2,s:"Volume = length × width × height.\n5 × 4 × 3 = 20 × 3 = 60.\nAnswer: 60 cm³."},
 {t:"Statistics",q:"What is the mean of 4, 8, 6, 10 and 7?",o:["6","7","8","35"],a:1,s:"Add all numbers: 4 + 8 + 6 + 10 + 7 = 35.\nDivide by how many numbers: 35 ÷ 5 = 7.\nAnswer: 7."}
],

"Grade 9": [
 {t:"Factorising",q:"Factorise x² + 5x + 6.",o:["(x + 1)(x + 6)","(x + 2)(x + 3)","(x − 2)(x − 3)","(x + 5)(x + 1)"],a:1,s:"Find two numbers that multiply to 6 and add to 5.\n2 × 3 = 6 and 2 + 3 = 5.\nAnswer: (x + 2)(x + 3)."},
 {t:"Quadratic equations",q:"Solve x² − 9 = 0.",o:["x = 3 only","x = 9","x = 3 or x = −3","x = 9 or x = −9"],a:2,s:"Add 9 to both sides: x² = 9.\nTake the square root: x = ±3.\nBoth 3 and −3 work. Answer: x = 3 or x = −3."},
 {t:"Simultaneous equations",q:"Solve: x + y = 7 and x − y = 3.",o:["x = 4, y = 3","x = 5, y = 2","x = 6, y = 1","x = 3, y = 4"],a:1,s:"Add the two equations: 2x = 10, so x = 5.\nPut x = 5 into x + y = 7: y = 2.\nCheck: 5 − 2 = 3 ✓. Answer: x = 5, y = 2."},
 {t:"Trigonometry",q:"In a right-angled triangle the hypotenuse is 10 and the side opposite angle θ is 6. What is sin θ?",o:["3/5","4/5","3/4","5/3"],a:0,s:"sin θ = Opposite ÷ Hypotenuse (SOH).\nsin θ = 6/10.\nSimplify: 3/5. Answer: 3/5."},
 {t:"Coordinate geometry",q:"Find the gradient of the line through (1, 2) and (3, 8).",o:["2","3","4","6"],a:1,s:"Gradient = change in y ÷ change in x.\n(8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3.\nAnswer: 3."},
 {t:"Probability",q:"A fair die is rolled once. What is the probability of getting a prime number?",o:["1/3","1/2","2/3","1/6"],a:1,s:"Prime numbers on a die: 2, 3 and 5 (3 of them).\nTotal outcomes = 6.\nP = 3/6 = 1/2. Answer: 1/2."},
 {t:"Coordinate geometry",q:"Find the midpoint of the points (2, 4) and (8, 10).",o:["(5, 7)","(10, 14)","(6, 6)","(4, 6)"],a:0,s:"Midpoint = ((x₁ + x₂)/2 , (y₁ + y₂)/2).\nx: (2 + 8)/2 = 5.   y: (4 + 10)/2 = 7.\nAnswer: (5, 7)."},
 {t:"Surds",q:"Simplify √50.",o:["25√2","5√2","10√5","2√5"],a:1,s:"Find the biggest perfect square that divides 50: 25.\n√50 = √(25 × 2) = √25 × √2.\n= 5√2. Answer: 5√2."}
]

};