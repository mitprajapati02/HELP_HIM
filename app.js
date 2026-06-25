// --- IELTS Prep Master App Logic ---

// --- 1. DATA MODELS & SEED DATA ---

const SUB_TOPICS = {
  listening: [
    "Form/Note Completion",
    "Map/Plan/Diagram Labeling",
    "Multiple Choice",
    "Matching Information",
    "Sentence Completion",
    "Short-answer Questions"
  ],
  reading: [
    "Heading Matching",
    "True/False/Not Given",
    "Yes/No/Not Given",
    "Multiple Choice",
    "Matching Features/Information",
    "Sentence/Summary Completion",
    "Short-answer Questions"
  ],
  writing: [
    "Task 1 Academic: Charts & Graphs",
    "Task 1 Academic: Process/Map",
    "Task 1 General: Letters",
    "Task 2: Agree/Disagree Essay",
    "Task 2: Discussion & Opinion Essay",
    "Task 2: Problem-Solution Essay"
  ],
  speaking: [
    "Part 1: Familiar Topics",
    "Part 2: Cue Card (Individual Turn)",
    "Part 3: Deep Abstract Discussion"
  ],
  grammar: [
    "Subject-Verb Agreement",
    "Tenses & Aspect",
    "Complex & Compound Sentences",
    "Passive Voice",
    "Punctuation & Linkers",
    "Academic Vocabulary & Collocations"
  ]
};

