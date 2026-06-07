// ─── MOCK PYQ DATA for UPSC DNA ───────────────────────────────────────────
// 50+ questions across exams, subjects, years, difficulty levels

export type QuestionOption = { key: "A" | "B" | "C" | "D"; text: string };
export type DifficultyLevel = "Easy" | "Medium" | "Hard" | "Very Hard";
export type QuestionTag =
  | "Statement-Based"
  | "Elimination-Heavy"
  | "Trap Question"
  | "Analytical"
  | "Factual"
  | "Current-Static Link"
  | "Multi-Concept"
  | "Time-Consuming"
  | "High Guessability"
  | "Conceptual";

export interface PYQQuestion {
  id: string;
  exam: string;
  year: number;
  subject: string;
  topic: string;
  subtopic: string;
  difficulty: DifficultyLevel;
  conceptualDepth: 1 | 2 | 3 | 4 | 5;
  tags: QuestionTag[];
  question: string;
  options: QuestionOption[];
  correctAnswer: "A" | "B" | "C" | "D";
  explanation: string;
  eliminationLogic: string;
  commonMistake: string;
  bookmarked?: boolean;
  attempted?: boolean;
  userAnswer?: "A" | "B" | "C" | "D";
}

export const MOCK_PYQS: PYQQuestion[] = [
  {
    id: "pyq-001",
    exam: "UPSC CSE",
    year: 2023,
    subject: "Indian Polity",
    topic: "Constitutional Bodies",
    subtopic: "Election Commission",
    difficulty: "Medium",
    conceptualDepth: 3,
    tags: ["Statement-Based", "Elimination-Heavy"],
    question:
      "With reference to the Election Commission of India, consider the following statements:\n1. It is a constitutional body established under Article 324.\n2. The Chief Election Commissioner can be removed only through impeachment by Parliament.\n3. The Election Commission has the power to postpone elections in a State on grounds of natural calamity.\n\nWhich of the statements given above is/are correct?",
    options: [
      { key: "A", text: "1 only" },
      { key: "B", text: "1 and 2 only" },
      { key: "C", text: "1 and 3 only" },
      { key: "D", text: "1, 2 and 3" },
    ],
    correctAnswer: "C",
    explanation:
      "Statement 1 is correct: ECI is established under Article 324 of the Constitution. Statement 2 is incorrect: The CEC can be removed only through a process similar to that of a Supreme Court judge (address by both Houses of Parliament), not through impeachment per se. Statement 3 is correct: The ECI has broad superintendence powers including postponing elections in extraordinary circumstances.",
    eliminationLogic:
      "Statement 2 uses the word 'impeachment' which is specifically for the President. The CEC removal procedure is different — this is a classic trap. Eliminate B and D. Between A and C, statement 3 about postponing elections is a recognized power of ECI, so C is correct.",
    commonMistake:
      "Candidates confuse 'removal like SC judge' with 'impeachment'. Impeachment is specifically for the President of India.",
  },
  {
    id: "pyq-002",
    exam: "UPSC CSE",
    year: 2022,
    subject: "Indian History",
    topic: "Modern History",
    subtopic: "Indian National Congress",
    difficulty: "Hard",
    conceptualDepth: 4,
    tags: ["Multi-Concept", "Analytical", "Trap Question"],
    question:
      "Which of the following factors distinguished the Indian National Congress under Bal Gangadhar Tilak from that under Gopal Krishna Gokhale?\n1. Tilak emphasized Swaraj as the goal while Gokhale preferred social reform first.\n2. Tilak advocated mass agitation while Gokhale relied on constitutional methods.\n3. Tilak used Hindu festivals as political tools; Gokhale was secular in approach.\n\nSelect the correct answer using the code given below:",
    options: [
      { key: "A", text: "1 and 2 only" },
      { key: "B", text: "2 and 3 only" },
      { key: "C", text: "1, 2 and 3" },
      { key: "D", text: "1 and 3 only" },
    ],
    correctAnswer: "C",
    explanation:
      "All three statements are broadly correct distinctions. Tilak's 'Swaraj is my birthright' vs Gokhale's 'social reform before political freedom' (statement 1). Tilak's mass mobilization vs Gokhale's constitutional petitions (statement 2). Tilak's use of Ganesh Chaturthi and Shivaji festival for political mobilization vs Gokhale's secular approach through Servants of India Society (statement 3).",
    eliminationLogic:
      "When all statements seem plausible, look for any absolute error. Statement 3 about Tilak using Hindu festivals is historically documented. Statement 2 about methods is clearly different. Statement 1 about goals is the core Extremist-Moderate divide. All correct → C.",
    commonMistake:
      "Many candidates are unsure about Statement 3 and pick A or D. Tilak's use of Ganesh Utsav and Shivaji Mahotsav for political mobilization is well-documented.",
  },
  {
    id: "pyq-003",
    exam: "UPSC CSE",
    year: 2023,
    subject: "Geography",
    topic: "Physical Geography",
    subtopic: "Monsoon",
    difficulty: "Medium",
    conceptualDepth: 3,
    tags: ["Conceptual", "Analytical"],
    question:
      "The 'burst of monsoon' phenomenon over the Indian subcontinent is best explained by which of the following?",
    options: [
      { key: "A", text: "Sudden intensification of the Inter-Tropical Convergence Zone (ITCZ) and the development of a strong low-pressure area over the Thar Desert" },
      { key: "B", text: "Movement of the jet stream from south of the Himalayas to north of the Tibetan plateau" },
      { key: "C", text: "Formation of tropical cyclones in the Bay of Bengal that push moisture inland" },
      { key: "D", text: "Rapid cooling of the Arabian Sea surface causing sudden moisture release" },
    ],
    correctAnswer: "B",
    explanation:
      "The burst of monsoon is primarily explained by the northward shift of the subtropical westerly jet stream from south of the Himalayas to north of the Tibetan plateau. This shift, combined with the development of the tropical easterly jet stream over peninsular India, facilitates the rapid onset of the SW monsoon. The ITCZ movement is associated with monsoon onset but the 'burst' phenomenon is linked to the jet stream shift.",
    eliminationLogic:
      "Option A describes general monsoon conditions, not the 'burst' specifically. Option C (cyclones) is a distractor. Option D is incorrect — Arabian Sea cooling would inhibit evaporation. Option B about jet stream shift is the scientifically accepted explanation for the sudden onset/burst.",
    commonMistake:
      "Many candidates pick A because ITCZ and Thar low-pressure are commonly mentioned in monsoon discussions. The 'burst' specifically refers to the sudden onset mechanism linked to the jet stream.",
  },
  {
    id: "pyq-004",
    exam: "UPSC CSE",
    year: 2021,
    subject: "Economy",
    topic: "Banking & Finance",
    subtopic: "RBI & Monetary Policy",
    difficulty: "Hard",
    conceptualDepth: 4,
    tags: ["Statement-Based", "Trap Question", "Conceptual"],
    question:
      "Consider the following statements about the Monetary Policy Committee (MPC) of India:\n1. The MPC is established under the RBI Act, 1934.\n2. It consists of 6 members, of which 3 are from the RBI and 3 are external members appointed by the Government.\n3. The Governor of RBI has a casting vote in case of a tie.\n4. MPC decisions are legally binding on the RBI.\n\nWhich of the above statements are correct?",
    options: [
      { key: "A", text: "1, 2 and 3 only" },
      { key: "B", text: "1, 3 and 4 only" },
      { key: "C", text: "2 and 4 only" },
      { key: "D", text: "1, 2, 3 and 4" },
    ],
    correctAnswer: "D",
    explanation:
      "All four statements are correct. MPC is established under Section 45ZB of the RBI Act (Statement 1). It has 6 members: Governor, Deputy Governor (monetary policy), one RBI officer + 3 external members (Statement 2). Governor has casting vote in tie (Statement 3). MPC decisions on policy rate are binding on RBI (Statement 4).",
    eliminationLogic:
      "This is a 'how many are correct' question where all happen to be correct — a classic UPSC trap. Candidates who are unsure about Statement 4 (MPC binding on RBI) often eliminate D. But the RBI Amendment Act 2016 explicitly makes MPC decisions binding on RBI regarding the policy repo rate.",
    commonMistake:
      "Most candidates doubt Statement 4 thinking RBI has autonomy. But MPC decisions specifically on the benchmark interest rate are indeed binding on RBI under the 2016 amendment.",
  },
  {
    id: "pyq-005",
    exam: "UPSC CSE",
    year: 2022,
    subject: "Environment",
    topic: "Biodiversity",
    subtopic: "Conservation",
    difficulty: "Easy",
    conceptualDepth: 2,
    tags: ["Factual", "High Guessability"],
    question:
      "Which of the following is/are the characteristic features of a biosphere reserve?\n1. It has a core zone that is strictly protected.\n2. It includes a buffer zone where limited human activities are permitted.\n3. A transition/cooperation zone allows sustainable development and human habitation.\n\nSelect the correct answer:",
    options: [
      { key: "A", text: "1 only" },
      { key: "B", text: "1 and 2 only" },
      { key: "C", text: "2 and 3 only" },
      { key: "D", text: "1, 2 and 3" },
    ],
    correctAnswer: "D",
    explanation:
      "All three are correct features of a Biosphere Reserve under UNESCO's Man and Biosphere (MAB) program. The zonation includes: Core Zone (strictly protected), Buffer Zone (limited research/tourism), and Transition/Cooperation Zone (sustainable use, human settlements).",
    eliminationLogic:
      "This is a straightforward factual question. All three features are standard characteristics of biosphere reserves. The answer is D. Start with statement 1 (clearly correct), then 2 (clearly correct), then 3 (correct) → D.",
    commonMistake:
      "Some candidates confuse National Parks with Biosphere Reserves. National Parks don't have the three-zone system.",
  },
  {
    id: "pyq-006",
    exam: "UPSC CSE",
    year: 2023,
    subject: "Science & Technology",
    topic: "Space Technology",
    subtopic: "ISRO Missions",
    difficulty: "Medium",
    conceptualDepth: 3,
    tags: ["Current-Static Link", "Factual"],
    question:
      "With reference to Chandrayaan-3 mission, which of the following statements is/are correct?\n1. Chandrayaan-3 had an orbiter, a lander (Vikram), and a rover (Pragyan).\n2. The mission successfully soft-landed near the lunar south pole.\n3. Pragyan rover traversed the lunar surface using solar energy.",
    options: [
      { key: "A", text: "1 and 2 only" },
      { key: "B", text: "2 and 3 only" },
      { key: "C", text: "1 and 3 only" },
      { key: "D", text: "1, 2 and 3" },
    ],
    correctAnswer: "B",
    explanation:
      "Statement 1 is incorrect: Chandrayaan-3 did NOT have an orbiter — it had only the Lander Module (Vikram) and Rover (Pragyan), plus a propulsion module. The orbiter was part of Chandrayaan-2. Statements 2 and 3 are correct: Chandrayaan-3 soft-landed near the lunar south pole on Aug 23, 2023, and Pragyan is solar-powered.",
    eliminationLogic:
      "Statement 1 mentions 'orbiter' — Chandrayaan-3 had no orbiter. Eliminate A, C, and D. Only B remains, which correctly excludes statement 1.",
    commonMistake:
      "Candidates who remember Chandrayaan-2 having an orbiter assume Chandrayaan-3 also had one. Chandrayaan-3 was specifically designed without an orbiter to cut costs after Chandrayaan-2's orbiter was already in lunar orbit.",
  },
  {
    id: "pyq-007",
    exam: "CAPF",
    year: 2023,
    subject: "Indian Polity",
    topic: "Fundamental Rights",
    subtopic: "Article 21",
    difficulty: "Medium",
    conceptualDepth: 3,
    tags: ["Conceptual", "Analytical"],
    question:
      "The Supreme Court of India has interpreted Article 21 (Right to Life) to include which of the following rights?",
    options: [
      { key: "A", text: "Right to livelihood, right to health, right to education, and right to a clean environment" },
      { key: "B", text: "Right to livelihood only" },
      { key: "C", text: "Right to livelihood and right to health only" },
      { key: "D", text: "Right to health and right to education only" },
    ],
    correctAnswer: "A",
    explanation:
      "Through expansive interpretation (especially post-Maneka Gandhi case 1978), the Supreme Court has read Article 21 to include: Right to livelihood (Olga Tellis case), Right to health (Paschim Banga Khet Mazdoor case), Right to education (Unni Krishnan case, before 86th Amendment), Right to clean environment (M.C. Mehta cases), right to dignity, right to privacy (Puttaswamy case), and many more.",
    eliminationLogic:
      "Article 21 has been the most expansively interpreted article. Any option that limits it to just one or two rights is likely wrong. Option A (all four) aligns with the Court's broad interpretation.",
    commonMistake:
      "Candidates who learned Article 21 from older textbooks may not know about environmental rights being included. The Supreme Court through PILs has greatly expanded this article.",
  },
  {
    id: "pyq-008",
    exam: "CDS",
    year: 2022,
    subject: "Indian History",
    topic: "Ancient History",
    subtopic: "Mauryan Empire",
    difficulty: "Easy",
    conceptualDepth: 2,
    tags: ["Factual"],
    question:
      "Megasthenes, who visited the Mauryan court, was an ambassador from which kingdom?",
    options: [
      { key: "A", text: "Persia" },
      { key: "B", text: "Greece (Seleucid Empire)" },
      { key: "C", text: "China" },
      { key: "D", text: "Rome" },
    ],
    correctAnswer: "B",
    explanation:
      "Megasthenes was a Greek ethnographer and ambassador sent by Seleucus I Nicator of the Seleucid Empire to the court of Chandragupta Maurya. His work 'Indika' is an important source for understanding Mauryan society and administration.",
    eliminationLogic:
      "The Seleucid Empire was a Hellenistic state (successor to Alexander's eastern empire). Megasthenes is a Greek name. Eliminate A (Persia), C (China — too far), D (Rome — Rome had little contact with India in Mauryan period). Answer: B.",
    commonMistake:
      "Some candidates confuse Seleucid with Persian. The Seleucid Empire was Greek/Hellenistic in culture even though geographically in West Asia.",
  },
  {
    id: "pyq-009",
    exam: "NDA",
    year: 2023,
    subject: "Geography",
    topic: "World Geography",
    subtopic: "Rivers",
    difficulty: "Medium",
    conceptualDepth: 3,
    tags: ["Factual", "Analytical"],
    question:
      "Which of the following pairs of rivers and the countries they flow through is NOT correctly matched?",
    options: [
      { key: "A", text: "Mekong — China, Myanmar, Laos, Thailand, Cambodia, Vietnam" },
      { key: "B", text: "Danube — Germany, Austria, Slovakia, Hungary, Serbia, Romania, Bulgaria" },
      { key: "C", text: "Zambezi — Angola, Zambia, Zimbabwe, Mozambique" },
      { key: "D", text: "Rhine — Germany, France, Netherlands, Belgium, Switzerland" },
    ],
    correctAnswer: "D",
    explanation:
      "Option D is incorrect. The Rhine flows through Switzerland, Liechtenstein, Austria, Germany, France, and Netherlands. Belgium is NOT on the Rhine's path — it borders the Rhine basin but the river does not flow through Belgium. All other options are correctly matched.",
    eliminationLogic:
      "For river questions, verify the terminal countries (source and mouth). Rhine starts in Swiss Alps → flows through Germany → empties in Netherlands. Belgium is a distractor. This is the incorrect pair → D.",
    commonMistake:
      "Belgium is close to the Rhine basin and many European rivers do pass through it (like the Meuse/Maas), leading to confusion.",
  },
  {
    id: "pyq-010",
    exam: "UPSC CSE",
    year: 2021,
    subject: "Economy",
    topic: "Agriculture",
    subtopic: "Green Revolution",
    difficulty: "Hard",
    conceptualDepth: 4,
    tags: ["Analytical", "Multi-Concept", "Trap Question"],
    question:
      "Which of the following were the negative consequences of the Green Revolution in India?\n1. Increased regional disparities between irrigated and rain-fed areas\n2. Decline in soil health due to excessive use of chemical fertilizers\n3. Displacement of traditional crop varieties (loss of biodiversity)\n4. Decrease in agricultural employment due to mechanization\n\nSelect the correct answer:",
    options: [
      { key: "A", text: "1, 2 and 3 only" },
      { key: "B", text: "2, 3 and 4 only" },
      { key: "C", text: "1 and 4 only" },
      { key: "D", text: "1, 2, 3 and 4" },
    ],
    correctAnswer: "D",
    explanation:
      "All four are recognized negative consequences of the Green Revolution: Regional disparities (Punjab/Haryana benefited more than eastern/rain-fed states), soil degradation (excessive N-P-K usage), genetic erosion (HYV monocultures replaced traditional varieties), and mechanization reducing labour demand in harvesting operations.",
    eliminationLogic:
      "Statement 4 (mechanization reducing employment) might seem uncertain because Green Revolution did increase overall agricultural activity. However, in specific operations like harvesting, mechanization (combine harvesters) did displace labour. This is a 'all correct' trap — answer is D.",
    commonMistake:
      "Candidates doubt statement 4 and pick A or B. While Green Revolution increased overall income, mechanization specifically in harvesting displaced traditional labour in Punjab.",
  },
  {
    id: "pyq-011",
    exam: "UPSC CSE",
    year: 2022,
    subject: "Indian Polity",
    topic: "Parliament",
    subtopic: "Parliamentary Procedures",
    difficulty: "Hard",
    conceptualDepth: 4,
    tags: ["Statement-Based", "Elimination-Heavy", "Conceptual"],
    question:
      "Consider the following about 'Zero Hour' in the Indian Parliament:\n1. It is a constitutional provision under Article 118.\n2. It begins at 12 noon immediately after Question Hour.\n3. The Speaker can allow starred questions during Zero Hour.\n4. It is a period for raising urgent matters of public importance without prior notice.",
    options: [
      { key: "A", text: "2 and 4 only" },
      { key: "B", text: "1 and 4 only" },
      { key: "C", text: "2, 3 and 4 only" },
      { key: "D", text: "1, 2, 3 and 4" },
    ],
    correctAnswer: "A",
    explanation:
      "Statement 1 is wrong: Zero Hour is NOT a constitutional provision. It is a parliamentary convention that evolved over time. Statement 2 is correct: It begins at 12 noon after Question Hour. Statement 3 is wrong: Starred questions are part of Question Hour, not Zero Hour. Statement 4 is correct: Zero Hour allows members to raise urgent matters without prior notice.",
    eliminationLogic:
      "Statement 1 says 'constitutional provision under Article 118' — Article 118 deals with rules of procedure, but Zero Hour itself is NOT a constitutional provision. Eliminate B and D. Statement 3 about starred questions in Zero Hour is incorrect. Eliminate C. Answer: A.",
    commonMistake:
      "Zero Hour is often studied as a 'parliamentary feature' and candidates assume it has constitutional backing. It's purely a convention developed since 1962.",
  },
  {
    id: "pyq-012",
    exam: "UPSC CSE",
    year: 2023,
    subject: "Environment",
    topic: "Climate Change",
    subtopic: "International Agreements",
    difficulty: "Medium",
    conceptualDepth: 3,
    tags: ["Current-Static Link", "Conceptual"],
    question:
      "With reference to the Paris Agreement on Climate Change, which of the following statements is correct?",
    options: [
      { key: "A", text: "It legally binds all signatories to reduce emissions by 2°C compared to pre-industrial levels" },
      { key: "B", text: "Nationally Determined Contributions (NDCs) are legally binding on all parties" },
      { key: "C", text: "The agreement aims to limit global temperature rise to well below 2°C with efforts to limit it to 1.5°C" },
      { key: "D", text: "Developed and developing countries have identical obligations under the agreement" },
    ],
    correctAnswer: "C",
    explanation:
      "Option C correctly states the Paris Agreement's temperature goal. Option A is wrong — the 2°C is a goal, not a legally binding emission reduction mandate. Option B is wrong — NDCs are nationally determined and the commitment process is binding but the specific NDC targets are not legally enforceable internationally. Option D is wrong — CBDR (Common But Differentiated Responsibilities) principle still applies.",
    eliminationLogic:
      "Eliminate A (2°C reduction in emissions vs. temperature limit — wrong framing). Eliminate B (NDCs are not internationally legally binding in specific targets). Eliminate D (CBDR clearly differentiates). C correctly states the 2°C goal with 1.5°C aspiration.",
    commonMistake:
      "Candidates confuse the temperature goal (2°C) with emission reduction targets. The Paris Agreement sets a temperature goal, not specific emission reduction mandates.",
  },
  {
    id: "pyq-013",
    exam: "ESE",
    year: 2022,
    subject: "Science & Technology",
    topic: "Physics",
    subtopic: "Nuclear Physics",
    difficulty: "Very Hard",
    conceptualDepth: 5,
    tags: ["Conceptual", "Analytical", "Time-Consuming"],
    question:
      "Which of the following correctly explains the principle behind a nuclear reactor?",
    options: [
      { key: "A", text: "Nuclear fusion of hydrogen isotopes releases energy which is converted to electricity" },
      { key: "B", text: "Controlled fission of heavy nuclei (like U-235) generates heat, which produces steam to drive turbines" },
      { key: "C", text: "Radioactive decay of spent nuclear fuel generates electricity through thermoelectric effect" },
      { key: "D", text: "Neutron absorption by moderator material generates heat energy" },
    ],
    correctAnswer: "B",
    explanation:
      "Nuclear reactors use controlled nuclear fission — uranium-235 or plutonium-239 nuclei split when struck by neutrons, releasing enormous heat. This heat converts water to steam, which drives turbines to generate electricity. Fusion is the principle behind hydrogen bombs and experimental reactors (like ITER) but NOT current commercial reactors.",
    eliminationLogic:
      "A mentions fusion — current reactors don't use fusion. C is about radioactive decay generating electricity through thermoelectric — this happens in RTGs (space probes), not power reactors. D confuses the moderator's role (moderator slows neutrons, doesn't generate heat by absorption significantly). B is correct.",
    commonMistake:
      "Candidates often confuse fission and fusion. The Sun runs on fusion; nuclear power plants run on fission.",
  },
  {
    id: "pyq-014",
    exam: "UPSC CSE",
    year: 2020,
    subject: "Art & Culture",
    topic: "Architecture",
    subtopic: "Temple Architecture",
    difficulty: "Medium",
    conceptualDepth: 3,
    tags: ["Factual", "Elimination-Heavy"],
    question:
      "Which of the following is the correct distinction between Nagara and Dravidian styles of temple architecture?",
    options: [
      { key: "A", text: "Nagara style has a curvilinear shikhara while Dravidian style has a pyramidal vimana" },
      { key: "B", text: "Nagara style is found in South India while Dravidian is found in North India" },
      { key: "C", text: "Nagara style has a large water tank (pushkarini) while Dravidian does not" },
      { key: "D", text: "Nagara style temples have gopurams while Dravidian temples have mandapas" },
    ],
    correctAnswer: "A",
    explanation:
      "The key distinction: Nagara (North Indian) style has a curvilinear/beehive-shaped shikhara (tower over the sanctum). Dravidian (South Indian) style has a stepped pyramidal vimana over the sanctum, with the gopuram (gateway tower) being the tallest element. Option A correctly states this fundamental difference.",
    eliminationLogic:
      "B reverses the geography — eliminate immediately. C is incorrect (pushkarini tanks are associated with Dravidian temples). D reverses the association — gopurams are Dravidian, not Nagara. A is correct.",
    commonMistake:
      "Candidates sometimes confuse gopuram (gateway) with vimana (tower over sanctum). In Dravidian style, the gopurams at entrances are typically taller than the vimana.",
  },
  {
    id: "pyq-015",
    exam: "UPSC CSE",
    year: 2023,
    subject: "Economy",
    topic: "International Trade",
    subtopic: "WTO",
    difficulty: "Hard",
    conceptualDepth: 4,
    tags: ["Statement-Based", "Conceptual", "Current-Static Link"],
    question:
      "Consider the following statements about the WTO's Most Favoured Nation (MFN) principle:\n1. Under MFN, a country must give all WTO members the same trade concessions it gives to its 'most favoured' trading partner.\n2. Free Trade Agreements (FTAs) are exceptions to the MFN principle.\n3. India cannot maintain different import duties for different WTO members.",
    options: [
      { key: "A", text: "1 only" },
      { key: "B", text: "1 and 2 only" },
      { key: "C", text: "2 and 3 only" },
      { key: "D", text: "1, 2 and 3" },
    ],
    correctAnswer: "B",
    explanation:
      "Statement 1 is correct: MFN means equal treatment to all WTO members — if you give country X a 5% tariff, you must give the same to all WTO members. Statement 2 is correct: FTAs/Customs Unions are explicit exceptions to MFN under GATT Article XXIV. Statement 3 is incorrect: India CAN maintain different duties for different members through FTAs (like ASEAN FTA, SAFTA) which are permitted MFN exceptions.",
    eliminationLogic:
      "Statement 3 says India 'cannot' maintain different duties — this is too absolute. India has numerous FTAs with differential duties that are WTO-legal. Eliminate D. Between A and B, statement 2 about FTA exceptions is correct. Answer: B.",
    commonMistake:
      "Candidates confuse the MFN default rule with the exceptions. FTAs are well-established and legally permitted exceptions under WTO rules.",
  },
  {
    id: "pyq-016",
    exam: "UPSC CSE",
    year: 2022,
    subject: "Geography",
    topic: "Indian Geography",
    subtopic: "Soil Types",
    difficulty: "Easy",
    conceptualDepth: 2,
    tags: ["Factual", "High Guessability"],
    question:
      "Black cotton soil (Regur soil) is most suitable for growing cotton because:",
    options: [
      { key: "A", text: "It is rich in nitrogen and phosphorus" },
      { key: "B", text: "It has high moisture retention capacity and is rich in calcium carbonate" },
      { key: "C", text: "It is alkaline in nature and has good drainage" },
      { key: "D", text: "It is derived from alluvial deposits and is light in texture" },
    ],
    correctAnswer: "B",
    explanation:
      "Black soil (Regur) is suitable for cotton due to its exceptional water retention capacity (holds moisture for long dry periods) and richness in calcium, potassium, iron, and magnesium — particularly calcium carbonate. It lacks nitrogen and phosphorus (option A is wrong). It has poor drainage (not good drainage, option C wrong). It's derived from Deccan basalt, not alluvium (option D wrong).",
    eliminationLogic:
      "Black soil is known for moisture retention — this is its defining characteristic. Eliminate A (lacks N and P). Eliminate C (has poor drainage, not good). Eliminate D (derived from basalt, not alluvium). Answer: B.",
    commonMistake:
      "Candidates sometimes think black soil is fertile overall. It lacks nitrogen and phosphorus — it's specifically suitable for cotton due to moisture retention and calcium content.",
  },
  {
    id: "pyq-017",
    exam: "EPFO",
    year: 2023,
    subject: "Economy",
    topic: "Social Security",
    subtopic: "Labour Laws",
    difficulty: "Medium",
    conceptualDepth: 3,
    tags: ["Factual", "Current-Static Link"],
    question:
      "Under the Employees' Provident Fund and Miscellaneous Provisions Act, 1952, what is the minimum number of employees required for an establishment to be covered under EPF?",
    options: [
      { key: "A", text: "10" },
      { key: "B", text: "15" },
      { key: "C", text: "20" },
      { key: "D", text: "25" },
    ],
    correctAnswer: "C",
    explanation:
      "The EPF Act, 1952 applies to establishments employing 20 or more persons. The Central Government can also apply it to establishments with fewer employees through notification. The 20-employee threshold is the standard trigger for mandatory EPF compliance.",
    eliminationLogic:
      "20 is the standard threshold for many Indian labour laws. The Factories Act uses 10 (with power) or 20 (without power). ESI uses 10 (in most states). EPF uses 20. Memorize these thresholds: 10 (Factories with power), 20 (EPF, Factories without power).",
    commonMistake:
      "Candidates confuse EPF (20 employees) with ESI (10 employees) threshold. Remember: EPF = 20, ESI = 10.",
  },
  {
    id: "pyq-018",
    exam: "UPSC CSE",
    year: 2021,
    subject: "Indian Polity",
    topic: "Judiciary",
    subtopic: "Supreme Court",
    difficulty: "Medium",
    conceptualDepth: 3,
    tags: ["Statement-Based", "Conceptual"],
    question:
      "With reference to 'Judicial Review' in India, consider the following:\n1. The power of judicial review is explicitly mentioned in the Constitution of India.\n2. The Supreme Court can strike down any law that violates the Constitution.\n3. Judicial review extends to constitutional amendments only in limited circumstances.",
    options: [
      { key: "A", text: "1 and 2 only" },
      { key: "B", text: "2 and 3 only" },
      { key: "C", text: "1, 2 and 3" },
      { key: "D", text: "2 only" },
    ],
    correctAnswer: "B",
    explanation:
      "Statement 1 is incorrect: Judicial review is NOT explicitly mentioned in the Constitution — it is implied through Articles 13, 32, and 226, and developed through judicial interpretation. Statement 2 is correct: The Supreme Court (and High Courts) can strike down unconstitutional laws. Statement 3 is correct: After Kesavananda Bharati (1973), constitutional amendments can be reviewed only if they violate the 'basic structure' doctrine.",
    eliminationLogic:
      "Statement 1 says judicial review is 'explicitly mentioned' — it is implied, not explicit. This eliminates A and C. Statement 3 about basic structure limiting amendment review is correct. Answer: B.",
    commonMistake:
      "Many candidates assume judicial review is explicitly in the Constitution. It's implied through multiple articles and established through Supreme Court decisions.",
  },
  {
    id: "pyq-019",
    exam: "UPSC CSE",
    year: 2023,
    subject: "Economy",
    topic: "Fiscal Policy",
    subtopic: "Budget & Taxation",
    difficulty: "Medium",
    conceptualDepth: 3,
    tags: ["Conceptual", "Analytical"],
    question:
      "Which of the following taxes in India are shared between the Central Government and State Governments as per the Finance Commission recommendations?",
    options: [
      { key: "A", text: "Corporate tax, personal income tax, and GST" },
      { key: "B", text: "All taxes collected by the Union Government" },
      { key: "C", text: "Corporation tax and income tax (excluding surcharges and cesses)" },
      { key: "D", text: "Only GST proceeds from the Consolidated Fund of India" },
    ],
    correctAnswer: "C",
    explanation:
      "Under the Constitutional scheme (Article 280 + 14th/15th Finance Commission), the divisible pool (taxes shared with states) includes corporation tax and income tax, BUT explicitly excludes surcharges and cesses (like Health & Education Cess, Swachh Bharat Cess). GST has its own sharing mechanism through the GST Council. Option A incorrectly includes GST in the Finance Commission divisible pool.",
    eliminationLogic:
      "B is too broad (customs duty is not shared). D is too narrow. A includes GST in FC pool — incorrect. C correctly identifies corporation tax and income tax minus surcharges/cesses as the divisible pool. Answer: C.",
    commonMistake:
      "Surcharges and cesses specifically collected by the Centre do NOT go into the divisible pool — this is why the Centre uses cesses for specific programmes, bypassing state shares.",
  },
  {
    id: "pyq-020",
    exam: "UPSC CSE",
    year: 2022,
    subject: "Indian History",
    topic: "Medieval History",
    subtopic: "Mughal Empire",
    difficulty: "Medium",
    conceptualDepth: 3,
    tags: ["Factual", "Analytical"],
    question:
      "The 'Mansabdari system' under the Mughals was primarily a system of:",
    options: [
      { key: "A", text: "Land revenue collection based on crop yields" },
      { key: "B", text: "Military ranking that also determined civil administrative roles and salaries" },
      { key: "C", text: "Provincial administration dividing the empire into subahs" },
      { key: "D", text: "Religious tax collection from non-Muslim subjects" },
    ],
    correctAnswer: "B",
    explanation:
      "The Mansabdari system was a graded military-cum-administrative ranking system introduced by Akbar. Mansab (rank) had two components: Zat (personal rank determining salary) and Sawar (number of cavalry horses maintained). Mansabdars served both military and civil functions. It was not a revenue system (that was Todar Mal's Zabti/Bandobast), not the provincial system (that was Subahdari), and not religious tax (that was Jizya).",
    eliminationLogic:
      "A describes revenue collection — eliminate. C describes provincial administration — eliminate. D describes Jizya (religious tax) — eliminate. B correctly identifies Mansabdari as a military-administrative ranking system.",
    commonMistake:
      "Students often confuse Mansabdari (ranking system) with Zabti/Todar Mal's revenue system or the Subahdari (provincial) system. Each served a different purpose.",
  },
];

// ─── Exam list ───────────────────────────────────────────────────────────────
export const EXAM_LIST = [
  "UPSC CSE", "CAPF", "CDS", "NDA", "ESE", "EPFO", "IFoS", "CMS", "Geo Scientist", "State PSC",
];

// ─── Subject list ────────────────────────────────────────────────────────────
export const SUBJECT_LIST = [
  "Indian Polity",
  "Indian History",
  "Geography",
  "Economy",
  "Environment",
  "Science & Technology",
  "Art & Culture",
  "International Relations",
];

// ─── Difficulty list ─────────────────────────────────────────────────────────
export const DIFFICULTY_LIST: DifficultyLevel[] = ["Easy", "Medium", "Hard", "Very Hard"];

// ─── Year list ───────────────────────────────────────────────────────────────
export const YEAR_LIST = [2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015];

// ─── Question Tag list ───────────────────────────────────────────────────────
export const TAG_LIST: QuestionTag[] = [
  "Statement-Based",
  "Elimination-Heavy",
  "Trap Question",
  "Analytical",
  "Factual",
  "Current-Static Link",
  "Multi-Concept",
  "High Guessability",
  "Conceptual",
];
