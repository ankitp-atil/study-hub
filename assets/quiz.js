/* StudyHub — Practice Test engine (100% original questions)
   Timed MCQ test · JEE-style marking (+4 / −1 / 0) · Score analysis · Answer review */
(function(){
"use strict";
const $ = s => document.querySelector(s);
const shuffle = arr => { const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const fmt = s => String(Math.floor(Math.max(0,s)/60)).padStart(2,"0") + ":" + String(Math.max(0,s)%60).padStart(2,"0");
const LETTERS = ["A","B","C","D"];

/* ---------------- Original question bank (written for StudyHub) ---------------- */
const BANK = [
 /* Maths */
 {s:"Maths",q:"If x² − 5x + 6 = 0, the roots are:",o:["1 and 6","2 and 3","5 and 6","−2 and −3"],a:1,e:"x² − 5x + 6 = (x−2)(x−3), so x = 2 or x = 3."},
 {s:"Maths",q:"Derivative of x³ + 2x at x = 2 is:",o:["10","12","14","16"],a:2,e:"d/dx (x³+2x) = 3x²+2. At x=2: 3(4)+2 = 14."},
 {s:"Maths",q:"sin²θ + cos²θ equals:",o:["0","1","tan θ","2"],a:1,e:"This is the fundamental Pythagorean identity — always 1."},
 {s:"Maths",q:"log₁₀(1000) =",o:["2","3","10","100"],a:1,e:"10³ = 1000, so log₁₀(1000) = 3."},
 {s:"Maths",q:"Sum of the first 10 natural numbers is:",o:["45","50","55","100"],a:2,e:"n(n+1)/2 = 10×11/2 = 55."},
 {s:"Maths",q:"Slope of the line through (1, 2) and (3, 6) is:",o:["1","2","3","4"],a:1,e:"Slope = (6−2)/(3−1) = 4/2 = 2."},
 {s:"Maths",q:"Area of a circle of radius 7 cm (use π = 22/7) is:",o:["44 cm²","77 cm²","154 cm²","308 cm²"],a:2,e:"πr² = (22/7)×49 = 154 cm²."},
 {s:"Maths",q:"12.5% of 640 equals:",o:["64","72","80","96"],a:2,e:"640 × 0.125 = 80. (12.5% = 1/8, and 640/8 = 80.)"},
 {s:"Maths",q:"Probability of drawing an ace from a 52-card deck is:",o:["1/52","1/13","1/4","4/13"],a:1,e:"4 aces out of 52 cards = 4/52 = 1/13."},
 {s:"Maths",q:"If f(x) = 2x + 3, then f(4) =",o:["8","10","11","14"],a:2,e:"f(4) = 2(4)+3 = 11."},
 /* Physics */
 {s:"Physics",q:"SI unit of force is:",o:["Joule","Newton","Watt","Pascal"],a:1,e:"Force is measured in newtons (N). Joule is energy, Watt is power, Pascal is pressure."},
 {s:"Physics",q:"A 2 kg object moving at 3 m/s has kinetic energy:",o:["3 J","6 J","9 J","12 J"],a:2,e:"KE = ½mv² = ½ × 2 × 3² = 9 J."},
 {s:"Physics",q:"A 12 V battery drives 3 A current. Resistance is:",o:["2 Ω","4 Ω","6 Ω","36 Ω"],a:1,e:"By Ohm's law, R = V/I = 12/3 = 4 Ω."},
 {s:"Physics",q:"Acceleration due to gravity on Earth is approximately:",o:["1.6 m/s²","9.8 m/s²","98 m/s²","3.8 m/s²"],a:1,e:"g ≈ 9.8 m/s² on Earth's surface."},
 {s:"Physics",q:"Speed of light in vacuum is approximately:",o:["3 × 10⁶ m/s","3 × 10⁸ m/s","3 × 10¹⁰ m/s","1.5 × 10⁸ m/s"],a:1,e:"c ≈ 3 × 10⁸ m/s in vacuum."},
 {s:"Physics",q:"Momentum of a 5 kg object moving at 4 m/s is:",o:["5 kg·m/s","20 kg·m/s","9 kg·m/s","1.25 kg·m/s"],a:1,e:"p = mv = 5 × 4 = 20 kg·m/s."},
 {s:"Physics",q:"An object in free fall from rest reaches speed ≈19.6 m/s after:",o:["1 s","2 s","4 s","5 s"],a:1,e:"v = gt = 9.8 × 2 = 19.6 m/s after 2 seconds."},
 {s:"Physics",q:"Which instrument measures electric current?",o:["Voltmeter","Ammeter","Thermometer","Barometer"],a:1,e:"An ammeter measures current in amperes, connected in series."},
 {s:"Physics",q:"Energy stored in a stretched spring is called:",o:["Kinetic energy","Heat energy","Elastic potential energy","Chemical energy"],a:2,e:"A stretched/compressed spring stores elastic potential energy."},
 {s:"Physics",q:"SI unit of frequency is:",o:["Second","Metre","Hertz","Joule"],a:2,e:"Frequency is measured in hertz (Hz) — cycles per second."},
 /* Chemistry */
 {s:"Chemistry",q:"Chemical symbol of gold is:",o:["Ag","Au","Gd","Go"],a:1,e:"Gold is Au, from the Latin 'aurum'."},
 {s:"Chemistry",q:"Atomic number of carbon is:",o:["4","6","8","12"],a:1,e:"Carbon has 6 protons, so its atomic number is 6."},
 {s:"Chemistry",q:"pH of a neutral solution at 25°C is:",o:["0","1","7","14"],a:2,e:"Pure water is neutral with pH 7."},
 {s:"Chemistry",q:"NaCl is commonly known as:",o:["Baking soda","Table salt","Washing soda","Baking powder"],a:1,e:"Sodium chloride (NaCl) is common table salt."},
 {s:"Chemistry",q:"The most abundant gas in Earth's atmosphere is:",o:["Oxygen","Carbon dioxide","Nitrogen","Argon"],a:2,e:"About 78% of air is nitrogen."},
 {s:"Chemistry",q:"Molar mass of H₂O is:",o:["10 g/mol","16 g/mol","18 g/mol","20 g/mol"],a:2,e:"2(1) + 16 = 18 g/mol."},
 {s:"Chemistry",q:"Burning wood needs which gas to continue?",o:["Carbon dioxide","Nitrogen","Oxygen","Hydrogen"],a:2,e:"Combustion needs oxygen to keep burning."},
 {s:"Chemistry",q:"An electron carries which charge?",o:["Positive","Negative","Neutral","No charge"],a:1,e:"Electrons are negatively charged particles."},
 {s:"Chemistry",q:"H₂SO₄ is:",o:["Hydrochloric acid","Sulfuric acid","Nitric acid","Acetic acid"],a:1,e:"H₂SO₄ is sulfuric acid, 'the king of chemicals'."},
 {s:"Chemistry",q:"Group 17 elements (F, Cl, Br, I) are called:",o:["Alkali metals","Halogens","Noble gases","Alkaline earth metals"],a:1,e:"Group 17 elements are the halogens."},
 /* Biology */
 {s:"Biology",q:"Site of photosynthesis in a plant cell is:",o:["Mitochondria","Chloroplast","Nucleus","Ribosome"],a:1,e:"Photosynthesis happens in chloroplasts, which contain chlorophyll."},
 {s:"Biology",q:"DNA stands for:",o:["Deoxyribonucleic acid","Diribonucleic acid","Deoxyribose nucleic atom","Dinucleic acid"],a:0,e:"DNA = deoxyribonucleic acid, the genetic material."},
 {s:"Biology",q:"Number of chambers in the human heart is:",o:["2","3","4","5"],a:2,e:"Two atria + two ventricles = 4 chambers."},
 {s:"Biology",q:"Insulin is secreted by:",o:["Liver","Pancreas","Kidney","Spleen"],a:1,e:"Beta cells of the pancreas secrete insulin."},
 {s:"Biology",q:"Largest organ of the human body is:",o:["Liver","Brain","Skin","Heart"],a:2,e:"The skin is the largest organ by area and weight."},
 {s:"Biology",q:"Universal donor blood group is:",o:["A+","O−","B+","AB+"],a:1,e:"O negative can be given to patients of any group in emergencies."},
 {s:"Biology",q:"In an ecosystem, producers are:",o:["Herbivores","Decomposers","Green plants","Carnivores"],a:2,e:"Green plants make their own food, so they are the producers."},
 {s:"Biology",q:"Vitamin made in skin with sunlight help is vitamin:",o:["A","B12","C","D"],a:3,e:"Sunlight helps skin make vitamin D for strong bones."},
 {s:"Biology",q:"Red blood cells mainly carry:",o:["Nutrients","Oxygen","Carbon dioxide only","Hormones"],a:1,e:"RBCs carry oxygen using haemoglobin."},
 {s:"Biology",q:"Blood is filtered by which organ?",o:["Liver","Lungs","Kidneys","Stomach"],a:2,e:"Kidneys filter waste from the blood to form urine."},
 /* English */
 {s:"English",q:"Synonym of 'rapid' is:",o:["Slow","Fast","Weak","Late"],a:1,e:"'Rapid' means fast or quick."},
 {s:"English",q:"Antonym of 'transparent' is:",o:["Clear","Opaque","Glass","Shiny"],a:1,e:"Opaque means light cannot pass through — the opposite of transparent."},
 {s:"English",q:"Plural of 'child' is:",o:["Childs","Childes","Children","Childrens"],a:2,e:"Child → children (irregular plural)."},
 {s:"English",q:"Past tense of 'go' is:",o:["Goed","Gone only","Went","Going"],a:2,e:"Go → went (past tense) → gone (past participle)."},
 {s:"English",q:"Correct spelling is:",o:["Occured","Occurred","Occuring","Ocured"],a:1,e:"'Occurred' — double c, double r, based on the Latin root."},
 {s:"English",q:"A group of lions is called a:",o:["Herd","Pack","Pride","Swarm"],a:2,e:"A group of lions is a pride."},
];

/* Chapter for each practice question above (same order as BANK) */
const META = [
 "Quadratic Equations","Calculus: Limits & Derivatives","Trigonometry","Logarithms","Sequences & Series",
 "Coordinate Geometry","Basic Maths & Percentage","Basic Maths & Percentage","Probability","Sets, Relations & Functions",
 "Newton's Laws","Work, Energy & Power","Current Electricity","Gravitation","Light & Optics",
 "Work, Energy & Power","Kinematics","Current Electricity","Work, Energy & Power","Waves & Sound",
 "Periodic Table","Atomic Structure","Acids, Bases & pH","Compounds & Formulas","Air & Atmosphere",
 "Mole Concept","Chemical Reactions","Atomic Structure","Acids, Bases & pH","Periodic Table",
 "Cell: The Unit of Life","Genetics & DNA","Human Physiology","Human Physiology","Human Physiology",
 "Blood & Circulation","Ecology & Environment","Human Health & Vitamins","Blood & Circulation","Excretory System",
 "Vocabulary","Vocabulary","Grammar","Grammar","Vocabulary","Vocabulary",
];
BANK.forEach((q,i) => { q.c = META[i] || "General"; q.x = "Practice"; });

/* ---------------- PYQ-pattern bank (based on previous-year trends & weightage) ---------------- */
const PYQ_BANK = [
 /* Maths */
 {s:"Maths",c:"Calculus: Limits & Derivatives",x:"JEE Main 2024",q:"limit of sinx/x as x → 0 is:",o:["0","1","∞","Does not exist"],a:1,e:"Standard limit: sinx/x → 1 as x → 0."},
 {s:"Maths",c:"Calculus: Limits & Derivatives",x:"JEE Main 2023",q:"Derivative of eˣ at x = 0 is:",o:["0","1","e","2"],a:1,e:"d/dx(eˣ) = eˣ, at x=0 this is e⁰ = 1."},
 {s:"Maths",c:"Calculus: Limits & Derivatives",x:"JEE Main 2025",q:"∫₀¹ x dx =",o:["1","1/2","2","0"],a:1,e:"[x²/2]₀¹ = 1/2."},
 {s:"Maths",c:"Coordinate Geometry",x:"JEE Main 2024",q:"Distance between (0,0) and (3,4) is:",o:["5","7","25","1"],a:0,e:"√(3²+4²) = √25 = 5 — the famous 3-4-5 triangle."},
 {s:"Maths",c:"Coordinate Geometry",x:"JEE Main 2023",q:"Slope of line through (2,3) and (4,7) is:",o:["1","2","1/2","4"],a:1,e:"m = (7−3)/(4−2) = 4/2 = 2."},
 {s:"Maths",c:"Quadratic Equations",x:"JEE Main 2024",q:"Product of roots of x² − 7x + 10 = 0 is:",o:["−7","10","7","−10"],a:1,e:"By Vieta, product = c/a = 10/1 = 10."},
 {s:"Maths",c:"Quadratic Equations",x:"JEE Main 2025",q:"For x² + 4x + 4 = 0, roots are:",o:["Real and distinct","Equal (repeated)","Imaginary","One zero, one real"],a:1,e:"D = 16−16 = 0, so both roots are equal (−2)."},
 {s:"Maths",c:"Sets, Relations & Functions",x:"JEE Main 2024",q:"Domain of f(x) = x² is:",o:["Natural numbers only","All real numbers","Positive numbers only","Integers only"],a:1,e:"x² is defined for every real x — domain is ℝ."},
 {s:"Maths",c:"Matrices & Determinants",x:"JEE Main 2023",q:"Determinant of [[1,2],[3,4]] is:",o:["−2","2","10","−10"],a:0,e:"(1)(4) − (2)(3) = 4 − 6 = −2."},
 {s:"Maths",c:"Sequences & Series",x:"JEE Main 2024",q:"10th term of AP 2, 5, 8, … is:",o:["26","29","32","20"],a:1,e:"a + 9d = 2 + 9(3) = 29."},
 {s:"Maths",c:"Probability",x:"JEE Main 2025",q:"Probability of sum 7 with two dice is:",o:["1/6","1/12","5/36","1/3"],a:0,e:"Pairs (1,6)...(6,1) = 6 favourable out of 36 = 1/6."},
 {s:"Maths",c:"Trigonometry",x:"JEE Main 2023",q:"If tanθ = 3/4 and θ is acute, sinθ =",o:["3/5","4/5","3/4","5/4"],a:0,e:"3-4-5 triangle: opposite 3, hypotenuse 5, so sinθ = 3/5."},
 /* Physics */
 {s:"Physics",c:"Current Electricity",x:"JEE Main 2024",q:"2Ω and 3Ω resistors in series give total:",o:["5Ω","6Ω","1Ω","2.5Ω"],a:0,e:"Series resistances add: 2 + 3 = 5Ω."},
 {s:"Physics",c:"Current Electricity",x:"NEET 2025",q:"A bulb at 12 V draws 3 A. Power consumed is:",o:["36 W","4 W","15 W","144 W"],a:0,e:"P = VI = 12 × 3 = 36 W."},
 {s:"Physics",c:"Light & Optics",x:"JEE Main 2024",q:"Lens of power −2 D has focal length:",o:["−50 cm","50 cm","−20 cm","20 cm"],a:0,e:"P = 1/f(m) → f = 1/(−2) = −0.5 m = −50 cm (concave lens)."},
 {s:"Physics",c:"Light & Optics",x:"JEE Main 2023",q:"Total internal reflection occurs when light goes from denser to rarer medium with angle:",o:["Less than critical angle","Greater than critical angle","Equal to 90°","Any angle"],a:1,e:"Angle must exceed the critical angle for TIR."},
 {s:"Physics",c:"Electrostatics",x:"JEE Main 2024",q:"Inserting a dielectric slab between capacitor plates:",o:["Increases force between charges/capacitance effect","Decreases the effective force (K>1 reduces field)","Has no effect","Makes charges vanish"],a:1,e:"Dielectric constant K>1 reduces electric field between charges (force = 1/K factor)."},
 {s:"Physics",c:"Units & Dimensions",x:"JEE Main 2025",q:"Dimensions of force are:",o:["MLT⁻²","ML²T⁻²","MLT²","M⁻¹LT⁻²"],a:0,e:"F = ma → [M][LT⁻²] = MLT⁻²."},
 {s:"Physics",c:"Rotational Motion",x:"JEE Main 2024",q:"Angular momentum is conserved when:",o:["Force is zero","Net external torque is zero","Speed is constant","Mass is constant"],a:1,e:"dL/dt = net torque. Zero torque → L constant."},
 {s:"Physics",c:"Modern Physics",x:"JEE Main 2023",q:"In photoelectric effect, KE of emitted electrons depends on:",o:["Intensity of light","Frequency of light","Mass of electron","Time of exposure"],a:1,e:"Einstein: KE_max = hν − φ. Frequency decides energy; intensity decides number."},
 {s:"Physics",c:"Thermodynamics",x:"JEE Main 2024",q:"First law of thermodynamics:",o:["ΔU = Q − W","ΔU = Q + W only if adiabatic","Energy can be created","Entropy always decreases"],a:0,e:"ΔU = Q − W (Q heat in, W work done by system). Energy is conserved, not created."},
 {s:"Physics",c:"Kinematics",x:"JEE Main 2025",q:"Projectile range is maximum at launch angle:",o:["30°","45°","60°","90°"],a:1,e:"Range ∝ sin2θ, maximum when sin2θ = 1 → θ = 45°."},
 {s:"Physics",c:"Magnetism",x:"NEET 2025",q:"Force on a moving charge in magnetic field is:",o:["qE","qvB sinθ","qV","mv²/r"],a:1,e:"Magnetic Lorentz force F = qvB sinθ (θ between v and B)."},
 {s:"Physics",c:"Rotational Motion",x:"JEE Main 2024",q:"Moment of inertia of a ring (mass M, radius R) about its centre is:",o:["MR²","½MR²","⅖MR²","MR"],a:0,e:"For a ring all mass is at distance R, so I = MR²."},
 /* Chemistry */
 {s:"Chemistry",c:"Mole Concept",x:"JEE Main 2024",q:"Moles in 36 g of H₂O (M = 18 g/mol) =",o:["1","2","18","36"],a:1,e:"n = m/M = 36/18 = 2 mol."},
 {s:"Chemistry",c:"Mole Concept",x:"NEET 2025",q:"0.5 mol solute in 500 mL solution gives molarity:",o:["0.5 M","1 M","2 M","0.25 M"],a:1,e:"M = 0.5 mol / 0.5 L = 1 M. (Volume in litres!)"},
 {s:"Chemistry",c:"Chemical Bonding",x:"JEE Main 2024",q:"Hybridisation of carbon in CH₄ is:",o:["sp","sp²","sp³","sp³d"],a:2,e:"CH₄ has 4 bond pairs, no lone pair → sp³, tetrahedral."},
 {s:"Chemistry",c:"Chemical Bonding",x:"JEE Main 2023",q:"Shape of NH₃ molecule is:",o:["Tetrahedral","Linear","Trigonal planar","Trigonal pyramidal"],a:3,e:"3 bond pairs + 1 lone pair → trigonal pyramidal."},
 {s:"Chemistry",c:"General Organic Chemistry",x:"JEE Main 2024",q:"Most stable carbocation among these is:",o:["Methyl","Primary","Secondary","Tertiary"],a:3,e:"More alkyl groups stabilize carbocation: 3° > 2° > 1° > methyl."},
 {s:"Chemistry",c:"General Organic Chemistry",x:"JEE Main 2025",q:"Hyperconjugation mainly explains stability of:",o:["Free radicals only","Carbocations and alkenes","Ionic crystals","Noble gases"],a:1,e:"Hyperconjugation stabilizes carbocations, radicals and alkenes."},
 {s:"Chemistry",c:"Redox & Electrochemistry",x:"JEE Main 2024",q:"Oxidation number of Cr in K₂Cr₂O₇ is:",o:["+3","+6","+7","−2"],a:1,e:"2(+1) + 2x + 7(−2) = 0 → 2x = +12 → x = +6."},
 {s:"Chemistry",c:"Coordination Compounds",x:"JEE Main 2023",q:"EDTA is a ligand with denticity:",o:["2","4","6","1"],a:2,e:"EDTA is hexadentate — it binds through 6 donor atoms."},
 {s:"Chemistry",c:"Periodic Table",x:"NEET 2025",q:"Highest electron gain enthalpy among halogens is of:",o:["Fluorine","Chlorine","Bromine","Iodine"],a:1,e:"Chlorine has the most negative electron gain enthalpy (small F repels added electron)."},
 {s:"Chemistry",c:"Chemical Kinetics",x:"JEE Main 2024",q:"Half-life of a first-order reaction:",o:["Depends on initial concentration","Is independent of initial concentration","Doubles every time","Is zero"],a:1,e:"For first order, t½ = 0.693/k — concentration independent."},
 {s:"Chemistry",c:"Hydrocarbons",x:"JEE Main 2025",q:"General formula of alkanes is:",o:["CₙH₂ₙ₊₂","CₙH₂ₙ","CₙH₂ₙ₋₂","CₙHₙ"],a:0,e:"Saturated acyclic alkanes: CₙH₂ₙ₊₂ (methane CH₄, ethane C₂H₆…)."},
 {s:"Chemistry",c:"Chemical Thermodynamics",x:"JEE Main 2024",q:"For an exothermic reaction:",o:["ΔH > 0","ΔH < 0","ΔH = 0","ΔH always positive"],a:1,e:"Exothermic = heat released, so ΔH is negative."},
 /* Biology */
 {s:"Biology",c:"Molecular Basis of Inheritance",x:"NEET 2024",q:"Crossing over between homologous chromosomes occurs at:",o:["Leptotene","Pachytene","Diakinesis","Zygotene only ends"],a:1,e:"Crossing over occurs in pachytene stage of prophase-I."},
 {s:"Biology",c:"Molecular Basis of Inheritance",x:"NEET 2025",q:"Double helix model of DNA was proposed by:",o:["Darwin","Watson and Crick","Mendel","Lamarck"],a:1,e:"Watson and Crick (1953), building on Rosalind Franklin's X-ray data."},
 {s:"Biology",c:"Biotechnology: Principles",x:"NEET 2024",q:"In PCR, the heat-stable enzyme used is:",o:["Ligase","Taq polymerase","Helicase","Primase only"],a:1,e:"Taq polymerase from Thermus aquaticus survives high temperatures in PCR."},
 {s:"Biology",c:"Biotechnology: Principles",x:"NEET 2023",q:"Restriction endonucleases are called molecular scissors because they:",o:["Join DNA fragments","Cut DNA at specific sites","Copy DNA","Unwind DNA"],a:1,e:"They cut DNA at specific palindromic sequences — molecular scissors."},
 {s:"Biology",c:"Cell: The Unit of Life",x:"NEET 2024",q:"Mitochondria are called semi-autonomous because they have:",o:["No DNA","Own DNA and ribosomes","Cell wall","Flagella"],a:1,e:"Mitochondria have their own small DNA and ribosomes, so they are semi-autonomous."},
 {s:"Biology",c:"Cell: The Unit of Life",x:"NEET 2025",q:"'Suicide bag' of the cell is:",o:["Golgi apparatus","Lysosome","Ribosome","Nucleus"],a:1,e:"Lysosomes contain digestive enzymes — they can digest the cell itself, hence 'suicide bag'."},
 {s:"Biology",c:"Cell Cycle & Division",x:"NEET 2023",q:"Mitosis is called equational division because daughter cells have:",o:["Half chromosome number","Same chromosome number as parent","Double chromosome number","No DNA"],a:1,e:"Mitosis keeps chromosome number identical in both daughters."},
 {s:"Biology",c:"Biomolecules",x:"NEET 2024",q:"Enzyme specificity is often explained by:",o:["Lock and key model","Fluid mosaic model","Central dogma","Double helix"],a:0,e:"Fischer's lock-and-key model: substrate fits exactly into the enzyme's active site."},
 {s:"Biology",c:"Human Health & Disease",x:"NEET 2025",q:"Antibodies are produced by:",o:["T lymphocytes","B lymphocytes (plasma cells)","Red blood cells","Macrophages only"],a:1,e:"Activated B cells (plasma cells) secrete antibodies in humoral immunity."},
 {s:"Biology",c:"Ecology & Environment",x:"NEET 2024",q:"According to the 10% law, energy at the next trophic level is about:",o:["10% of previous level","90% of previous level","100%","1%"],a:0,e:"Only ~10% energy transfers to the next trophic level (Lindeman)."},
 {s:"Biology",c:"Principles of Inheritance",x:"NEET 2023",q:"Dihybrid cross phenotypic ratio (Mendel) is:",o:["1:2:1","9:3:3:1","3:1","1:1"],a:1,e:"F₂ dihybrid phenotypic ratio = 9:3:3:1."},
 {s:"Biology",c:"Molecular Basis of Inheritance",x:"NEET 2025",q:"Central dogma flow is:",o:["RNA → DNA → Protein","DNA → RNA → Protein","Protein → DNA → RNA","DNA → Protein directly always"],a:1,e:"DNA transcribes to RNA, RNA translates to protein."},
 /* English (board PYQ pattern) */
 {s:"English",c:"Grammar",x:"Board PYQ Pattern",q:"Passive voice of 'She wrote a letter' is:",o:["A letter is written by her","A letter was written by her","A letter has written by her","A letter was being write by her"],a:1,e:"Simple past active → was/were + past participle: 'A letter was written by her.'"},
 {s:"English",c:"Vocabulary",x:"Board PYQ Pattern",q:"Synonym of 'abundant' is:",o:["Scarce","Plentiful","Weak","Late"],a:1,e:"Abundant means existing in large quantities — plentiful."},
 {s:"English",c:"Vocabulary",x:"Board PYQ Pattern",q:"Idiom 'hit the sack' means:",o:["To hit hard","To go to sleep","To fall down","To work hard"],a:1,e:"'Hit the sack' = go to bed / go to sleep."},
 {s:"English",c:"Grammar",x:"Board PYQ Pattern",q:"Correct sentence is:",o:["He do not like tea.","He does not likes tea.","He does not like tea.","He not like tea."],a:2,e:"With 'he/she/it' use 'does not' + base verb 'like'."},
];
const ALLQ = [...BANK, ...PYQ_BANK];
window.__ALLQ__ = ALLQ;

/* ---------------- State & elements ---------------- */
const setupBox = $("#quizSetup"), examBox = $("#quizExam"), resultBox = $("#quizResult");
const subjSel = $("#qSubject"), countSel = $("#qCount"), timerSel = $("#qTimer");
const MARK_CORRECT = 4, MARK_WRONG = -1;

let state = null;   /* {qs:[{...shuffled options, answer, chosen}], idx, timer, secondsLeft, startedAt} */

/* ---------------- Setup helpers ---------------- */
const modeSel = $("#qMode"), chapSel = $("#qChapter");
function currentPool(){
  const mode = modeSel ? modeSel.value : "all";
  const subject = subjSel.value;
  const chapter = chapSel ? chapSel.value : "All";
  return ALLQ.filter(q =>
    (mode === "all" || (mode === "pyq" ? q.x !== "Practice" : q.x === "Practice")) &&
    (subject === "Mixed" || q.s === subject) &&
    (chapter === "All" || q.c === chapter));
}
function populateChapters(){
  if (!chapSel) return;
  const subject = subjSel.value;
  const chapters = [...new Set(ALLQ.filter(q => subject === "Mixed" || q.s === subject).map(q => q.c))];
  const prev = chapSel.value;
  chapSel.innerHTML = '<option value="All">All chapters</option>' +
    chapters.map(c => '<option value="' + c + '">' + c + '</option>').join("");
  if (chapters.includes(prev)) chapSel.value = prev;
}
function updatePoolInfo(){
  const n = currentPool().length;
  $("#qPoolInfo").textContent = n === 0
    ? "No questions match this combination — try another chapter or type."
    : n + " questions match your selection (subject · chapter · type).";
}
subjSel.addEventListener("change", () => { populateChapters(); updatePoolInfo(); });
if (modeSel) modeSel.addEventListener("change", () => { populateChapters(); updatePoolInfo(); });
if (chapSel) chapSel.addEventListener("change", updatePoolInfo);
populateChapters();
updatePoolInfo();
const statQ = $("#statQ");
if (statQ) statQ.textContent = ALLQ.length;

/* History (best score / tests taken, stored only in the browser) */
function loadHistory(){
  try { return JSON.parse(localStorage.getItem("sh-test-history") || "[]"); } catch(e){ return []; }
}
function renderHistory(){
  const h = loadHistory();
  $("#qHistory").textContent = h.length
    ? "🏆 Tests taken: " + h.length + " · Best: " + Math.max(...h.map(x => x.pct)) + "%"
    : "No tests yet — your best score will appear here after your first test.";
}
renderHistory();

/* ---------------- Start test ---------------- */
$("#qStartBtn").addEventListener("click", () => {
  const pool = shuffle(currentPool());
  if (!pool.length){ alert("No questions match this combination. Please choose another chapter or type."); return; }
  const want = parseInt(countSel.value, 10);
  const picked = pool.slice(0, Math.min(want, pool.length));
  const qs = picked.map(q => {
    const order = shuffle(q.o.map((_, i) => i));
    return { s:q.s, c:q.c || "General", x:q.x || "Practice", q:q.q, e:q.e, options: order.map(i => q.o[i]), answer: order.indexOf(q.a), chosen: -1 };
  });
  let seconds = -1; /* -1 = no timer */
  if (timerSel.value === "exam") seconds = qs.length * 60;
  if (timerSel.value === "relaxed") seconds = qs.length * 120;
  state = { qs, idx: 0, secondsLeft: seconds, totalSeconds: seconds, timerId: null, startedAt: Date.now() };
  window.__quizState = state;
  setupBox.classList.add("hidden");
  resultBox.classList.add("hidden");
  examBox.classList.remove("hidden");
  renderQuestion();
  if (seconds > 0){
    state.timerId = setInterval(() => {
      state.secondsLeft--;
      updateTimerUI();
      if (state.secondsLeft <= 0){ finishTest(true); }
    }, 1000);
  }
  updateTimerUI();
  examBox.scrollIntoView({behavior:"smooth", block:"start"});
});

function updateTimerUI(){
  const el = $("#exTimer");
  if (!state || state.totalSeconds < 0){ el.textContent = "No timer"; el.classList.remove("danger"); return; }
  el.textContent = fmt(state.secondsLeft);
  el.classList.toggle("danger", state.secondsLeft <= 60);
}

/* ---------------- Exam screen ---------------- */
function renderQuestion(){
  const q = state.qs[state.idx];
  $("#exSubject").textContent = q.s + " • " + q.c + (q.x && q.x !== "Practice" ? " • " + q.x : "");
  $("#exProgressText").textContent = "Question " + (state.idx+1) + " of " + state.qs.length;
  $("#exBar").style.width = ((state.idx) / state.qs.length * 100) + "%";
  $("#exQuestion").textContent = "Q" + (state.idx+1) + ". " + q.q;
  const box = $("#exOptions");
  box.innerHTML = "";
  q.options.forEach((opt, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "opt" + (q.chosen === i ? " selected" : "");
    b.setAttribute("aria-pressed", q.chosen === i ? "true" : "false");
    b.innerHTML = '<span class="opt-letter">' + LETTERS[i] + '</span><span></span>';
    b.children[1].textContent = opt;
    b.addEventListener("click", () => { q.chosen = i; renderQuestion(); });
    box.appendChild(b);
  });
  $("#exPrev").disabled = state.idx === 0;
  $("#exNext").textContent = (state.idx === state.qs.length-1) ? "Last question" : "Next →";
  renderPalette();
}
function renderPalette(){
  const pal = $("#exPalette");
  pal.innerHTML = "";
  state.qs.forEach((q, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = i+1;
    b.className = "pal-btn" + (q.chosen >= 0 ? " answered" : "") + (i === state.idx ? " current-btn" : "");
    b.addEventListener("click", () => { state.idx = i; renderQuestion(); });
    pal.appendChild(b);
  });
  const answered = state.qs.filter(q => q.chosen >= 0).length;
  $("#exAnswered").textContent = answered + " / " + state.qs.length + " answered";
}
$("#exPrev").addEventListener("click", () => { if (state.idx > 0){ state.idx--; renderQuestion(); } });
$("#exNext").addEventListener("click", () => { if (state.idx < state.qs.length-1){ state.idx++; renderQuestion(); } });
$("#exClear").addEventListener("click", () => { state.qs[state.idx].chosen = -1; renderQuestion(); });
$("#exSubmit").addEventListener("click", () => {
  const skipped = state.qs.filter(q => q.chosen < 0).length;
  if (skipped > 0 && !confirm("You have " + skipped + " unanswered question(s). Submit anyway?")) return;
  finishTest(false);
});

/* ---------------- Result & analysis ---------------- */
function finishTest(auto){
  if (!state) return;
  if (state.timerId) clearInterval(state.timerId);
  const qs = state.qs;
  let correct = 0, wrong = 0, skipped = 0;
  qs.forEach(q => {
    if (q.chosen < 0) skipped++;
    else if (q.chosen === q.answer) correct++;
    else wrong++;
  });
  const marks = correct*MARK_CORRECT + wrong*MARK_WRONG;
  const maxMarks = qs.length * MARK_CORRECT;
  const pct = Math.round(marks / maxMarks * 100);
  const accuracy = (correct+wrong) > 0 ? Math.round(correct/(correct+wrong)*100) : 0;
  const usedSec = state.totalSeconds > 0 ? Math.max(0, state.totalSeconds - state.secondsLeft) : Math.round((Date.now()-state.startedAt)/1000);

  /* subject-wise */
  const bySubj = {};
  qs.forEach(q => {
    bySubj[q.s] = bySubj[q.s] || {total:0, correct:0, attempted:0};
    bySubj[q.s].total++;
    if (q.chosen >= 0) bySubj[q.s].attempted++;
    if (q.chosen === q.answer) bySubj[q.s].correct++;
  });

  examBox.classList.add("hidden");
  resultBox.classList.remove("hidden");

  $("#resScore").textContent = marks + " / " + maxMarks + "  (" + pct + "%)" + (auto ? " · time up!" : "");
  $("#resAccuracy").textContent = accuracy + "%";
  $("#resCorrect").textContent = correct;
  $("#resWrong").textContent = wrong;
  $("#resSkipped").textContent = skipped;
  $("#resTime").textContent = fmt(usedSec);

  const subjBox = $("#resSubjects");
  subjBox.innerHTML = "";
  const weak = [];
  Object.keys(bySubj).forEach(s => {
    const d = bySubj[s];
    const p = d.total ? Math.round(d.correct/d.total*100) : 0;
    if (p < 70 && d.total >= 2) weak.push(s + " (" + p + "%)");
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = '<span class="bar-label"></span><span class="bar-track"><span class="bar-fill" style="width:' + p + '%"></span></span><span class="bar-val"></span>';
    row.children[0].textContent = s;
    row.children[2].textContent = d.correct + "/" + d.total;
    subjBox.appendChild(row);
  });
  $("#resWeak").textContent = weak.length
    ? "🎯 Focus next on: " + weak.join(", ") + " — practise these topics and retry."
    : "🎉 Great balance across subjects — keep this streak going!";

  const rev = $("#resReview");
  rev.innerHTML = "";
  qs.forEach((q, i) => {
    const status = q.chosen < 0 ? "skip" : (q.chosen === q.answer ? "ok" : "bad");
    const label = status === "ok" ? "✓ Correct (+4)" : status === "bad" ? "✕ Wrong (−1)" : "— Skipped (0)";
    const div = document.createElement("article");
    div.className = "review-item " + status;
    const your = q.chosen >= 0 ? LETTERS[q.chosen] + ". " + q.options[q.chosen] : "Not answered";
    div.innerHTML =
      '<p class="review-head"><b></b> <span class="review-badge ' + status + '">' + label + '</span></p>' +
      '<p class="review-line"></p><p class="review-line"></p><p class="review-line expl"></p>';
    div.querySelector("b").textContent = "Q" + (i+1) + " (" + q.s + " • " + q.c + (q.x && q.x !== "Practice" ? " • " + q.x : "") + ") " + q.q;
    const lines = div.querySelectorAll(".review-line");
    lines[0].textContent = "Your answer: " + your;
    lines[1].textContent = "Correct answer: " + LETTERS[q.answer] + ". " + q.options[q.answer];
    lines[2].textContent = "Why: " + q.e;
    rev.appendChild(div);
  });

  /* save history */
  const h = loadHistory();
  h.push({date:new Date().toISOString(), subject: subjSel.value, total: qs.length, correct, marks, pct});
  localStorage.setItem("sh-test-history", JSON.stringify(h.slice(-20)));
  renderHistory();

  resultBox.scrollIntoView({behavior:"smooth", block:"start"});
}
$("#resRetry").addEventListener("click", () => {
  resultBox.classList.add("hidden");
  examBox.classList.remove("hidden");
  state.qs.forEach(q => q.chosen = -1);
  state.idx = 0;
  state.secondsLeft = state.totalSeconds;
  state.startedAt = Date.now();
  if (state.timerId) clearInterval(state.timerId);
  if (state.totalSeconds > 0){
    state.timerId = setInterval(() => {
      state.secondsLeft--;
      updateTimerUI();
      if (state.secondsLeft <= 0){ finishTest(true); }
    }, 1000);
  }
  updateTimerUI(); renderQuestion();
  examBox.scrollIntoView({behavior:"smooth", block:"start"});
});
$("#resNew").addEventListener("click", () => {
  resultBox.classList.add("hidden");
  setupBox.classList.remove("hidden");
  setupBox.scrollIntoView({behavior:"smooth", block:"start"});
});
})();