// 30-Day IELTS prep curriculum details
const STUDY_PLAN = [
  // WEEK 1
  {
    day: 1, week: 1, title: "IELTS Core Format & Speaking Part 1",
    theme: "Diagnostic and speaking foundation",
    tasks: [
      { id: "d1-t1", category: "grammar", title: "Read IELTS Band 7.0 grammar criteria", desc: "Focus on Grammatical Range & Accuracy descriptors." },
      { id: "d1-t2", category: "speaking", title: "Record 3 Speaking Part 1 answers", desc: "Speak on topic: 'Hometown' and 'Work/Study'. Aim for 30s answers." },
      { id: "d1-t3", category: "listening", title: "Take Listening Diagnostic Section 1", desc: "Form completion practice. Target 8+/10 correct answers." }
    ]
  },
  {
    day: 2, week: 1, title: "Reading Skimming & Subject-Verb Agreement",
    theme: "Key reading speeds and foundational syntax",
    tasks: [
      { id: "d2-t1", category: "reading", title: "Practice Skimming technique", desc: "Spend 3 mins skimming a news article; write down 3 key ideas." },
      { id: "d2-t2", category: "grammar", title: "Review Subject-Verb Agreement", desc: "Do a 15-minute drill. Watch out for collective nouns." },
      { id: "d2-t3", category: "speaking", title: "Speaking Part 1: 'Hobbies'", desc: "Practice answering questions on what you do in your leisure time." }
    ]
  },
  {
    day: 3, week: 1, title: "Writing Task 2 Structure & Perfect Tenses",
    theme: "Essay organization and temporal precision",
    tasks: [
      { id: "d3-t1", category: "writing", title: "Learn Writing Task 2 structure", desc: "Introduction, 2 Body paragraphs, Conclusion framework." },
      { id: "d3-t2", category: "grammar", title: "Review Present Perfect vs Past Simple", desc: "Useful for outlining changes in Writing Task 1." },
      { id: "d3-t3", category: "listening", title: "Listening Part 2 Map Labeling drill", desc: "Practice tracking spatial descriptions." }
    ]
  },
  {
    day: 4, week: 1, title: "Reading True/False/Not Given Strategy",
    theme: "Strict logical distinction and scanning",
    tasks: [
      { id: "d4-t1", category: "reading", title: "T/F/NG scanning method", desc: "Locate matching statements. Remember: 'Not Given' means no evidence." },
      { id: "d4-t2", category: "speaking", title: "Speaking Cue Cards intro", desc: "Read 3 cue card examples and structure your 1-min notes." },
      { id: "d4-t3", category: "grammar", title: "Learn IELTS Academic Collocations", desc: "Memorize 10 key collocations (e.g., 'pose a threat')." }
    ]
  },
  {
    day: 5, week: 1, title: "Writing Task 1 Overview & Passive Voice",
    theme: "Reporting data and objective structures",
    tasks: [
      { id: "d5-t1", category: "writing", title: "Analyze Writing Task 1 Academic charts", desc: "Focus on how to write the Overview paragraph (most critical for Band 7)." },
      { id: "d5-t2", category: "grammar", title: "Master Passive Voice transformation", desc: "Rewrite 5 active sentences in passive. Essential for process questions." },
      { id: "d5-t3", category: "listening", title: "Listening Section 3 Multiple Choice", desc: "Identify audio distractions and synonyms." }
    ]
  },
  {
    day: 6, week: 1, title: "Speaking Part 2 Timing & Coherence",
    theme: "Speaking continuously for 2 minutes",
    tasks: [
      { id: "d6-t1", category: "speaking", title: "Record 2-min Cue Card speech", desc: "Topic: 'An interesting place you visited'. Do not stop speaking." },
      { id: "d6-t2", category: "reading", title: "Reading: Matching Headings drill", desc: "Focus on finding paragraph main ideas (first and last sentences)." },
      { id: "d6-t3", category: "grammar", title: "Study Complex Connectors", desc: "Practice using *Although*, *Whereas*, and *Despite*." }
    ]
  },
  {
    day: 7, week: 1, title: "Weekly Review & Diagnostic Tracking",
    theme: "Consolidate learning and log weak spots",
    tasks: [
      { id: "d7-t1", category: "grammar", title: "Weekly grammar summary quiz", desc: "Self-test on passive voice and tenses." },
      { id: "d7-t2", category: "speaking", title: "Speaking Part 1 & 2 combination", desc: "Simulate a mini speaking test; evaluate using Band 7 rubric." },
      { id: "d7-t3", category: "listening", title: "Log mock test score in diagnostics", desc: "Take a full Listening mock test and enter scores in Diagnostics." }
    ]
  },
  // WEEK 2
  {
    day: 8, week: 2, title: "Relative Clauses & Heading Matching",
    theme: "Syntax complexity and paragraph main ideas",
    tasks: [
      { id: "d8-t1", category: "grammar", title: "Practice relative clauses", desc: "Write 5 sentences using defining/non-defining clauses (*who, which, that*)." },
      { id: "d8-t2", category: "reading", title: "1 Full Reading passage (Heading Matching)", desc: "Set a timer for 18 minutes. Answer 13 questions." },
      { id: "d8-t3", category: "speaking", title: "Speaking Cue Card Part 2 practice", desc: "Topic: 'Describe an old object'. Record and listen for pauses." }
    ]
  },
  {
    day: 9, week: 2, title: "Writing Task 2 Agree/Disagree Essay",
    theme: "Opinion essays and paragraph linking",
    tasks: [
      { id: "d9-t1", category: "writing", title: "Write an Agree/Disagree introduction", desc: "Paraphrase the prompt, give clear thesis. Max 5 minutes." },
      { id: "d9-t2", category: "grammar", title: "Review Linkers for contrast", desc: "Learn to use *On the contrary*, *In contrast*, and *Nonetheless*." },
      { id: "d9-t3", category: "listening", title: "Listening Part 4 speed practice", desc: "Section 4 academic lecture. Practice listening for synonyms." }
    ]
  },
  {
    day: 10, week: 2, title: "Conditionals & Speaking Part 3",
    theme: "Hypothesizing and abstract argument logic",
    tasks: [
      { id: "d10-t1", category: "grammar", title: "Review 2nd & 3rd Conditionals", desc: "E.g. *If I had studied more, I would have got...*" },
      { id: "d10-t2", category: "speaking", title: "Record 3 Speaking Part 3 answers", desc: "Explain arguments logically. Use conditional structures." },
      { id: "d10-t3", category: "reading", title: "Reading: Yes/No/Not Given drill", desc: "Determine writer's opinion. Distinguish truth from views." }
    ]
  },
  {
    day: 11, week: 2, title: "Writing Task 1 Data Comparisons",
    theme: "Summarizing statistical differences",
    tasks: [
      { id: "d11-t1", category: "writing", title: "Master comparison vocabulary", desc: "Words like *marginal increase*, *substantial decline*, *peaked at*." },
      { id: "d11-t2", category: "grammar", title: "Subject-Verb drills with fractions", desc: "E.g., *A third of students play...* vs *One of the students plays...*" },
      { id: "d11-t3", category: "listening", title: "Listening: Diagram labeling", desc: "Practice following directional instructions on diagrams." }
    ]
  },
  {
    day: 12, week: 2, title: "Speaking Cue Card Brainstorming",
    theme: "Speed prepping in 60 seconds",
    tasks: [
      { id: "d12-t1", category: "speaking", title: "60-Second Cue Card Prep speedruns", desc: "Pre-write keywords for 5 random topics. Do not write full sentences." },
      { id: "d12-t2", category: "reading", title: "Reading: Multiple Choice strategy", desc: "Practice eliminating 2 distractors per question." },
      { id: "d12-t3", category: "grammar", title: "Grammar: Parallel structures", desc: "Ensure lists and contrasts match grammatically (gerunds vs nouns)." }
    ]
  },
  {
    day: 13, week: 2, title: "Writing Task 2 Discussion Essays",
    theme: "Presenting both sides objectively",
    tasks: [
      { id: "d13-t1", category: "writing", title: "Draft a Discussion Essay", desc: "Write 2 body paragraphs showing both sides. Aim for 260 words." },
      { id: "d13-t2", category: "grammar", title: "Learn 'Hedging' expressions", desc: "Use phrases like *It is widely believed that...* or *This could arguably lead to...*" },
      { id: "d13-t3", category: "listening", title: "Section 3 Listening mock drill", desc: "3-person conversation. Practice tracking who said what." }
    ]
  },
  {
    day: 14, week: 2, title: "Midway Review & Diagnostic Check",
    theme: "Benchmark scores and evaluate weak points",
    tasks: [
      { id: "d14-t1", category: "reading", title: "Complete 1 Full Reading Mock", desc: "Set strict 60 min timer. Log score in Diagnostics." },
      { id: "d14-t2", category: "speaking", title: "Speaking Gym Full run-through", desc: "Perform Part 1, 2, and 3 back-to-back with recording." },
      { id: "d14-t3", category: "grammar", title: "Review common spelling mistakes", desc: "E.g. *necessary*, *government*, *development*." }
    ]
  },
  // WEEK 3
  {
    day: 15, week: 3, title: "Coherence, Cohesion & Reading Summary Completion",
    theme: "Paragraph flow and sentence matching",
    tasks: [
      { id: "d15-t1", category: "writing", title: "Coherence & Cohesion drills", desc: "Check paragraph transitions. Avoid repeating the same linkers." },
      { id: "d15-t2", category: "reading", title: "Summary Completion exercises", desc: "Grammar check the gaps to ensure they fit correctly." },
      { id: "d15-t3", category: "grammar", title: "Review Punctuation rules", desc: "Check comma splices and correct semi-colon usage." }
    ]
  },
  {
    day: 16, week: 3, title: "Speaking Cue Cards: Vocabulary Focus",
    theme: "Boosting lexical resource metrics",
    tasks: [
      { id: "d16-t1", category: "speaking", title: "Use idiomatic language in Cue Card", desc: "Inject phrases like *once in a blue moon* or *over the moon* naturally." },
      { id: "d16-t2", category: "grammar", title: "Complex sentences check", desc: "Audit a speaking transcript or writing draft for clause count." },
      { id: "d16-t3", category: "listening", title: "Listening Part 4 Note Completion", desc: "Focus on spelling, plural forms, and numerical representations." }
    ]
  },
  {
    day: 17, week: 3, title: "Writing Task 2: Problem-Solution Essay",
    theme: "Structuring answers to double questions",
    tasks: [
      { id: "d17-t1", category: "writing", title: "Write a Problem-Solution essay", desc: "Present 2 problems and 2 actionable solutions. Use cause-effect linkers." },
      { id: "d17-t2", category: "grammar", title: "Cause and Effect clauses", desc: "Learn to use *As a consequence of*, *Leading to*, *On account of*." },
      { id: "d17-t3", category: "reading", title: "Reading: Matching Information drill", desc: "Scan details across paragraphs. Learn to spot paraphrased terms." }
    ]
  },
  {
    day: 18, week: 3, title: "IELTS Reading speed & time boxing",
    theme: "Applying 15-18-22 minute limits",
    tasks: [
      { id: "d18-t1", category: "reading", title: "Passage 3 Speed Drills", desc: "Strictly finish Passage 3 in 20 minutes (historically the hardest)." },
      { id: "d18-t2", category: "speaking", title: "Speaking Part 3: Structuring templates", desc: "Use the AREA model: Answer, Reason, Example, Alternative/Conclusion." },
      { id: "d18-t3", category: "grammar", title: "Grammar: Modal verbs in speculation", desc: "Practice using *might*, *could*, *should have*, *would have*." }
    ]
  },
  {
    day: 19, week: 3, title: "Writing Task 1 Process Diagrams",
    theme: "Describing sequential diagrams",
    tasks: [
      { id: "d19-t1", category: "writing", title: "Draft a Process Diagram report", desc: "Write sequence descriptions using *firstly*, *subsequently*, *following which*." },
      { id: "d19-t2", category: "grammar", title: "Process verbs (passive tense)", desc: "Ensure you use the present passive (*is heated*, *are separated*)." },
      { id: "d19-t3", category: "listening", title: "Listening: Section 2 Map & Directions", desc: "Track descriptions like *adjacent to*, *opposite*, *north-east corner*." }
    ]
  },
  {
    day: 20, week: 3, title: "Speaking Gym: Mock Exam Simulation",
    theme: "Simulating a complete exam under pressure",
    tasks: [
      { id: "d20-t1", category: "speaking", title: "Complete Speaking mock test", desc: "Record the entire session. Do not pause. Listen and check for grammar." },
      { id: "d20-t2", category: "reading", title: "Reading: Matching Features drill", desc: "Match statements to authors or categories." },
      { id: "d20-t3", category: "grammar", title: "Review article usage", desc: "Drill usage of *a*, *an*, *the*, and zero articles." }
    ]
  },
  {
    day: 21, week: 3, title: "Diagnostic Audit & Weekly Mock Score",
    theme: "Data analysis to determine weak topics",
    tasks: [
      { id: "d21-t1", category: "listening", title: "Take Listening mock exam", desc: "Score yourself out of 40. Log score in Diagnostics." },
      { id: "d21-t2", category: "reading", title: "Take Reading mock exam", desc: "Score out of 40. Log in Diagnostics." },
      { id: "d21-t3", category: "grammar", title: "Review logged weak grammar items", desc: "Spend 30 mins fixing specific grammar weaknesses flagged on your dashboard." }
    ]
  },
  // WEEK 4
  {
    day: 22, week: 4, title: "Full Writing Mock & Word Count Rules",
    theme: "Writing Task 1 & 2 timed consecutively",
    tasks: [
      { id: "d22-t1", category: "writing", title: "60-min Double Writing simulation", desc: "Task 1 (20 mins) + Task 2 (40 mins). Count words. Ensure no overlap." },
      { id: "d22-t2", category: "grammar", title: "Check writing errors", desc: "Look for subject-verb agreement and article mistakes." },
      { id: "d22-t3", category: "speaking", title: "Speaking Part 1: Quick drills", desc: "Answer 10 rapid questions with immediate transitions." }
    ]
  },
  {
    day: 23, week: 4, title: "Reading & Listening double mock challenge",
    theme: "Mental stamina building",
    tasks: [
      { id: "d23-t1", category: "reading", title: "Full Reading Mock under 55 mins", desc: "Complete in 55 mins to reserve 5 mins for answer transferring." },
      { id: "d23-t2", category: "listening", title: "Full Listening Mock", desc: "Practice transfer rules: 10 minutes (paper) or 2 minutes (computer)." },
      { id: "d23-t3", category: "speaking", title: "Speaking Gym Part 3 topics", desc: "Speaking on global issues: Climate, Education, Tech. Practice abstract arguments." }
    ]
  },
  {
    day: 24, week: 4, title: "Speaking Part 2 Cue Cards marathon",
    theme: "Preparing for unexpected topics",
    tasks: [
      { id: "d24-t1", category: "speaking", title: "Record 5 Cue Cards sequentially", desc: "Select 5 random prompts. Prep 1 min, speak 2 mins back-to-back." },
      { id: "d24-t2", category: "grammar", title: "Review complex comparative structures", desc: "E.g. *The higher the cost, the more people prefer...*" },
      { id: "d24-t3", category: "writing", title: "Rewrite a past essay paragraph", desc: "Enhance vocabulary choices and complex connectors." }
    ]
  },
  {
    day: 25, week: 4, title: "Writing Task 1 Process & Maps final review",
    theme: "Comparing maps and layout transformations",
    tasks: [
      { id: "d25-t1", category: "writing", title: "Draft a comparison map report", desc: "Describe city planning changes over time. Use prepositions of place." },
      { id: "d25-t2", category: "grammar", title: "Grammar: Prepositions of place", desc: "Practice using *in the vicinity*, *adjacent to*, *parallel to*." },
      { id: "d25-t3", category: "reading", title: "Reading: Short answer drills", desc: "Ensure your answers respect word limits (e.g. *NO MORE THAN TWO WORDS*)." }
    ]
  },
  {
    day: 26, week: 4, title: "Listening section distractions & traps",
    theme: "Focusing on self-correction markers in audio",
    tasks: [
      { id: "d26-t1", category: "listening", title: "Drill distraction phrases", desc: "Notice when speakers change their minds, e.g. *Actually, let's make that...*" },
      { id: "d26-t2", category: "speaking", title: "Speaking: Pronunciation & Intonation", desc: "Read aloud speaking prompts; exaggerate sentence stress." },
      { id: "d26-t3", category: "grammar", title: "Review noun clauses", desc: "Practice using structures like *What concerns most people is...*" }
    ]
  },
  {
    day: 27, week: 4, title: "Full IELTS Exam Simulation (L + R + W)",
    theme: "Replicating exact test constraints",
    tasks: [
      { id: "d27-t1", category: "listening", title: "Full Listening exam simulation", desc: "Log score in Diagnostics." },
      { id: "d27-t2", category: "reading", title: "Full Reading exam simulation", desc: "Log score in Diagnostics." },
      { id: "d27-t3", category: "writing", title: "Timed Writing Task 1 & 2", desc: "Log estimated score band. Assess against checklist." }
    ]
  },
  {
    day: 28, week: 4, title: "Diagnostics Diagnostic Polish",
    theme: "Reviewing weaknesses logged throughout",
    tasks: [
      { id: "d28-t1", category: "grammar", title: "Review Weakest Sub-topics list", desc: "Fix any category below 70% in your Diagnostics list." },
      { id: "d28-t2", category: "speaking", title: "Speaking: Flow and anti-hesitation", desc: "Practice speaking for 5 minutes continuously on various prompts." }
    ]
  },
  {
    day: 29, week: 4, title: "Speaking Final Polish & Mental Prep",
    theme: "Confidence building and speaking fluently",
    tasks: [
      { id: "d29-t1", category: "speaking", title: "Light Speaking Part 1 & 2 review", desc: "Speak naturally. Do not over-complicate. Focus on fluency." },
      { id: "d29-t2", category: "grammar", title: "Read IELTS Band 7 Tips sheet", desc: "Review tip card elements on the dashboard." }
    ]
  },
  {
    day: 30, week: 4, title: "Exam Eve: Rest & Overview review",
    theme: "Relaxation and final mindset preparation",
    tasks: [
      { id: "d30-t1", category: "grammar", title: "Review core templates and overview layouts", desc: "Look over task 1/2 models and relative clauses." },
      { id: "d30-t2", category: "speaking", title: "Relax your voice", desc: "Rest. Build confidence. Sleep early." }
    ]
  }
];

