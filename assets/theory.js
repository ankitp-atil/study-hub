/* StudyHub — Theory lessons in 3 languages: English / Hinglish / Hindi
   Original simple explanations written for StudyHub, chapter-wise. */
(function(){
"use strict";
const $ = s => document.querySelector(s);

const THEORY = [
{ sub:"Physics", ch:"Current Electricity",
  en:{ points:[
    "<b>Electric current</b> is the flow of charge. I = Q/t, measured in <b>ampere (A)</b>.",
    "<b>Ohm's law:</b> V = IR. Resistance R = V/I, unit <b>ohm (Ω)</b>.",
    "<b>Series:</b> resistances simply add (same current). <b>Parallel:</b> 1/R = 1/R₁ + 1/R₂ (same voltage).",
    "<b>Electric power</b> P = VI = I²R = V²/R — this is why bulbs glow and heaters heat.",
    "<b>Kirchhoff's junction rule:</b> total current entering a junction = total current leaving (charge is conserved)."],
    formula:"V = IR &nbsp;•&nbsp; P = VI = I²R &nbsp;•&nbsp; Series: R = R₁+R₂ &nbsp;•&nbsp; Parallel: 1/R = 1/R₁+1/R₂",
    trick:"<b>Exam trick:</b> In parallel, the smallest resistance takes the largest current. In series, resistance always increases total."},
  hinglish:{ points:[
    "<b>Current</b> matlab charge ka flow. I = Q/t, unit hai <b>ampere (A)</b>.",
    "<b>Ohm's law:</b> V = IR. Resistance R = V/I hota hai, unit <b>ohm (Ω)</b>. Samjho — voltage push hai, resistance rukawat.",
    "<b>Series</b> me resistance seedha add ho jata hai (current same rehta hai). <b>Parallel</b> me 1/R = 1/R₁ + 1/R₂ lagta hai (voltage same).",
    "<b>Power</b> P = VI = I²R = V²/R. Bulb isiliye glow karta hai, heater isiliye garam hota hai — energy heat/light me badalti hai.",
    "<b>Kirchhoff rule:</b> junction me jitna current andar aaya, utna hi bahar jayega. Charge kahin gayab nahi hota!"],
    formula:"V = IR &nbsp;•&nbsp; P = VI = I²R &nbsp;•&nbsp; Series: R = R₁+R₂ &nbsp;•&nbsp; Parallel: 1/R = 1/R₁+1/R₂",
    trick:"<b>Exam trick:</b> Parallel circuit me sabse chhota resistance sabse zyada current khichta hai. Series me total resistance hamesha badhta hai, kabhi kam nahi."},
  hindi:{ points:[
    "<b>विद्युत धारा</b> आवेश के प्रवाह को कहते हैं। I = Q/t, मात्रक <b>एम्पियर (A)</b> है।",
    "<b>ओम का नियम:</b> V = IR। प्रतिरोध R = V/I, मात्रक <b>ओम (Ω)</b> है। वोल्टेज धक्का है, प्रतिरोध रुकावट।",
    "<b>श्रेणी (Series)</b> में प्रतिरोध सीधे जुड़ जाते हैं (धारा समान)। <b>समानांतर (Parallel)</b> में 1/R = 1/R₁ + 1/R₂ (वोल्टेज समान)।",
    "<b>विद्युत शक्ति</b> P = VI = I²R = V²/R। बल्ब इसी से जलता है और हीटर गर्म होता है।",
    "<b>किरचॉफ का नियम:</b> किसी संधि (junction) में अंदर आने वाली कुल धारा = बाहर जाने वाली कुल धारा। आवेश संरक्षित रहता है।"],
    formula:"V = IR &nbsp;•&nbsp; P = VI = I²R &nbsp;•&nbsp; श्रेणी: R = R₁+R₂ &nbsp;•&nbsp; समानांतर: 1/R = 1/R₁+1/R₂",
    trick:"<b>परीक्षा ट्रिक:</b> समानांतर परिपथ में सबसे छोटा प्रतिरोध सबसे अधिक धारा लेता है। श्रेणी में कुल प्रतिरोध हमेशा बढ़ता है।"} },

{ sub:"Physics", ch:"Ray Optics (Light)",
  en:{ points:[
    "<b>Law of reflection:</b> angle of incidence = angle of reflection (i = r), measured from the normal.",
    "<b>Mirror formula:</b> 1/f = 1/v + 1/u — always use the Cartesian sign convention carefully.",
    "<b>Lens power</b> P = 1/f (f in metres), unit <b>dioptre (D)</b>. Convex lens: positive power.",
    "<b>Total internal reflection:</b> light going denser → rarer with angle greater than the critical angle reflects fully inside.",
    "<b>Refraction:</b> light bends at boundaries; apparent depth is always less than real depth in water."],
    formula:"Mirror/Lens: 1/f = 1/v + 1/u &nbsp;•&nbsp; Power P = 1/f(m) &nbsp;•&nbsp; Snell: n₁sinθ₁ = n₂sinθ₂",
    trick:"<b>Exam trick:</b> TIR needs BOTH conditions — rarer medium AND angle > critical angle. Diamond sparkles because of TIR."},
  hinglish:{ points:[
    "<b>Reflection rule:</b> jitne angle se light aayi, utne hi angle pe wapas jayegi (i = r), normal se measure karo.",
    "<b>Mirror formula:</b> 1/f = 1/v + 1/u. Bas sign convention dhyan se lagana — yahin sabse zyada galti hoti hai!",
    "<b>Lens power</b> P = 1/f (f metre me hona chahiye), unit <b>dioptre (D)</b>. Convex lens ki power positive hoti hai.",
    "<b>Total internal reflection:</b> light denser se rarer me jaye aur angle critical angle se bada ho, toh light andar hi reflect ho jati hai. Diamond isiliye chamakta hai!",
    "<b>Refraction:</b> boundary pe light mudti hai. Paani me sikka hamesha upar utha hua (real se kam gehra) dikhta hai."],
    formula:"Mirror/Lens: 1/f = 1/v + 1/u &nbsp;•&nbsp; Power P = 1/f(m) &nbsp;•&nbsp; Snell: n₁sinθ₁ = n₂sinθ₂",
    trick:"<b>Exam trick:</b> TIR ke liye dono conditions chahiye — rarer medium + angle > critical angle. Ek bhi missing = TIR nahi hoga."},
  hindi:{ points:[
    "<b>परावर्तन नियम:</b> आपतन कोण = परावर्तन कोण (i = r), हमेशा अभिलंब से मापते हैं।",
    "<b>दर्पण सूत्र:</b> 1/f = 1/v + 1/u — चिह्न परिपाटी (sign convention) बहुत ध्यान से लगाएँ।",
    "<b>लेंस शक्ति</b> P = 1/f (f मीटर में), मात्रक <b>डायोप्टर (D)</b>। उत्तल लेंस की शक्ति धनात्मक होती है।",
    "<b>पूर्ण आंतरिक परावर्तन:</b> प्रकाश सघन → विरल माध्यम में जाए और कोण क्रांतिक कोण से बड़ा हो, तो पूरा परावर्तित हो जाता है।",
    "<b>अपवर्तन:</b> सीमा पर प्रकाश मुड़ता है। पानी में सिक्का हमेशा वास्तविक गहराई से ऊपर उठा दिखता है।"],
    formula:"दर्पण/लेंस: 1/f = 1/v + 1/u &nbsp;•&nbsp; शक्ति P = 1/f(m) &nbsp;•&nbsp; स्नैल: n₁sinθ₁ = n₂sinθ₂",
    trick:"<b>परीक्षा ट्रिक:</b> पूर्ण आंतरिक परावर्तन के लिए दोनों शर्तें चाहिए — विरल माध्यम और कोण > क्रांतिक कोण। हीरा इसी से चमकता है।"} },

{ sub:"Chemistry", ch:"Mole Concept",
  en:{ points:[
    "<b>One mole</b> = 6.022 × 10²³ particles (atoms, molecules or ions). This number is <b>Avogadro's number</b>.",
    "<b>Molar mass</b> is the mass of 1 mole, in g/mol — just add atomic masses (H₂O = 2×1 + 16 = 18 g/mol).",
    "<b>Moles = mass ÷ molar mass.</b> This single line solves most numericals.",
    "<b>Molarity</b> = moles of solute ÷ volume of solution in litres.",
    "<b>Empirical formula</b> = simplest whole-number ratio of atoms; molecular formula is its multiple."],
    formula:"n (mol) = m / M &nbsp;•&nbsp; Molarity = n / V(L) &nbsp;•&nbsp; 1 mol = 6.022 × 10²³ particles",
    trick:"<b>Exam trick:</b> Litres yaad rakho — molarity me volume <b>litres</b> me hota hai, mL me nahi. Pehle convert karo!"},
  hinglish:{ points:[
    "<b>Ek mole</b> matlab 6.022 × 10²³ particles — atom ho, molecule ho ya ion. Is number ko <b>Avogadro number</b> bolte hain.",
    "<b>Molar mass</b> = 1 mole ka mass (g/mol). Bas atomic masses jod do — jaise H₂O = 2×1 + 16 = 18 g/mol.",
    "<b>Moles = mass ÷ molar mass.</b> Bas ye ek line yaad kar lo, aadhe numericals isi se banenge.",
    "<b>Molarity</b> = solute ke moles ÷ solution ka volume (litres me!).",
    "<b>Empirical formula</b> = atoms ka sabse chhota ratio. Molecular formula usi ka multiple hota hai."],
    formula:"n (mol) = m / M &nbsp;•&nbsp; Molarity = n / V(L) &nbsp;•&nbsp; 1 mol = 6.022 × 10²³ particles",
    trick:"<b>Exam trick:</b> Volume hamesha <b>litres</b> me convert karo — mL me galti sabse common hai. 500 mL = 0.5 L, bas!"},
  hindi:{ points:[
    "<b>एक मोल</b> = 6.022 × 10²³ कण (परमाणु, अणु या आयन)। इस संख्या को <b>आवोगाद्रो संख्या</b> कहते हैं।",
    "<b>मोलर द्रव्यमान</b> = 1 मोल का द्रव्यमान (g/mol)। बस परमाणु द्रव्यमान जोड़ दीजिए — जैसे H₂O = 2×1 + 16 = 18 g/mol।",
    "<b>मोल = द्रव्यमान ÷ मोलर द्रव्यमान।</b> यही एक सूत्र आधे सवाल हल कर देता है।",
    "<b>मोलरता</b> = विलेय के मोल ÷ विलयन का आयतन (लीटर में)।",
    "<b>आनुभविक सूत्र</b> = परमाणुओं का सरलतम पूर्ण अनुपात; आणविक सूत्र उसका गुणज होता है।"],
    formula:"n (mol) = m / M &nbsp;•&nbsp; मोलरता = n / V(L) &nbsp;•&nbsp; 1 मोल = 6.022 × 10²³ कण",
    trick:"<b>परीक्षा ट्रिक:</b> आयतन हमेशा <b>लीटर</b> में बदलिए — mL वाली गलती सबसे आम है। 500 mL = 0.5 L, बस!"} },

{ sub:"Chemistry", ch:"Chemical Bonding",
  en:{ points:[
    "<b>Ionic bond:</b> one atom transfers electrons to another (metal → non-metal), e.g. NaCl.",
    "<b>Covalent bond:</b> atoms share electron pairs (e.g. H₂, CH₄). Single, double, triple bonds differ in length and strength.",
    "<b>VSEPR shapes:</b> CH₄ tetrahedral (109.5°), NH₃ pyramidal, H₂O bent, CO₂ linear.",
    "<b>Bond order</b> = number of shared pairs. Higher bond order = shorter, stronger bond (O₂ has bond order 2).",
    "<b>Hydrogen bonding</b> is a special weak force when H is attached to N, O or F — why water boils at such a high temperature."],
    formula:"CH₄ tetrahedral 109.5° • NH₃ pyramidal • H₂O bent • CO₂ linear • BF₃ trigonal planar",
    trick:"<b>Exam trick:</b> Shape yaad karne ka shortcut — 'CH₄ = 4 kone, NH₃ = 4 me se 1 lone pair, H₂O = 6 me se 2 lone pair'."},
  hinglish:{ points:[
    "<b>Ionic bond:</b> ek atom dusre ko electron de deta hai — metal se non-metal tak, jaise NaCl (namak).",
    "<b>Covalent bond:</b> atoms electron pair share karte hain, jaise H₂ aur CH₄. Single bond kamzor/lamba, triple bond strong/chhota.",
    "<b>VSEPR shapes:</b> CH₄ tetrahedral (109.5°), NH₃ pyramidal, H₂O bent, CO₂ seedha (linear).",
    "<b>Bond order</b> = share hue electron pairs ki sankhya. Zyada bond order matlab chhota aur strong bond (O₂ ka bond order 2 hai).",
    "<b>Hydrogen bonding:</b> jab H, N/O/F se juda ho toh ek khaas weak force banta hai — isiliye paani ka boiling point itna zyada hai!"],
    formula:"CH₄ tetrahedral 109.5° • NH₃ pyramidal • H₂O bent • CO₂ linear • BF₃ trigonal planar",
    trick:"<b>Exam trick:</b> Shape trick — CH₄ = 4 bonds, NH₃ = 3 bonds + 1 lone pair, H₂O = 2 bonds + 2 lone pairs. Lone pair angle ghata deta hai."},
  hindi:{ points:[
    "<b>आयनिक बंध:</b> एक परमाणु दूसरे को इलेक्ट्रॉन देता है (धातु → अधातु), जैसे NaCl (नमक)।",
    "<b>सहसंयोजक बंध:</b> परमाणु इलेक्ट्रॉन युग्म साझा करते हैं (जैसे H₂, CH₄)। एकल बंध लंबा व कमजोर, त्रि-बंध छोटा व मजबूत।",
    "<b>VSEPR आकृतियाँ:</b> CH₄ चतुष्फलकीय (109.5°), NH₃ पिरामिडी, H₂O मुड़ी हुई, CO₂ रैखिक।",
    "<b>बंध कोटि</b> = साझा किए गए इलेक्ट्रॉन युग्मों की संख्या। अधिक बंध कोटि = छोटा और मजबूत बंध (O₂ की बंध कोटि 2 है)।",
    "<b>हाइड्रोजन बंध:</b> जब H, N/O/F से जुड़ा हो तो विशेष दुर्बल बल बनता है — इसी से पानी का क्वथनांक इतना ऊँचा है।"],
    formula:"CH₄ चतुष्फलकीय 109.5° • NH₃ पिरामिडी • H₂O मुड़ी हुई • CO₂ रैखिक",
    trick:"<b>परीक्षा ट्रिक:</b> आकृति की ट्रिक — CH₄ = 4 बंध, NH₃ = 3 बंध + 1 अयुग्मी युग्म, H₂O = 2 बंध + 2 अयुग्मी युग्म। अयुग्मी युग्म कोण घटाता है।"} },

{ sub:"Chemistry", ch:"General Organic Chemistry (GOC)",
  en:{ points:[
    "<b>Inductive effect:</b> atoms pull shared electrons slightly — electronegativity decides the direction.",
    "<b>Carbocation stability:</b> tertiary (3°) &gt; secondary (2°) &gt; primary (1°) &gt; methyl — more alkyl groups, more stability.",
    "<b>Hyperconjugation</b> (no-bond resonance) explains the stability of carbocations and the ease of forming alkenes.",
    "<b>Electrophile</b> = electron-lover (positive centre). <b>Nucleophile</b> = nucleus-lover (electron-rich centre).",
    "<b>Isomers</b> have the same molecular formula but different structures — chain, position, functional and stereo types."],
    formula:"Carbocation stability: 3° > 2° > 1° > CH₃⁺ &nbsp;•&nbsp; Remember: more α-H → more hyperconjugation",
    trick:"<b>Exam trick:</b> 'Stable carbocation' aate hi turant tertiary wala option dhoondo — 80% sawalon me yahi answer hota hai."},
  hinglish:{ points:[
    "<b>Inductive effect:</b> electron bachcha apni taraf thoda kheenchta hai — kis taraf kheenchga, ye electronegativity decide karti hai.",
    "<b>Carbocation stability:</b> tertiary (3°) &gt; secondary (2°) &gt; primary (1°) &gt; methyl. Zyada alkyl group = zyada stability.",
    "<b>Hyperconjugation</b> se carbocation ko stability milti hai aur alkene aasani se banta hai — numerical/linkage sawalon me ye pakka aata hai.",
    "<b>Electrophile</b> = electron ka bhukha (positive centre). <b>Nucleophile</b> = nucleus ka bhukha (electron-rich centre). Naam ulta lagta hai, dhyan se!",
    "<b>Isomers:</b> same formula, alag structure — chain, position, functional aur stereo isomers."],
    formula:"Carbocation stability: 3° > 2° > 1° > CH₃⁺ &nbsp;•&nbsp; Zyada α-H = zyada hyperconjugation = zyada stability",
    trick:"<b>Exam trick:</b> 'Most stable carbocation' dikhe toh turant tertiary (3°) wala option tick karo — aksar yahi sahi hota hai."},
  hindi:{ points:[
    "<b>प्रेरणिक प्रभाव:</b> परमाणु साझा इलेक्ट्रॉनों को अपनी ओर हल्का खींचता है — दिशा विद्युत-ऋणात्मकता तय करती है।",
    "<b>कार्बोकैटायन स्थिरता:</b> तृतीयक (3°) &gt; द्वितीयक (2°) &gt; प्राथमिक (1°) &gt; मेथिल — जितने अधिक ऐल्किल समूह, उतनी अधिक स्थिरता।",
    "<b>अतिसंयुग्मन (hyperconjugation)</b> कार्बोकैटायन की स्थिरता और ऐल्कीन बनने की सुगमता समझाता है।",
    "<b>इलेक्ट्रॉनस्नेही</b> = इलेक्ट्रॉन का प्रेमी (धनात्मक केंद्र)। <b>नाभिकस्नेही</b> = नाभिक का प्रेमी (इलेक्ट्रॉन-समृद्ध केंद्र)।",
    "<b>समावयव:</b> समान आणविक सूत्र, भिन्न संरचना — श्रृंखला, स्थिति, क्रियात्मक व त्रिविम प्रकार।"],
    formula:"कार्बोकैटायन स्थिरता: 3° > 2° > 1° > CH₃⁺ &nbsp;•&nbsp; अधिक α-H = अधिक अतिसंयुग्मन = अधिक स्थिरता",
    trick:"<b>परीक्षा ट्रिक:</b> 'सर्वाधिक स्थायी कार्बोकैटायन' दिखते ही तृतीयक (3°) विकल्प खोजिए — अधिकांश प्रश्नों में यही उत्तर होता है।"} },

{ sub:"Maths", ch:"Calculus: Limits & Derivatives",
  en:{ points:[
    "<b>Limit:</b> the value a function approaches as x → a. Base limit: sin x / x → 1 as x → 0.",
    "<b>Derivative</b> = rate of change = slope of the tangent at a point.",
    "<b>Power rule:</b> d/dx (xⁿ) = n·xⁿ⁻¹. Derivative of a constant is zero.",
    "<b>Chain rule:</b> for a function inside a function, differentiate outside, then inside: d/dx f(g(x)) = f′(g(x))·g′(x).",
    "<b>Maxima/minima:</b> where derivative = 0 — the curve turns there. <b>Integral</b> is the reverse of derivative (area under curve)."],
    formula:"d/dx xⁿ = n·xⁿ⁻¹ &nbsp;•&nbsp; (sin x)′ = cos x &nbsp;•&nbsp; (eˣ)′ = eˣ &nbsp;•&nbsp; ∫xⁿdx = xⁿ⁺¹/(n+1) + C",
    trick:"<b>Exam trick:</b> Derivative me constant gayab ho jata hai, integral me '+C' mat bhoolna — yahi dono sabse common mistakes hain."},
  hinglish:{ points:[
    "<b>Limit</b> matlab function x ke a ke paas jaane par kis value ki taraf badhta hai. Sabse famous: sin x / x → 1 (jab x → 0).",
    "<b>Derivative</b> = rate of change = us point par tangent ki slope. Matlab function kitni tez badal raha hai.",
    "<b>Power rule:</b> d/dx (xⁿ) = n·xⁿ⁻¹. Aur constant ka derivative hamesha <b>zero</b> hota hai — constant gayab!",
    "<b>Chain rule:</b> andar function ke andar function ho toh bahar wala, phir andar wala differentiate karo: f′(g(x))·g′(x).",
    "<b>Maxima/minima:</b> jahan derivative = 0, wahan curve mudta hai. <b>Integral</b> derivative ka ulta hai — curve ke neeche wala area."],
    formula:"d/dx xⁿ = n·xⁿ⁻¹ &nbsp;•&nbsp; (sin x)′ = cos x &nbsp;•&nbsp; (eˣ)′ = eˣ &nbsp;•&nbsp; ∫xⁿdx = xⁿ⁺¹/(n+1) + C",
    trick:"<b>Exam trick:</b> Derivative me constant gayab, integral me '+C' pakka likho. Ye do mistakes har saal marks kaat-ti hain!"},
  hindi:{ points:[
    "<b>सीमा (Limit):</b> x → a पर फलन जिस मान की ओर बढ़ता है। मूल सीमा: x → 0 पर sin x / x → 1।",
    "<b>अवकलज (Derivative)</b> = परिवर्तन की दर = उस बिंदु पर स्पर्श रेखा की प्रवणता (slope)।",
    "<b>घात नियम:</b> d/dx (xⁿ) = n·xⁿ⁻¹। अचर का अवकलज हमेशा <b>शून्य</b> होता है।",
    "<b>श्रृंखला नियम:</b> फलन के अंदर फलन हो तो पहले बाहर, फिर अंदर का अवकलन: f′(g(x))·g′(x)।",
    "<b>उच्चिष्ठ/निम्निष्ठ:</b> जहाँ अवकलज = 0, वहाँ वक्र मुड़ता है। <b>समाकल</b> अवकलज का उल्टा है (वक्र के नीचे का क्षेत्रफल)।"],
    formula:"d/dx xⁿ = n·xⁿ⁻¹ &nbsp;•&nbsp; (sin x)′ = cos x &nbsp;•&nbsp; (eˣ)′ = eˣ &nbsp;•&nbsp; ∫xⁿdx = xⁿ⁺¹/(n+1) + C",
    trick:"<b>परीक्षा ट्रिक:</b> अवकलज में अचर गायब हो जाता है, समाकल में '+C' कभी न भूलें — यही दो सबसे आम गलतियाँ हैं।"} },

{ sub:"Maths", ch:"Coordinate Geometry",
  en:{ points:[
    "<b>Distance formula:</b> between (x₁,y₁) and (x₂,y₂) — the square root of (Δx)² + (Δy)².",
    "<b>Midpoint formula:</b> average of x's and average of y's — ((x₁+x₂)/2, (y₁+y₂)/2).",
    "<b>Slope</b> m = (y₂−y₁)/(x₂−x₁) — how steep the line is. Parallel lines have equal slopes.",
    "<b>Straight line:</b> y = mx + c, where m is slope and c is the y-intercept.",
    "<b>Circle:</b> (x−h)² + (y−k)² = r² has centre (h, k) and radius r."],
    formula:"Distance = √[(x₂−x₁)² + (y₂−y₁)²] &nbsp;•&nbsp; Slope m = Δy/Δx &nbsp;•&nbsp; Midpoint = ((x₁+x₂)/2, (y₁+y₂)/2)",
    trick:"<b>Exam trick:</b> Distance sawal me aksar 3-4-5 triangle chhupa hota hai — answer 5, 10, 15 type hi hoga, pareshan mat hona."},
  hinglish:{ points:[
    "<b>Distance formula:</b> do points (x₁,y₁) aur (x₂,y₂) ke beech ki doori = √[(Δx)² + (Δy)²].",
    "<b>Midpoint:</b> x ka average aur y ka average — ((x₁+x₂)/2, (y₁+y₂)/2). Dono points ko jodo, 2 se baanto, bas.",
    "<b>Slope</b> m = (y₂−y₁)/(x₂−x₁) matlab line kitni tedhi hai. Parallel lines ki slope hamesha equal hoti hai.",
    "<b>Straight line:</b> y = mx + c — m slope hai, c y-intercept (line y-axis ko kahan kaat-ti hai).",
    "<b>Circle:</b> (x−h)² + (y−k)² = r² ka centre (h, k) aur radius r. Sign ulta dhyan dena — minus wala hi centre hai!"],
    formula:"Distance = √[(x₂−x₁)² + (y₂−y₁)²] &nbsp;•&nbsp; Slope m = Δy/Δx &nbsp;•&nbsp; Midpoint = ((x₁+x₂)/2, (y₁+y₂)/2)",
    trick:"<b>Exam trick:</b> Distance wale sawal me aksar 3-4-5 triangle chhupa hota hai — answer 5, 10, 15 jaisa hi aayega."},
  hindi:{ points:[
    "<b>दूरी सूत्र:</b> (x₁,y₁) और (x₂,y₂) के बीच की दूरी = √[(Δx)² + (Δy)²]।",
    "<b>मध्यबिंदु सूत्र:</b> x का औसत और y का औसत — ((x₁+x₂)/2, (y₁+y₂)/2)।",
    "<b>प्रवणता (Slope)</b> m = (y₂−y₁)/(x₂−x₁) — रेखा कितनी ढलानदार है। समानांतर रेखाओं की प्रवणता समान होती है।",
    "<b>सरल रेखा:</b> y = mx + c, जहाँ m प्रवणता और c y-अंतःखंड है।",
    "<b>वृत्त:</b> (x−h)² + (y−k)² = r² का केंद्र (h, k) और त्रिज्या r है।"],
    formula:"दूरी = √[(x₂−x₁)² + (y₂−y₁)²] &nbsp;•&nbsp; प्रवणता m = Δy/Δx &nbsp;•&nbsp; मध्यबिंदु = ((x₁+x₂)/2, (y₁+y₂)/2)",
    trick:"<b>परीक्षा ट्रिक:</b> दूरी के प्रश्नों में अक्सर 3-4-5 त्रिभुज छिपा होता है — उत्तर 5, 10, 15 जैसा ही आएगा।"} },

{ sub:"Maths", ch:"Quadratic Equations",
  en:{ points:[
    "<b>Standard form:</b> ax² + bx + c = 0, with a ≠ 0.",
    "<b>Discriminant</b> D = b² − 4ac decides the roots: D &gt; 0 two distinct real roots; D = 0 equal roots; D &lt; 0 no real roots.",
    "<b>Vieta's formulas:</b> sum of roots = −b/a, product of roots = c/a — questions love asking these directly.",
    "<b>Factorisation:</b> split the middle term so the two numbers multiply to ac and add to b.",
    "<b>Graph</b> is a parabola; it opens upward when a &gt; 0 and downward when a &lt; 0."],
    formula:"x = [−b ± √D] / 2a &nbsp;•&nbsp; D = b²−4ac &nbsp;•&nbsp; Sum = −b/a &nbsp;•&nbsp; Product = c/a",
    trick:"<b>Exam trick:</b> 'Roots ka nature' puche toh pehle D nikalo. 'Sum/product' puche toh Vieta — equation solve karne ki zaroorat hi nahi!"},
  hinglish:{ points:[
    "<b>Standard form:</b> ax² + bx + c = 0, jahan a ≠ 0 hona chahiye.",
    "<b>Discriminant</b> D = b² − 4ac roots ki nature batata hai: D &gt; 0 matlab do alag real roots, D = 0 matlab roots equal, D &lt; 0 matlab koi real root nahi.",
    "<b>Vieta formulas:</b> roots ka sum = −b/a, product = c/a. PYQ me ye seedha-seedha poochha jata hai — ratta pakka rakho!",
    "<b>Factorisation:</b> middle term ko aise todo ki dono numbers ka product ac aaye aur sum b aaye.",
    "<b>Graph</b> ek parabola hota hai — bowl shape. a &gt; 0 toh upar khulta hai, a &lt; 0 toh neeche."],
    formula:"x = [−b ± √D] / 2a &nbsp;•&nbsp; D = b²−4ac &nbsp;•&nbsp; Sum = −b/a &nbsp;•&nbsp; Product = c/a",
    trick:"<b>Exam trick:</b> 'Nature of roots' puche toh pehle D nikalo. 'Sum/product' puche toh Vieta lagao — poora equation solve karne ki tension hi nahi!"},
  hindi:{ points:[
    "<b>मानक रूप:</b> ax² + bx + c = 0, जहाँ a ≠ 0।",
    "<b>विविक्तकर (Discriminant)</b> D = b² − 4ac मूलों की प्रकृति बताता है: D &gt; 0 दो भिन्न वास्तविक मूल, D = 0 समान मूल, D &lt; 0 कोई वास्तविक मूल नहीं।",
    "<b>वीटा सूत्र:</b> मूलों का योग = −b/a, गुणनफल = c/a — PYQ में सीधे पूछा जाता है।",
    "<b>गुणनखंड:</b> मध्य पद को ऐसे तोड़ें कि दोनों संख्याओं का गुणनफल ac और योग b आए।",
    "<b>ग्राफ</b> एक परवलय होता है; a &gt; 0 पर ऊपर खुलता है, a &lt; 0 पर नीचे।"],
    formula:"x = [−b ± √D] / 2a &nbsp;•&nbsp; D = b²−4ac &nbsp;•&nbsp; योग = −b/a &nbsp;•&nbsp; गुणनफल = c/a",
    trick:"<b>परीक्षा ट्रिक:</b> 'मूलों की प्रकृति' पूछे तो पहले D निकालें। 'योग/गुणनफल' पूछे तो वीटा लगाएँ — समीकरण हल करने की जरूरत ही नहीं!"} },

{ sub:"Biology", ch:"Cell: The Unit of Life",
  en:{ points:[
    "<b>Cell theory:</b> all living organisms are made of cells, and every cell comes from a pre-existing cell.",
    "<b>Nucleus</b> — the control centre, holds DNA. <b>Mitochondria</b> — powerhouse, makes energy (ATP).",
    "<b>Ribosome</b> — protein factory. <b>Lysosome</b> — digestion bag ('suicide bag' of the cell).",
    "<b>Chloroplast</b> (plants only) — site of photosynthesis. <b>G vacuole</b> stores sap; small in animals, large in plants.",
    "<b>Prokaryotic cell</b> (bacteria): no true nucleus, circular DNA. <b>Eukaryotic cell</b>: membrane-bound nucleus and organelles."],
    formula:"Nucleus = control • Mitochondria = energy • Ribosome = protein • Lysosome = digestion • Chloroplast = photosynthesis",
    trick:"<b>Exam trick:</b> 'Powerhouse', 'suicide bag', 'protein factory' — ye teen nicknames NEET me baar-baar aate hain. Pakka yaad kar lo!"},
  hinglish:{ points:[
    "<b>Cell theory:</b> saari living cheezein cells se bani hain, aur har nayi cell purani cell se hi banti hai.",
    "<b>Nucleus</b> — boss/control centre, DNA yahin rehta hai. <b>Mitochondria</b> — powerhouse, energy (ATP) banata hai.",
    "<b>Ribosome</b> — protein ki factory. <b>Lysosome</b> — digestion wala bag, isiliye ise 'suicide bag' bolte hain.",
    "<b>Chloroplast</b> sirf plants me hota hai — photosynthesis yahin hoti hai. Vacuole plants me bada, animals me chhota ya absent.",
    "<b>Prokaryotic cell</b> (bacteria): true nucleus nahi, DNA gol ghumta hai. <b>Eukaryotic:</b> proper nucleus + organelles ke saath."],
    formula:"Nucleus = control • Mitochondria = energy • Ribosome = protein • Lysosome = digestion • Chloroplast = photosynthesis",
    trick:"<b>Exam trick:</b> 'Powerhouse', 'suicide bag', 'protein factory' — ye teen nicknames NEET me baar-baar aate hain. Pakka yaad kar lo!"},
  hindi:{ points:[
    "<b>कोशिका सिद्धांत:</b> सभी जीवित जीव कोशिकाओं से बने हैं, और प्रत्येक नई कोशिका पूर्व-विद्यमान कोशिका से बनती है।",
    "<b>केंद्रक</b> — नियंत्रण केंद्र, DNA यहीं रहता है। <b>माइटोकॉन्ड्रिया</b> — ऊर्जा-गृह, ATP बनाता है।",
    "<b>राइबोसोम</b> — प्रोटीन की फैक्टरी। <b>लाइसोसोम</b> — पाचन की थैली ('आत्मघाती थैली')।",
    "<b>क्लोरोप्लास्ट</b> (केवल पादपों में) — प्रकाश संश्लेषण का स्थल। रिक्तिका पादपों में बड़ी होती है।",
    "<b>प्रोकैरियोटिक कोशिका</b> (जीवाणु): कोई वास्तविक केंद्रक नहीं, वृत्ताकार DNA। <b>यूकैरियोटिक:</b> झिल्ली-बद्ध केंद्रक व अंगक।"],
    formula:"केंद्रक = नियंत्रण • माइटोकॉन्ड्रिया = ऊर्जा • राइबोसोम = प्रोटीन • लाइसोसोम = पाचन • क्लोरोप्लास्ट = प्रकाश संश्लेषण",
    trick:"<b>परीक्षा ट्रिक:</b> 'Powerhouse', 'suicide bag', 'protein factory' — ये तीन उपनाम NEET में बार-बार आते हैं। पक्का याद कर लो!"} },

{ sub:"Biology", ch:"Molecular Basis of Inheritance",
  en:{ points:[
    "<b>DNA double helix</b> (Watson &amp; Crick): two strands, bases pair — <b>A with T</b> (2 hydrogen bonds), <b>G with C</b> (3 bonds).",
    "<b>Replication</b> is <b>semi-conservative</b>: each new DNA keeps one old strand and one new strand.",
    "<b>Central dogma:</b> DNA → RNA → Protein. DNA copies to RNA (transcription), RNA builds protein (translation).",
    "<b>Gene</b> = a DNA segment that codes for a protein (or functional RNA). A <b>mutation</b> is a change in DNA sequence.",
    "<b>Chromosomes:</b> DNA is packaged around histone proteins — without this packing, 2 metres of DNA would never fit inside a cell!"],
    formula:"A = T (2 bonds) • G ≡ C (3 bonds) • DNA → RNA → Protein",
    trick:"<b>Exam trick:</b> 'A=T, G=C' yaad rakho aur 'semiconservative' shabd — Meselson-Stahl experiment NEET ka favourite hai."},
  hinglish:{ points:[
    "<b>DNA double helix</b> (Watson &amp; Crick): do strands ghutli ki tarah lipte hue. Bases pair karte hain — <b>A ke saath T</b> (2 hydrogen bonds), <b>G ke saath C</b> (3 bonds).",
    "<b>Replication</b> <b>semi-conservative</b> hoti hai: naye DNA me ek purani strand + ek nayi strand. Meselson-Stahl experiment ne prove kiya tha.",
    "<b>Central dogma:</b> DNA → RNA → Protein. DNA se RNA banta hai (transcription), RNA se protein banta hai (translation).",
    "<b>Gene</b> = DNA ka wo hissa jo protein ka code deta hai. DNA sequence me change = <b>mutation</b>.",
    "<b>Chromosome:</b> DNA histone protein ke chaaron lapeta hota hai — warna 2 metre lambi DNA cell ke andar fit hi nahi hoti!"],
    formula:"A = T (2 bonds) • G ≡ C (3 bonds) • DNA → RNA → Protein",
    trick:"<b>Exam trick:</b> 'A=T, G=C' ratta pakka rakho, aur 'semiconservative' shabd pakka kar lo — Meselson-Stahl NEET ka all-time favourite hai."},
  hindi:{ points:[
    "<b>DNA द्वि-कुंडलिनी</b> (वाटसन व क्रिक): दो रज्जुक, क्षार युग्म बनाते हैं — <b>A के साथ T</b> (2 हाइड्रोजन बंध), <b>G के साथ C</b> (3 बंध)।",
    "<b>प्रतिकृति</b> <b>अर्ध-संरक्षी</b> होती है: प्रत्येक नए DNA में एक पुरानी रज्जुक और एक नई रज्जुक रहती है।",
    "<b>केंद्रीय सिद्धांत:</b> DNA → RNA → प्रोटीन। RNA बनना अनुलेखन (transcription), प्रोटीन बनना अनुवादन (translation) है।",
    "<b>जीन</b> = DNA का वह खंड जो प्रोटीन (या क्रियात्मक RNA) का कोड देता है। DNA क्रम में परिवर्तन = <b>उत्परिवर्तन</b>।",
    "<b>गुणसूत्र:</b> DNA हिस्टोन प्रोटीन के चारों ओर लिपटा होता है — बिना इस पैकिंग के 2 मीटर लंबी DNA कोशिका में समा ही नहीं सकती!"],
    formula:"A = T (2 बंध) • G ≡ C (3 बंध) • DNA → RNA → प्रोटीन",
    trick:"<b>परीक्षा ट्रिक:</b> 'A=T, G=C' पक्का याद रखें और 'अर्ध-संरक्षी' शब्द भी — मेसल्सन-स्टाहल प्रयोग NEET का सर्वकालिक प्रिय है।"} },
];

let lang = "hinglish";

function subjects(){ return [...new Set(THEORY.map(t => t.sub))]; }
function chaptersFor(sub){ return THEORY.filter(t => t.sub === sub); }

function renderTheory(){
  const sub = $("#thSubject").value;
  const chapSel = $("#thChapter");
  const list = chaptersFor(sub);
  if (!list.some(t => t.ch === chapSel.value)){
    chapSel.innerHTML = list.map(t => '<option value="' + t.ch + '">' + t.ch + '</option>').join("");
  }
  const entry = list.find(t => t.ch === chapSel.value) || list[0];
  if (!entry) return;
  chapSel.value = entry.ch;
  const L = entry[lang] || entry.en;
  $("#thTitle").textContent = entry.sub + " · " + entry.ch;
  $("#thPoints").innerHTML = L.points.map(p => "<li>" + p + "</li>").join("");
  $("#thFormula").innerHTML = "<b>" + (lang === "hindi" ? "प्रमुख सूत्र:" : lang === "hinglish" ? "Formula yaad rakho:" : "Key formulas:") + "</b><br>" + L.formula;
  $("#thTrick").innerHTML = L.trick;
  const total = THEORY.reduce((n, t) => n + t[lang].points.length, 0);
  $("#thCount").textContent = "📖 " + THEORY.length + " chapters · " + total + " key points · language: " + lang;
}

$("#thSubject").addEventListener("change", () => { $("#thChapter").innerHTML = ""; renderTheory(); });
$("#thChapter").addEventListener("change", renderTheory);
document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    lang = btn.dataset.lang;
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b === btn));
    renderTheory();
  });
});

/* keep subject select order: Physics, Chemistry, Maths, Biology (already in HTML) */
renderTheory();
window.__THEORY__ = THEORY;
})();