// Initial diagnostic seed data so the user sees results immediately
const SEED_LOGS = [
  { id: "seed-1", date: "2026-06-20", module: "reading", subtopic: "Heading Matching", score: 5, total: 10, notes: "Felt rushed and confused main ideas", timestamp: 1781986000000 },
  { id: "seed-2", date: "2026-06-21", module: "listening", subtopic: "Map/Plan/Diagram Labeling", score: 6, total: 10, notes: "Got lost on coordinates", timestamp: 1782072400000 },
  { id: "seed-3", date: "2026-06-22", module: "speaking", subtopic: "Part 2: Cue Card (Individual Turn)", score: 5.5, total: 9, notes: "Stuttered and paused around 1.5 mins", timestamp: 1782158800000 },
  { id: "seed-4", date: "2026-06-23", module: "reading", subtopic: "True/False/Not Given", score: 8, total: 10, notes: "Identified statements correctly", timestamp: 1782245200000 }
];

// Topics for speaking gym
const SPEAKING_TOPICS = {
  "1": [
    { title: "Your Hometown", bullets: ["Where is your hometown?", "What do you like about it?", "Do you think you will continue to live there in the future?"] },
    { title: "Study or Work", bullets: ["Do you work or are you a student?", "Why did you choose that subject/job?", "Is it a popular choice in your country?"] },
    { title: "Hobbies and Leisure Time", bullets: ["What do you do in your free time?", "Do you prefer indoor or outdoor activities?", "How much time do you spend on your hobbies?"] }
  ],
  "2": [
    { title: "An interesting old object you have in your house", bullets: ["What it is", "Where it came from", "How long it has been in your house", "And explain why you think it is interesting."] },
    { title: "A time when you shared something with someone", bullets: ["Who you shared it with", "What you shared", "Why you shared it with them", "And explain how you felt about sharing it."] },
    { title: "A useful skill you learned from an older person", bullets: ["Who the person is", "What skill they taught you", "How they taught it to you", "And explain how this skill has helped you in life."] }
  ],
  "3": [
    { title: "Culture and Heritage Preservation", bullets: ["Why is it important to preserve old buildings or historic objects?", "How does technology help in preserving historical artifacts?", "Do you think younger people care about traditional heritage?"] },
    { title: "The Sharing Economy", bullets: ["In what ways has the sharing economy (like ridesharing or Airbnb) changed society?", "What are the benefits of sharing resources compared to owning them?", "Can sharing too much lead to trust issues?"] },
    { title: "Education and Role Models", bullets: ["What roles do older people play in raising children in your society?", "Do you think informal learning is more valuable than formal education?", "How has the way children learn changed over the generations?"] }
  ]
};

// Prompts for writing lab
const WRITING_PROMPTS = {
  task1: [
    { title: "Bar Chart: Energy Consumption", desc: "The bar chart shows energy consumption in different sectors (Industry, Residential, Transport, Commercial) in a European nation between 2000 and 2020. Summarize the information by selecting and reporting the main features, and make comparisons where relevant." },
    { title: "Process Diagram: Coffee Production", desc: "The diagram illustrates the process of coffee bean manufacturing from harvesting to commercial distribution. Summarize the information by selecting and reporting the main features." },
    { title: "Map Comparison: Village Development", desc: "The maps show the layout of a coastal village named Ryemouth in 1995 and its modern-day development. Summarize the information by selecting and reporting the main features, and make comparisons where relevant." }
  ],
  task2: [
    { title: "Technology and Social Isolation", desc: "Some people believe that the increasing reliance on digital technology for communication has made people more socially isolated. Others argue it connects people. Discuss both views and give your opinion. Write at least 250 words." },
    { title: "Government vs Individual Health", desc: "Governments should take primary responsibility for public health by regulating sugar, tobacco, and alcohol. Individuals should make their own choices. To what extent do you agree or disagree? Write at least 250 words." },
    { title: "Urban Migration and Housing Problems", desc: "In many countries, more and more people are moving from rural areas to major cities, resulting in severe housing shortages. What are the main causes of this trend, and what measures can be taken to solve the housing problems? Write at least 250 words." }
  ]
};


// --- 2. APP STATE MANAGER ---

class AppState {
  constructor() {
    this.startDate = new Date(2026, 5, 25); // June 25, 2026
    this.examDate = new Date(2026, 6, 25);  // July 25, 2026
    
    this.loadState();
  }

  loadState() {
    // 1. Checklist progress
    const savedProgress = localStorage.getItem("ielts_checklist_progress");
    this.checklist = savedProgress ? JSON.parse(savedProgress) : {};

    // 2. Score Logs for Diagnostics
    const savedLogs = localStorage.getItem("ielts_diagnostic_logs");
    if (savedLogs) {
      this.logs = JSON.parse(savedLogs);
    } else {
      this.logs = [...SEED_LOGS]; // Load seed logs initially
      this.saveLogs();
    }

    // 3. User Active Day Index (Default to today's progress based on date)
    const today = new Date();
    // For testing and simulation, if we are in the date range, calculate day.
    const diffTime = today - this.startDate;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    let calculatedDay = diffDays > 0 && diffDays <= 30 ? diffDays : 1;
    
    // Allow overriding from storage
    const savedDay = localStorage.getItem("ielts_active_day");
    this.activeDay = savedDay ? parseInt(savedDay) : calculatedDay;
  }

  saveChecklist() {
    localStorage.setItem("ielts_checklist_progress", JSON.stringify(this.checklist));
  }

  saveLogs() {
    localStorage.setItem("ielts_diagnostic_logs", JSON.stringify(this.logs));
  }

  setActiveDay(dayNum) {
    this.activeDay = dayNum;
    localStorage.setItem("ielts_active_day", dayNum);
  }

  // Toggle checklist item
  toggleTask(taskId) {
    this.checklist[taskId] = !this.checklist[taskId];
    this.saveChecklist();
    return this.checklist[taskId];
  }

  isTaskCompleted(taskId) {
    return !!this.checklist[taskId];
  }

  // Calculate overall checklist completion percentage
  getOverallCompletionPercent() {
    let totalTasks = 0;
    let completedTasks = 0;

    STUDY_PLAN.forEach(day => {
      day.tasks.forEach(task => {
        totalTasks++;
        if (this.checklist[task.id]) {
          completedTasks++;
        }
      });
    });

    return totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  }

  // Calculate completion percentage for a single day
  getDayCompletionPercent(dayNum) {
    const dayData = STUDY_PLAN.find(d => d.day === dayNum);
    if (!dayData) return 0;
    
    let total = dayData.tasks.length;
    let completed = dayData.tasks.filter(t => this.checklist[t.id]).length;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  }

  // Calculate current streak
  // Streak is defined as consecutive days where at least 1 task was completed up to today (or the active day)
  getStreak() {
    let streak = 0;
    let tempStreak = 0;
    
    // Sort study plan days and count streaks
    for (let dayNum = 1; dayNum <= 30; dayNum++) {
      const dayData = STUDY_PLAN.find(d => d.day === dayNum);
      const hasCompletedTask = dayData.tasks.some(t => this.checklist[t.id]);
      
      if (hasCompletedTask) {
        tempStreak++;
        if (tempStreak > streak) {
          streak = tempStreak;
        }
      } else {
        tempStreak = 0;
      }
    }
    
    return streak;
  }

  // Diagnostics Calculation
  // Group log records by module and sub-topic and get average percentage accuracy
  getDiagnosticsSummary() {
    const summary = {};

    // Group logs
    this.logs.forEach(log => {
      const key = `${log.module}|${log.subtopic}`;
      if (!summary[key]) {
        summary[key] = {
          module: log.module,
          subtopic: log.subtopic,
          scores: [],
          totals: []
        };
      }
      summary[key].scores.push(log.score);
      summary[key].totals.push(log.total);
    });

    // Compute averages
    const results = [];
    for (const key in summary) {
      const item = summary[key];
      let totalPointsObtained = item.scores.reduce((a, b) => a + b, 0);
      let totalPointsPossible = item.totals.reduce((a, b) => a + b, 0);
      let accuracy = totalPointsPossible > 0 ? Math.round((totalPointsObtained / totalPointsPossible) * 100) : 0;

      results.push({
        module: item.module,
        subtopic: item.subtopic,
        totalTests: item.scores.length,
        accuracy: accuracy,
        status: accuracy >= 75 ? "strong" : accuracy >= 60 ? "average" : "weak"
      });
    }

    // Sort: weak first, then by lower accuracy
    results.sort((a, b) => a.accuracy - b.accuracy);
    return results;
  }
}

const state = new AppState();


// --- 3. UI VIEW CONTROLLER ---

document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  setupNavigation();
  updateCountdown();
  renderDashboard();
  renderPlanner();
  renderDiagnostics();
  renderSpeakingGym();
  renderWritingLab();
}

// Sidebar Navigation controller
function setupNavigation() {
  const navItems = document.querySelectorAll(".nav-item");
  const tabContents = document.querySelectorAll(".tab-content");
  
  navItems.forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      
      const targetTab = item.getAttribute("data-tab");
      
      // Update sidebar active state
      navItems.forEach(nav => nav.classList.remove("active"));
      item.classList.add("active");
      
      // Toggle tab views
      tabContents.forEach(content => {
        if (content.id === targetTab) {
          content.classList.add("active");
        } else {
          content.classList.remove("active");
        }
      });
      
      // Update page titles
      const pageTitleMap = {
        dashboard: "IELTS Dashboard",
        planner: "30-Day Calendar Planner",
        diagnostics: "Weakness Diagnostics Tracker",
        speaking: "IELTS Speaking Gym",
        writing: "IELTS Writing Lab",
        grammar: "Band 7.0 Grammar Essentials",
        resources: "IELTS Prep Resources Hub"
      };
      
      const pageSubtitleMap = {
        dashboard: "Your 30-day target band 7.0 dashboard",
        planner: "Manage checklists, daily modules, and grammar trackers",
        diagnostics: "Log mock test scores per sub-topic to identify weakness percentages",
        speaking: "Built-in record and playback modules to improve coherence & timing",
        writing: "Draft essays, check real-time word limits and timed targets",
        grammar: "Learn complex syntax, passive voices, and hedging formulas",
        resources: "Free mock exams, study planners, dictionaries, and YouTube links"
      };
      
      document.getElementById("page-title").innerText = pageTitleMap[targetTab] || "IELTS Master";
      document.getElementById("page-subtitle").innerText = pageSubtitleMap[targetTab] || "";
      
      // Scroll to top
      window.scrollTo(0, 0);
    });
  });

  // Support links that shift tabs (like 'Diagnostic Tracker' from dashboard)
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("tab-link")) {
      e.preventDefault();
      const targetTab = e.target.getAttribute("data-target");
      const targetNav = document.querySelector(`.nav-item[data-tab="${targetTab}"]`);
      if (targetNav) targetNav.click();
    }
  });
}

// Calculate and show countdown until July 25, 2026
function updateCountdown() {
  const currentLocalTime = new Date();
  const examDate = new Date(2026, 6, 25); // July 25, 2026
  
  const timeDiff = examDate - currentLocalTime;
  const daysDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
  
  const countdownBadge = document.getElementById("days-countdown");
  if (daysDiff > 0) {
    countdownBadge.innerText = daysDiff;
  } else if (daysDiff === 0) {
    countdownBadge.innerText = "TODAY";
    document.querySelector(".days-lbl").innerText = "Exam Day!";
  } else {
    countdownBadge.innerText = "Done";
    document.querySelector(".days-lbl").innerText = "Exam Passed";
  }
}


// --- 4. DASHBOARD RENDERER ---

function renderDashboard() {
  // Update overall progress badges
  const progressPercent = state.getOverallCompletionPercent();
  document.getElementById("progress-percent").innerText = `${progressPercent}%`;
  document.getElementById("progress-bar-fill").style.width = `${progressPercent}%`;
  document.getElementById("overall-progress-text").textContent = `${progressPercent}%`;
  
  // SVG circular path dash-offset logic (dash-array size is 100)
  const offset = 100 - progressPercent;
  document.getElementById("overall-progress-circle").setAttribute("stroke-dasharray", `${progressPercent}, 100`);

  // Update streak display
  const streak = state.getStreak();
  document.getElementById("streak-val").innerText = `${streak} Day${streak === 1 ? "" : "s"}`;

  // Today's actions rendering
  const activeDayNum = state.activeDay;
  const activeDayData = STUDY_PLAN.find(d => d.day === activeDayNum);
  
  const todayDateStr = document.getElementById("today-date-str");
  todayDateStr.innerHTML = `Day ${activeDayNum} Module <span style="color:var(--primary); font-weight:700;">(Change Day in Planner)</span>`;
  
  const checklistContainer = document.getElementById("today-checklist-container");
  checklistContainer.innerHTML = "";
  
  if (activeDayData) {
    activeDayData.tasks.forEach(task => {
      const isChecked = state.isTaskCompleted(task.id);
      
      const taskDiv = document.createElement("div");
      taskDiv.className = `task-item ${isChecked ? "completed" : ""}`;
      taskDiv.innerHTML = `
        <label class="check-container">
          <span class="task-text">${task.title}</span>
          <input type="checkbox" data-task-id="${task.id}" ${isChecked ? "checked" : ""}>
          <span class="checkmark"></span>
          <p style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">${task.desc}</p>
        </label>
        <span class="task-meta-tag ${task.category}">${task.category}</span>
      `;
      
      // Attach listener to check/uncheck
      const input = taskDiv.querySelector("input");
      input.addEventListener("change", () => {
        state.toggleTask(task.id);
        renderDashboard();
        renderPlanner(); // Keep planner in sync
      });
      
      checklistContainer.appendChild(taskDiv);
    });
  } else {
    checklistContainer.innerHTML = `<p class="empty-state">No curriculum assigned to Day ${activeDayNum}.</p>`;
  }

  // Update Speaking Cue Card Widget on Dashboard
  // Give them a random topic from speaking gym Cue Cards (Part 2) depending on activeDay
  const part2Topics = SPEAKING_TOPICS["2"];
  const topicIndex = (activeDayNum - 1) % part2Topics.length;
  const cueTopic = part2Topics[topicIndex];
  
  document.getElementById("daily-cue-title").innerText = cueTopic.title;
  const dailyBullets = document.getElementById("daily-cue-bullets");
  dailyBullets.innerHTML = "";
  cueTopic.bullets.forEach(bullet => {
    const li = document.createElement("li");
    li.innerText = bullet;
    dailyBullets.appendChild(li);
  });

  // Render Diagnostics alerts (weakness flags)
  renderWeaknessAlerts();
}

// Surface top 3 weakest categories on dashboard
function renderWeaknessAlerts() {
  const container = document.getElementById("weakness-alert-container");
  const diagnosticSummary = state.getDiagnosticsSummary();
  
  // Filter for items labeled "weak" (< 60%) or "average" (< 75%)
  const weakItems = diagnosticSummary.filter(item => item.accuracy < 70);
  
  if (weakItems.length > 0) {
    container.innerHTML = "";
    // Show top 3 weakest areas
    const displayCount = Math.min(weakItems.length, 3);
    for (let i = 0; i < displayCount; i++) {
      const item = weakItems[i];
      const alertDiv = document.createElement("div");
      alertDiv.className = "weakness-item";
      alertDiv.innerHTML = `
        <div class="weakness-details">
          <span class="name">${item.subtopic}</span>
          <span class="module-lbl">${item.module}</span>
        </div>
        <div class="weakness-score">${item.accuracy}% Accuracy</div>
      `;
      container.appendChild(alertDiv);
    }
  } else if (state.logs.length > 0) {
    // If they have logs and all are strong
    container.innerHTML = `
      <div style="text-align:center; padding:1rem; color:var(--color-success);">
        <strong style="display:block; font-size:1rem; margin-bottom:0.25rem;">Looking Strong! 🎉</strong>
        <p style="font-size:0.8rem; color:var(--text-muted);">All your logged sub-topics average above 70%. Keep practicing to maintain this standard.</p>
      </div>
    `;
  } else {
    // Initial state
    container.innerHTML = `
      <p class="empty-state">No diagnostic data yet. Start tracking your practice scores in the <a href="#diagnostics" class="tab-link" data-target="diagnostics">Diagnostic Tracker</a> to find your weak spots!</p>
    `;
  }
}


// --- 5. PLANNER RENDERER ---

function renderPlanner() {
  const weekSelector = document.getElementById("week-selector");
  const calendarGrid = document.getElementById("calendar-days-grid");
  const dayDetailsContainer = document.getElementById("day-details-container");
  
  let currentSelectedWeek = 1;
  
  // Find which week the state.activeDay belongs to
  if (state.activeDay > 21) currentSelectedWeek = 4;
  else if (state.activeDay > 14) currentSelectedWeek = 3;
  else if (state.activeDay > 7) currentSelectedWeek = 2;

  // Set week buttons active
  const weekButtons = weekSelector.querySelectorAll(".week-tab");
  weekButtons.forEach(btn => {
    const btnWeek = parseInt(btn.getAttribute("data-week"));
    if (btnWeek === currentSelectedWeek) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
    
    // Add click handler
    btn.onclick = () => {
      weekButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderWeekDays(parseInt(btn.getAttribute("data-week")));
    };
  });

  function renderWeekDays(weekNum) {
    calendarGrid.innerHTML = "";
    
    // Calculate range of days for this week
    // Weeks 1-3 have 7 days; Week 4 has 9 days (Days 22 to 30)
    let startDay = (weekNum - 1) * 7 + 1;
    let endDay = weekNum === 4 ? 30 : weekNum * 7;
    
    for (let d = startDay; d <= endDay; d++) {
      const dayData = STUDY_PLAN.find(item => item.day === d);
      if (!dayData) continue;
      
      const dayCompletion = state.getDayCompletionPercent(d);
      const isCompleted = dayCompletion === 100;
      const isActive = d === state.activeDay;
      
      const dayBtn = document.createElement("button");
      dayBtn.className = `cal-day ${isCompleted ? "completed" : ""} ${isActive ? "active" : ""}`;
      dayBtn.innerHTML = `
        <span class="day-num">${d}</span>
        <div class="day-status-dots">
          ${dayData.tasks.map(t => {
            const taskChecked = state.isTaskCompleted(t.id);
            return `<div class="dot" style="background:${taskChecked ? "var(--color-success)" : "rgba(255,255,255,0.2)"}"></div>`;
          }).join("")}
        </div>
      `;
      
      dayBtn.addEventListener("click", () => {
        // Remove active state from all day buttons
        calendarGrid.querySelectorAll(".cal-day").forEach(b => b.classList.remove("active"));
        dayBtn.classList.add("active");
        
        state.setActiveDay(d);
        renderDayDetails(d);
        renderDashboard(); // Synchronize dashboard
      });
      
      calendarGrid.appendChild(dayBtn);
    }
  }

  function renderDayDetails(dayNum) {
    const dayData = STUDY_PLAN.find(d => d.day === dayNum);
    if (!dayData) return;
    
    dayDetailsContainer.innerHTML = `
      <div class="day-header">
        <h3>Day ${dayData.day}: ${dayData.title}</h3>
        <span class="day-theme-lbl">Focus: ${dayData.theme}</span>
      </div>
      <div class="tasks-section">
        <h4>Today's Action Items</h4>
        <div class="tasks-checklist" id="planner-tasks-checklist">
          <!-- tasks filled below -->
        </div>
      </div>
    `;
    
    const checklistDiv = document.getElementById("planner-tasks-checklist");
    dayData.tasks.forEach(task => {
      const isChecked = state.isTaskCompleted(task.id);
      
      const lbl = document.createElement("label");
      lbl.className = "check-container";
      lbl.innerHTML = `
        <span class="task-text">${task.title}</span>
        <input type="checkbox" data-task-id="${task.id}" ${isChecked ? "checked" : ""}>
        <span class="checkmark"></span>
        <p style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">${task.desc}</p>
      `;
      
      lbl.querySelector("input").addEventListener("change", () => {
        state.toggleTask(task.id);
        renderPlanner();
        renderDashboard(); // Keeps dashboard checked lists in sync
      });
      
      checklistDiv.appendChild(lbl);
    });
  }

  // Load active week and day initially
  renderWeekDays(currentSelectedWeek);
  renderDayDetails(state.activeDay);
}


// --- 6. DIAGNOSTICS SCORE TRACKER ---

function renderDiagnostics() {
  const moduleSelect = document.getElementById("log-module");
  const subtopicSelect = document.getElementById("log-subtopic");
  const logForm = document.getElementById("score-log-form");
  
  // Populate sub-topics on module select change
  moduleSelect.onchange = () => {
    const selectedModule = moduleSelect.value;
    subtopicSelect.disabled = false;
    subtopicSelect.innerHTML = `<option value="" disabled selected>Select Sub-Topic</option>`;
    
    if (SUB_TOPICS[selectedModule]) {
      SUB_TOPICS[selectedModule].forEach(sub => {
        const opt = document.createElement("option");
        opt.value = sub;
        opt.innerText = sub;
        subtopicSelect.appendChild(opt);
      });
    }
  };

  // Submit practice score handler
  logForm.onsubmit = (e) => {
    e.preventDefault();
    
    const moduleVal = moduleSelect.value;
    const subtopicVal = subtopicSelect.value;
    const scoreVal = parseFloat(document.getElementById("log-score").value);
    const totalVal = parseFloat(document.getElementById("log-total").value);
    const notesVal = document.getElementById("log-notes").value;
    
    if (!moduleVal || !subtopicVal) return;

    const newLog = {
      id: "log_" + Date.now(),
      date: new Date().toISOString().split("T")[0],
      module: moduleVal,
      subtopic: subtopicVal,
      score: scoreVal,
      total: totalVal,
      notes: notesVal,
      timestamp: Date.now()
    };

    state.logs.unshift(newLog);
    state.saveLogs();
    
    // Clear and reset form
    logForm.reset();
    subtopicSelect.disabled = true;
    subtopicSelect.innerHTML = `<option value="" disabled selected>Select a module first</option>`;
    
    // Re-render
    renderDiagnostics();
    renderDashboard();
  };

  // Render Diagnostics table data
  const tbody = document.getElementById("diagnostics-tbody");
  const emptyStateDiv = document.getElementById("diagnostics-empty");
  const summaryData = state.getDiagnosticsSummary();
  
  tbody.innerHTML = "";
  
  if (summaryData.length > 0) {
    emptyStateDiv.style.display = "none";
    
    summaryData.forEach(item => {
      const tr = document.createElement("tr");
      
      let statusClass = "weak";
      if (item.accuracy >= 75) statusClass = "strong";
      else if (item.accuracy >= 60) statusClass = "average";
      
      tr.innerHTML = `
        <td style="text-transform: capitalize; font-weight: 600;">${item.module}</td>
        <td>${item.subtopic}</td>
        <td>${item.totalTests}</td>
        <td style="font-weight: 800;">${item.accuracy}%</td>
        <td><span class="diag-status-badge ${statusClass}">${item.status}</span></td>
        <td>
          <button class="btn btn-secondary btn-xs focus-on-subtopic-btn" data-subtopic="${item.subtopic}">Practice Now</button>
        </td>
      `;
      
      // Bind quick practice buttons to shift tabs to practice modules
      tr.querySelector(".focus-on-subtopic-btn").addEventListener("click", () => {
        let targetTab = "speaking";
        if (item.module === "writing") targetTab = "writing";
        else if (item.module === "grammar") targetTab = "grammar";
        else if (item.module === "reading" || item.module === "listening") targetTab = "resources";
        
        const targetNav = document.querySelector(`.nav-item[data-tab="${targetTab}"]`);
        if (targetNav) targetNav.click();
      });

      tbody.appendChild(tr);
    });
  } else {
    emptyStateDiv.style.display = "block";
  }

  // Render Log History list
  const historyContainer = document.getElementById("history-items-container");
  historyContainer.innerHTML = "";
  
  state.logs.forEach(log => {
    const li = document.createElement("li");
    li.className = "history-item";
    li.innerHTML = `
      <div class="history-item-left">
        <span class="title">${log.subtopic}</span>
        <span class="meta">${log.date} | Module: <span style="text-transform:capitalize;">${log.module}</span> ${log.notes ? `| Note: "${log.notes}"` : ""}</span>
      </div>
      <div class="history-item-right">
        <span class="history-score">${log.score}/${log.total}</span>
        <button class="btn-delete-log" data-log-id="${log.id}">&times;</button>
      </div>
    `;
    
    li.querySelector(".btn-delete-log").addEventListener("click", () => {
      state.logs = state.logs.filter(l => l.id !== log.id);
      state.saveLogs();
      renderDiagnostics();
      renderDashboard();
    });
    
    historyContainer.appendChild(li);
  });

  // Clear all logs handler
  document.getElementById("clear-logs-btn").onclick = () => {
    if (confirm("Are you sure you want to clear your entire practice score history? This cannot be undone.")) {
      state.logs = [];
      state.saveLogs();
      renderDiagnostics();
      renderDashboard();
    }
  };
}


// --- 7. SPEAKING GYM ---

function renderSpeakingGym() {
  const speakingPartButtons = document.querySelectorAll(".speak-part-btn");
  const topicListContainer = document.getElementById("speaking-topic-list");
  
  let selectedPart = "2"; // Default cue card focus

  speakingPartButtons.forEach(btn => {
    btn.onclick = () => {
      speakingPartButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedPart = btn.getAttribute("data-part");
      loadSpeakingTopics(selectedPart);
    };
  });

  function loadSpeakingTopics(partNum) {
    topicListContainer.innerHTML = "";
    const topics = SPEAKING_TOPICS[partNum];
    
    topics.forEach((topic, idx) => {
      const li = document.createElement("li");
      const activeClass = idx === 0 ? "active" : "";
      li.innerHTML = `<button class="topic-item-btn ${activeClass}">${topic.title}</button>`;
      
      const itemBtn = li.querySelector("button");
      itemBtn.onclick = () => {
        topicListContainer.querySelectorAll(".topic-item-btn").forEach(b => b.classList.remove("active"));
        itemBtn.classList.add("active");
        displayActiveSpeakingTopic(topic, partNum);
      };
      
      topicListContainer.appendChild(li);
    });

    // Display first topic by default
    if (topics.length > 0) {
      displayActiveSpeakingTopic(topics[0], partNum);
    }
  }

  function displayActiveSpeakingTopic(topic, partNum) {
    document.getElementById("speaking-part-badge").innerText = `Speaking Part ${partNum}`;
    document.getElementById("speaking-topic-title").innerText = topic.title;
    
    const cueCardBox = document.getElementById("speaking-cue-card-box");
    const bulletsList = document.getElementById("speaking-cue-card-bullets");
    
    bulletsList.innerHTML = "";
    
    if (partNum === "2") {
      cueCardBox.style.display = "block";
      topic.bullets.forEach(bullet => {
        const li = document.createElement("li");
        li.innerText = bullet;
        bulletsList.appendChild(li);
      });
    } else {
      cueCardBox.style.display = "none"; // Hide cue card structure for parts 1 and 3
    }
    
    // Reset timers and self-evaluation checklists
    resetSpeakingTimers();
    document.querySelectorAll(".evaluation-criteria input[type='checkbox']").forEach(ch => ch.checked = false);
  }

  // Timer variables
  let prepTimerInterval = null;
  let speechTimerInterval = null;
  
  function resetSpeakingTimers() {
    clearInterval(prepTimerInterval);
    clearInterval(speechTimerInterval);
    document.getElementById("prep-timer").innerText = "01:00";
    document.getElementById("speech-timer").innerText = "02:00";
    document.getElementById("btn-start-prep").disabled = false;
    document.getElementById("btn-start-speech").disabled = false;
  }

  // Preparation Timer (1 minute)
  document.getElementById("btn-start-prep").onclick = () => {
    let timeLeft = 60;
    document.getElementById("btn-start-prep").disabled = true;
    
    prepTimerInterval = setInterval(() => {
      timeLeft--;
      const mins = Math.floor(timeLeft / 60).toString().padStart(2, "0");
      const secs = (timeLeft % 60).toString().padStart(2, "0");
      document.getElementById("prep-timer").innerText = `${mins}:${secs}`;
      
      if (timeLeft <= 0) {
        clearInterval(prepTimerInterval);
        alert("Preparation time is up! Start speaking.");
      }
    }, 1000);
  };

  // Speech Timer (2 minutes)
  document.getElementById("btn-start-speech").onclick = () => {
    let timeLeft = 120;
    document.getElementById("btn-start-speech").disabled = true;
    
    speechTimerInterval = setInterval(() => {
      timeLeft--;
      const mins = Math.floor(timeLeft / 60).toString().padStart(2, "0");
      const secs = (timeLeft % 60).toString().padStart(2, "0");
      document.getElementById("speech-timer").innerText = `${mins}:${secs}`;
      
      if (timeLeft <= 0) {
        clearInterval(speechTimerInterval);
        alert("2 minutes completed! Stop speaking.");
      }
    }, 1000);
  };

  // --- Voice Recording Module (HTML5 MediaRecorder API) ---
  const recordBtn = document.getElementById("btn-record");
  const stopRecordBtn = document.getElementById("btn-stop-record");
  const playbackWidget = document.getElementById("speaking-playback");
  const visualizerContainer = document.getElementById("visualizer-bars");
  const statusLbl = document.getElementById("recording-status");
  
  let mediaRecorder = null;
  let chunks = [];

  recordBtn.onclick = async () => {
    chunks = [];
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder = new MediaRecorder(stream);
      
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };
      
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/ogg; codecs=opus" });
        const audioURL = window.URL.createObjectURL(blob);
        playbackWidget.src = audioURL;
        
        // Stop all audio track streams to release microphone
        stream.getTracks().forEach(track => track.stop());
        
        statusLbl.innerText = "Recording saved. Review below.";
        visualizerContainer.classList.remove("recording");
      };
      
      mediaRecorder.start();
      
      // UI Updates
      recordBtn.disabled = true;
      stopRecordBtn.disabled = false;
      visualizerContainer.classList.add("recording");
      statusLbl.innerText = "Recording voice... Speak now!";
    } catch (err) {
      console.error("Audio recording permission denied or not supported:", err);
      alert("Microphone permission denied or not supported. Check browser permissions.");
    }
  };

  stopRecordBtn.onclick = () => {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
      recordBtn.disabled = false;
      stopRecordBtn.disabled = true;
    }
  };

  // Load initial Part 2 Topics
  loadSpeakingTopics("2");
}


// --- 8. WRITING LAB ---

function renderWritingLab() {
  const writeSelectorButtons = document.querySelectorAll(".write-tab-btn");
  const promptList = document.getElementById("writing-prompt-list");
  
  let currentTask = "task2"; // Default essay focus

  writeSelectorButtons.forEach(btn => {
    btn.onclick = () => {
      writeSelectorButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentTask = btn.getAttribute("data-task");
      loadWritingPrompts(currentTask);
    };
  });

  function loadWritingPrompts(taskType) {
    promptList.innerHTML = "";
    const prompts = WRITING_PROMPTS[taskType];
    
    prompts.forEach((prompt, idx) => {
      const li = document.createElement("li");
      const activeClass = idx === 0 ? "active" : "";
      li.innerHTML = `<button class="topic-item-btn ${activeClass}">${prompt.title}</button>`;
      
      const itemBtn = li.querySelector("button");
      itemBtn.onclick = () => {
        promptList.querySelectorAll(".topic-item-btn").forEach(b => b.classList.remove("active"));
        itemBtn.classList.add("active");
        displayActiveWritingPrompt(prompt, taskType);
      };
      
      promptList.appendChild(li);
    });

    if (prompts.length > 0) {
      displayActiveWritingPrompt(prompts[0], taskType);
    }
  }

  function displayActiveWritingPrompt(prompt, taskType) {
    document.getElementById("writing-badge").innerText = taskType === "task1" ? "Task 1 (Report/Letter)" : "Task 2 (Academic Essay)";
    document.getElementById("writing-prompt-title").innerText = prompt.title;
    document.getElementById("writing-prompt-desc").innerText = prompt.desc;
    
    const minLabel = document.getElementById("word-min-label");
    minLabel.innerText = taskType === "task1" ? "(Min 150 words)" : "(Min 250 words)";
    
    // Clear editor
    document.getElementById("writing-textarea").value = "";
    document.getElementById("word-count").innerText = "0";
    document.getElementById("word-count").style.color = "var(--text-muted)";
    
    // Reset timer
    resetWritingTimer();
  }

  // Word counter logic
  const textarea = document.getElementById("writing-textarea");
  const wordCountSpan = document.getElementById("word-count");
  
  textarea.addEventListener("input", () => {
    const text = textarea.value.trim();
    if (text === "") {
      wordCountSpan.innerText = "0";
      wordCountSpan.style.color = "var(--text-muted)";
      return;
    }
    
    const words = text.split(/\s+/).filter(word => word.length > 0);
    const count = words.length;
    wordCountSpan.innerText = count;
    
    const minTarget = currentTask === "task1" ? 150 : 250;
    if (count >= minTarget) {
      wordCountSpan.style.color = "var(--color-success)";
    } else {
      wordCountSpan.style.color = "var(--color-warning)";
    }
  });

  // Timed simulated exam stopwatch
  let writingTimerInterval = null;
  let timeElapsed = 0;
  let timerRunning = false;
  
  const timerBtn = document.getElementById("btn-toggle-writing-timer");
  const clockSpan = document.getElementById("writing-timer-clock");
  
  function resetWritingTimer() {
    clearInterval(writingTimerInterval);
    timeElapsed = 0;
    timerRunning = false;
    clockSpan.innerText = "00:00";
    timerBtn.innerText = "Start Timer";
    timerBtn.className = "btn btn-secondary btn-xs";
  }

  timerBtn.onclick = () => {
    if (timerRunning) {
      // Pause
      clearInterval(writingTimerInterval);
      timerRunning = false;
      timerBtn.innerText = "Resume";
      timerBtn.className = "btn btn-primary btn-xs";
    } else {
      // Start
      timerRunning = true;
      timerBtn.innerText = "Pause";
      timerBtn.className = "btn btn-danger btn-xs";
      
      writingTimerInterval = setInterval(() => {
        timeElapsed++;
        const mins = Math.floor(timeElapsed / 60).toString().padStart(2, "0");
        const secs = (timeElapsed % 60).toString().padStart(2, "0");
        clockSpan.innerText = `${mins}:${secs}`;
      }, 1000);
    }
  };

  // Draft controls
  const saveDraftBtn = document.getElementById("btn-save-draft");
  const clearDraftBtn = document.getElementById("btn-clear-draft");

  saveDraftBtn.onclick = () => {
    const text = textarea.value.trim();
    if (text === "") {
      alert("Editor is empty. Type some content before saving.");
      return;
    }
    
    localStorage.setItem(`ielts_writing_draft_${currentTask}`, text);
    alert("Draft saved to browser storage successfully!");
  };

  clearDraftBtn.onclick = () => {
    if (confirm("Are you sure you want to clear the editor? Any unsaved writing will be lost.")) {
      textarea.value = "";
      wordCountSpan.innerText = "0";
      wordCountSpan.style.color = "var(--text-muted)";
      resetWritingTimer();
    }
  };

  // Load initially
  loadWritingPrompts("task2");
}
