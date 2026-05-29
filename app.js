/* ==========================================================================
   PRINCIPLES AND PRACTICE OF MANAGEMENT (PPM) STUDY PORTAL DATABASE & LOGIC
   ========================================================================== */

const STUDY_DATA = {
  unit1: {
    title: "Unit 1: Introduction",
    badge: "Syllabus Guide (25 Marks)",
    sections: {
      sectionA: {
        title: "Section A: Quick Definitions (2 Marks × 5 Questions = 10 Marks)",
        subtitle: "Click on any question card below to reveal the answer!",
        questions: [
          {
            q: "What is the meaning of coordination?",
            a: "<p>Coordination means linking and aligning the work of different departments and employees so everyone works smoothly toward the same corporate target.</p><div class='memorize-box'><div class='memorize-title'>Easy Way to Memorize</div>It is called the <strong>'essence of management'</strong> because it acts like a thread that binds all other management steps (planning, organizing, staffing, directing) together.</div>"
          },
          {
            q: "What are the five key functions of management?",
            a: "<p>The five core duties of a manager are:</p><ol><li><strong>Planning:</strong> Setting goals.</li><li><strong>Organizing:</strong> Arranging work and budgets.</li><li><strong>Staffing:</strong> Hiring the right people.</li><li><strong>Directing:</strong> Guiding and motivating staff.</li><li><strong>Controlling:</strong> Checking results and correcting errors.</li></ol>"
          },
          {
            q: "Define Scientific Management.",
            a: "<p>F.W. Taylor defined it as: <em>'Knowing exactly what you want men to do and seeing that they do it in the best and cheapest way.'</em></p><div class='memorize-box'><div class='memorize-title'>Easy Way to Memorize</div>Replacing guesswork (<strong>rules of thumb</strong>) with researched scientific work methods to maximize factory speed and efficiency.</div>"
          },
          {
            q: "What are the key limitations of Weber's Bureaucracy?",
            a: "<ul><li><strong>Too slow (Red Tape):</strong> Too many strict rules and paper approvals delay decision-making.</li><li><strong>Kills creativity:</strong> Workers must follow rules blindly, meaning they lose their freedom to suggest fresh, new ideas.</li></ul>"
          },
          {
            q: "What is the main idea of Indian Ethos in management?",
            a: "<p>Indian Ethos teaches that managers should treat their company as a single living family, prioritize moral values over greedy profits, and practice self-discipline before leading others.</p>"
          }
        ]
      },
      sectionB: {
        title: "Section B: Medium Explanations (5 Marks - Choose 1 of 3 Options)",
        subtitle: "Click on your preferred option to study!",
        isChoice: true,
        questions: [
          {
            q: "Option A: Differentiate between Classical theory and Neo-classical theory.",
            a: "<div class='custom-table-wrapper'><table class='custom-table'><thead><tr><th>Feature</th><th>Classical Theory (Old-School)</th><th>Neo-Classical Theory (Human Relations)</th></tr></thead><tbody><tr><td><strong>View of Workers</strong></td><td>Treats workers as cheap machines (<strong>'Economic Man'</strong> who only works for money).</td><td>Treats workers as complex human beings with feelings and social needs (<strong>'Social Man'</strong>).</td></tr><tr><td><strong>Core Focus</strong></td><td>Strict rules, rigid boss ladder, task speed, and zero emotions.</td><td>Worker morale, psychological health, and informal workplace friendships.</td></tr><tr><td><strong>Boss Style</strong></td><td>Autocratic, strict, and highly bossy.</td><td>Democratic, supportive, and highly friendly.</td></tr></tbody></table></div>"
          },
          {
            q: "Option B: Explain the difference between Management and Administration.",
            a: "<div class='custom-table-wrapper'><table class='custom-table'><thead><tr><th>Feature</th><th>Management</th><th>Administration</th></tr></thead><tbody><tr><td><strong>Nature</strong></td><td>An executing function (doing the work).</td><td>A thinking and policy-making function.</td></tr><tr><td><strong>Level</strong></td><td>Middle and lower levels of managers.</td><td>Top level (owners, board of directors).</td></tr><tr><td><strong>Focus</strong></td><td>How to complete targets within standard guidelines.</td><td>Deciding corporate values, overall goals, and long-term plans.</td></tr></tbody></table></div>"
          },
          {
            q: "Option C: Discuss the importance of coordination in a large business organization.",
            a: "<ul><li><strong>Prevents Conflicts:</strong> Aligns different departments (like Sales and Production) so they do not fight or duplicate work.</li><li><strong>Handles Growth:</strong> As a company grows bigger, coordination ensures new branches work in sync.</li><li><strong>Optimizes Resources:</strong> Reduces wastage of labor time, cash, and machinery by scheduling tasks properly.</li></ul>"
          }
        ]
      },
      sectionC: {
        title: "Section C: High-Weight Essay (10 Marks - Choose 1 of 2 Options)",
        isChoice: true,
        questions: [
          {
            q: "Option A: Explain Henry Fayol’s principles of management (specifically the top 6).",
            a: "<p>Henri Fayol proposed 14 universal principles of management to guide top bosses in running an organization smoothly. Here are the top 6 in simple terms:</p><ol><li><strong>Division of Work:</strong> Divide big tasks into specialized, tiny jobs. This increases worker speed and efficiency.</li><li><strong>Unity of Command:</strong> An employee must receive orders from <strong>only one boss</strong>. Receiving orders from two bosses leads to confusion and arguments.</li><li><strong>Unity of Direction:</strong> One head and one plan for a group of activities sharing the same target.</li><li><strong>Scalar Chain:</strong> The formal line of authority from top bosses to lower workers. (In emergencies, they can use a lateral shortcut called a <strong>'Gang Plank'</strong>).</li><li><strong>Subordination of Individual Interest:</strong> The goals of the entire company must take absolute priority over any worker's personal desires.</li><li><strong>Esprit de Corps:</strong> Fostering strong team spirit, mutual trust, and harmony inside the workplace.</li></ol>"
          },
          {
            q: "Option B: Explain Henry Mintzberg’s 10 Managerial Roles with simple, real-world examples.",
            a: "<p>Mintzberg observed that managers perform 10 specialized roles split into 3 main categories:</p><h3>1. Interpersonal Roles (Dealing with People)</h3><ul><li><strong>Figurehead:</strong> Symbolic, ceremonial duties (Example: Welcoming guests or signing papers).</li><li><strong>Leader:</strong> Guiding, hiring, and motivating employees.</li><li><strong>Liaison:</strong> Linking the company to external networks or partners.</li></ul><h3>2. Informational Roles (Dealing with Data)</h3><ul><li><strong>Monitor:</strong> Searching and gathering market and internal data.</li><li><strong>Disseminator:</strong> Sharing crucial updates internally with workers.</li><li><strong>Spokesperson:</strong> Sharing company news with the outside world (like journalists).</li></ul><h3>3. Decisional Roles (Making Choices)</h3><ul><li><strong>Entrepreneur:</strong> Starting new projects and driving changes.</li><li><strong>Disturbance Handler:</strong> Solving sudden crises, disputes, or strikes.</li><li><strong>Resource Allocator:</strong> Deciding who gets cash, machinery, and workers.</li><li><strong>Negotiator:</strong> Bargaining with clients, suppliers, or unions.</li></ul>"
          }
        ]
      }
    }
  },
  unit2: {
    title: "Unit 2: Planning & Strategy",
    badge: "Syllabus Guide (25 Marks)",
    sections: {
      sectionA: {
        title: "Section A: Quick Definitions (2 Marks × 5 Questions = 10 Marks)",
        subtitle: "Click on any question card below to reveal the answer!",
        questions: [
          {
            q: "What is the difference between 'Risk' and 'Uncertainty' environments?",
            a: "<p><strong>Risk environment:</strong> You do not know the exact outcome, but you have enough past data to calculate the mathematical chance of success (like flipping a coin).</p><p><strong>Uncertainty environment:</strong> You have zero data, and the future is totally unpredictable. You cannot calculate any mathematical chances.</p>"
          },
          {
            q: "Define 'Planning Premises'.",
            a: "<p>Planning premises are the future assumptions, forecasts, and guesses about the environment that you use as a foundation to make your plans.</p><div class='memorize-box'><div class='memorize-title'>Examples to Memorize</div>Guesses about next year's inflation, customer taste shifts, or new tax rules.</div>"
          },
          {
            q: "What is the meaning of Management by Objectives (MBO)?",
            a: "<p>MBO is a management style where managers and workers jointly set clear targets together and check workers based on their actual results.</p><div class='memorize-box'><div class='memorize-title'>Easy Way to Memorize</div>Setting clear targets and judging performance strictly on final outcomes (<strong>Management by Results</strong>).</div>"
          },
          {
            q: "State two key barriers to effective planning.",
            a: "<ol><li><strong>Dynamic Environment:</strong> Rapid market changes, unpredictable policies, and new technology make plans go wrong.</li><li><strong>Lack of Dedication:</strong> If bosses or workers do not care about execution, the plan remains only on paper.</li></ol>"
          },
          {
            q: "What are the different levels of business strategy?",
            a: "<p>Business strategy is designed at three distinct levels:</p><ol><li><strong>Corporate Level:</strong> High-level plans made by top bosses for the whole firm.</li><li><strong>Business Level:</strong> Division-level plans to beat rivals in a specific product line.</li><li><strong>Functional Level:</strong> Daily plans made by department managers (e.g., Marketing, HR).</li></ol>"
          }
        ]
      },
      sectionB: {
        title: "Section B: Medium Explanations (5 Marks - Choose 1 of 3 Options)",
        subtitle: "Click on your preferred option to study!",
        isChoice: true,
        questions: [
          {
            q: "Option A: Differentiate between Planning and Strategy using a simple table.",
            a: "<div class='custom-table-wrapper'><table class='custom-table'><thead><tr><th>Feature</th><th>Planning</th><th>Strategy</th></tr></thead><tbody><tr><td><strong>Main Focus</strong></td><td>Outlines *what* to do and *how* to allocate daily budgets. Focuses on internal work.</td><td>Outlines *how to win* and defeat rival brands. Focuses on external competitive market.</td></tr><tr><td><strong>Horizon</strong></td><td>Short to medium-term (daily, monthly, or annual plans).</td><td>Long-term (usually looking 3 to 5+ years ahead).</td></tr><tr><td><strong>Flexibility</strong></td><td>Highly structured and less flexible once finalized.</td><td>Dynamic and highly flexible to quickly counter competitor actions.</td></tr></tbody></table></div>"
          },
          {
            q: "Option B: Explain the difference between standing plans and single-use plans.",
            a: "<div class='custom-table-wrapper'><table class='custom-table'><thead><tr><th>Feature</th><th>Single-Use Plan</th><th>Standing Plan</th></tr></thead><tbody><tr><td><strong>Purpose</strong></td><td>Made only once for a special, unique goal (non-recurring).</td><td>Created for activities that happen repeatedly (recurring).</td></tr><tr><td><strong>Examples</strong></td><td>Annual project budget, single program timeline.</td><td>Company policies, office safety rules, code of conduct.</td></tr></tbody></table></div>"
          },
          {
            q: "Option C: Explain the decision-making environments of Certainty, Risk, and Uncertainty.",
            a: "<ul><li><strong>Certainty:</strong> The manager knows the exact outcome of every choice. Risk is zero because facts are perfectly clear.</li><li><strong>Risk:</strong> The manager does not know the future, but has enough data to calculate the probability of success.</li><li><strong>Uncertainty:</strong> The future is completely dark. The manager has zero past statistics and must rely on gut feeling.</li></ul>"
          }
        ]
      },
      sectionC: {
        title: "Section C: High-Weight Essay (10 Marks - Choose 1 of 2 Options)",
        isChoice: true,
        questions: [
          {
            q: "Option A: Explain Michael Porter's Five Forces Model of competitive analysis.",
            a: "<p>Porter’s model helps managers analyze five competitive forces in a market to see if an industry is profitable and attractive:</p><ol><li><strong>Threat of New Competitors:</strong> How easy is it for new rivals to start? Easy if startup costs are low and there are few government barriers.</li><li><strong>Bargaining Power of Buyers (Customers):</strong> The power customers have to demand lower prices. High if there are many alternative brands and switching to a rival is free.</li><li><strong>Bargaining Power of Suppliers:</strong> The power sellers of raw materials have to raise prices. High if there are very few suppliers of a key component.</li><li><strong>Threat of Substitute Products:</strong> The risk of customers switching to a completely different type of product that solves the same need (e.g., train vs. flight).</li><li><strong>Intensity of Competitive Rivalry:</strong> The degree of direct fighting among existing players. High if there are many equal-sized competitors.</li></ol>"
          },
          {
            q: "Option B: Discuss the three levels of strategy inside modern corporations.",
            a: "<p>Corporate strategies are designed at three distinct hierarchical levels to ensure smooth goal alignment from the top boss down to daily workflows:</p><ol><li><strong>Corporate-Level Strategy (Highest Level):</strong><ul><li><em>Made by:</em> Top Management (CEO, Board).</li><li><em>Core Focus:</em> Deciding the overall scope and direction of the entire multi-business corporation.</li><li><em>Key Question:</em> <strong>'What businesses should we buy, expand, or sell off?'</strong></li><li><em>Example:</em> Google deciding to buy a robotic startup.</li></ul></li><li><strong>Business-Level Strategy (Middle Level):</strong><ul><li><em>Made by:</em> Division Heads and SBU Managers.</li><li><em>Core Focus:</em> Deciding how to compete successfully in a specific product market against direct rivals.</li><li><em>Examples:</em> Cost Leadership (being the cheapest) or Differentiation (offering premium, unique features).</li></ul></li><li><strong>Functional-Level Strategy (Operational Level):</strong><ul><li><em>Made by:</em> Department Heads (HR, Marketing, Finance).</li><li><em>Core Focus:</em> Maximizing departmental efficiency to support higher strategies.</li><li><em>Example:</em> Running a Google ad campaign.</li></ul></li></ol>"
          }
        ]
      }
    }
  },
  unit3: {
    title: "Unit 3: Motivation",
    badge: "Syllabus Guide (25 Marks)",
    sections: {
      sectionA: {
        title: "Section A: Quick Definitions (2 Marks × 5 Questions = 10 Marks)",
        subtitle: "Click on any question card below to reveal the answer!",
        questions: [
          {
            q: "What is the difference between financial and non-financial incentives?",
            a: "<p><strong>Financial incentives:</strong> Direct cash rewards given to motivate workers (e.g., cash bonuses, salary hikes, commissions).</p><p><strong>Non-financial incentives:</strong> Psychological or job-related rewards that do not involve money (e.g., praise, safety contracts, job titles).</p>"
          },
          {
            q: "What is the core idea of John Adams' Equity Theory of Motivation?",
            a: "<p>This theory states that workers compare the effort they put in and rewards they get with the effort and rewards of their colleagues. If they feel treated unfairly, they become highly demotivated.</p>"
          },
          {
            q: "Define the main concept of reinforcement theory.",
            a: "<p>This theory says that human behavior is shaped by its consequences. If a behavior is rewarded (positive reinforcement), it will be repeated. If it is punished, it will stop.</p>"
          },
          {
            q: "Explain the difference between hygiene and motivator factors in Herzberg's theory.",
            a: "<p><strong>Hygiene factors:</strong> External items (like pay or a safe desk). If missing, you get angry. If present, they do not motivate you.</p><p><strong>Motivators:</strong> Internal feelings (like getting praised or growing). They make you actively love your work and work hard.</p>"
          },
          {
            q: "What does the Goal-Setting Theory of motivation propose?",
            a: "<p>This theory says that setting highly specific and challenging (but realistic) goals leads to much higher worker performance than giving vague advice like 'do your best'.</p>"
          }
        ]
      },
      sectionB: {
        title: "Section B: Medium Explanations (5 Marks - Choose 1 of 3 Options)",
        subtitle: "Click on your preferred option to study!",
        isChoice: true,
        questions: [
          {
            q: "Option A: Differentiate between McGregor's Theory X and Theory Y assumptions.",
            a: "<div class='custom-table-wrapper'><table class='custom-table'><thead><tr><th>Feature</th><th>Theory X Assumptions</th><th>Theory Y Assumptions</th></tr></thead><tbody><tr><td><strong>Worker Attitude</strong></td><td>Workers are naturally lazy, dislike work, and will avoid it if possible.</td><td>Working is natural to humans, just like rest or play.</td></tr><tr><td><strong>Need for Control</strong></td><td>Managers must monitor, direct, and threaten them with punishment.</td><td>Committed workers will guide themselves without any boss watching.</td></tr><tr><td><strong>Responsibility</strong></td><td>Workers avoid taking responsibility and just want a safe job.</td><td>Under good conditions, workers actively seek out responsibility.</td></tr></tbody></table></div>"
          },
          {
            q: "Option B: State the core differences between Hygiene and Motivator factors in Herzberg's theory.",
            a: "<div class='custom-table-wrapper'><table class='custom-table'><thead><tr><th>Feature</th><th>Hygiene Factors</th><th>Motivator Factors</th></tr></thead><tbody><tr><td><strong>Function</strong></td><td>Prevent job dissatisfaction (but do not motivate).</td><td>Actively create job satisfaction and boost performance.</td></tr><tr><td><strong>Nature</strong></td><td>Extrinsic (Job Context - environmental things).</td><td>Intrinsic (Job Content - internal feelings).</td></tr><tr><td><strong>Examples</strong></td><td>Wages, workspace safety, office relations.</td><td>Praise, achievements, career promotions.</td></tr></tbody></table></div>"
          },
          {
            q: "Option C: Explain the Equity Theory of motivation in simple terms.",
            a: "<p>Equity theory says humans seek fairness. We calculate our inputs (hard work, hours) and outputs (pay, recognition) and compare it to our coworkers:</p><ul><li>If the ratio is <strong>equal</strong>, we feel happy and motivated.</li><li>If the ratio is <strong>unequal</strong>, we feel cheated, become demotivated, and might reduce our speed or quit.</li></ul>"
          }
        ]
      },
      sectionC: {
        title: "Section C: High-Weight Essay (10 Marks - Choose 1 of 2 Options)",
        isChoice: true,
        questions: [
          {
            q: "Option A: Explain Maslow's Hierarchy of Needs theory using a pyramid diagram.",
            a: "<p>Abraham Maslow stated that humans have a pyramid of 5 basic needs. Lower-level needs must be met first:</p><ol><li><strong>Physiological Needs (Survival):</strong> Basic survival essentials (food, water, shelter, basic wages).</li><li><strong>Safety Needs (Security):</strong> Protection from physical and financial harm (job security, insurance, safe workspace).</li><li><strong>Social Needs (Belonging):</strong> Love, acceptance, and friendship (supportive team, friendships).</li><li><strong>Esteem Needs (Status):</strong> Status, respect, and appreciation (praise, job titles, public recognition).</li><li><strong>Self-Actualization Needs (Growth):</strong> Reaching one's ultimate potential and growth (challenging projects, complete creative freedom).</li></ol><div class='memorize-box'><div class='memorize-title'>Rule of Motivation</div>Once a lower need is satisfied, it stops motivating you, and the next level of need arises.</div>"
          },
          {
            q: "Option B: Explain Herzberg's Two-Factor Theory and list the differences between Hygiene and Motivation factors.",
            a: "<p>Frederick Herzberg stated that job satisfaction and job dissatisfaction are driven by two completely different sets of factors:</p><h3>1. Hygiene Factors (Job Context)</h3><p>These are external things (like salary, company policy, supervisor quality, clean toilets). If they are missing, you get extremely angry and dissatisfied. But having them does not actively motivate you.</p><h3>2. Motivator Factors (Job Content)</h3><p>These are internal feelings (like achieving goals, getting praised, promotion, creative work). Having them actively motivates you to work super hard and love your job.</p>"
          }
        ]
      }
    }
  },
  unit4: {
    title: "Unit 4: Leadership",
    badge: "Syllabus Guide (25 Marks)",
    sections: {
      sectionA: {
        title: "Section A: Quick Definitions (2 Marks × 5 Questions = 10 Marks)",
        subtitle: "Click on any question card below to reveal the answer!",
        questions: [
          {
            q: "Explain the 'Managerial Grid Theory' of Blake and Mouton.",
            a: "<p>This theory rates leadership styles using a grid based on two focus points: <strong>Concern for People</strong> (Y-axis) and <strong>Concern for Production</strong> (X-axis).</p><div class='memorize-box'><div class='memorize-title'>Best Style to Memorize</div>The <strong>9,9 (Team Management)</strong> style is considered the best because it shows ultimate concern for both workers and task targets.</div>"
          },
          {
            q: "State two features of Autocratic leadership.",
            a: "<ol><li><strong>Bossy Decisions:</strong> The leader makes all decisions alone without asking anyone.</li><li><strong>One-Way Speech:</strong> Orders flow strictly downward from boss to workers.</li></ol>"
          },
          {
            q: "State two features of Laissez-faire leadership.",
            a: "<ol><li><strong>Total Freedom:</strong> Workers make all their own choices and decisions independently.</li><li><strong>No Bossing:</strong> The leader only helps when workers ask for it.</li></ol>"
          },
          {
            q: "What does Rensis Likert’s Scale Theory propose?",
            a: "<p>Likert set 4 levels of leadership, going from extremely bossy (System 1: Exploitative-Authoritative) to extremely friendly and group-centered (System 4: Participative Group - deemed the best style).</p>"
          },
          {
            q: "What is the difference between Transactional and Transformational leadership?",
            a: "<p><strong>Transactional leadership:</strong> A simple contract deal: do your daily job well and get rewards; make mistakes and get punished.</p><p><strong>Transformational leadership:</strong> Inspiring workers to change and grow by sharing a beautiful common dream.</p>"
          }
        ]
      },
      sectionB: {
        title: "Section B: Medium Explanations (5 Marks - Choose 1 of 3 Options)",
        subtitle: "Click on your preferred option to study!",
        isChoice: true,
        questions: [
          {
            q: "Option A: Compare Transactional vs. Transformational leadership in a simple table.",
            a: "<div class='custom-table-wrapper'><table class='custom-table'><thead><tr><th>Feature</th><th>Transactional Leadership</th><th>Transformational Leadership</th></tr></thead><tbody><tr><td><strong>Main Goal</strong></td><td>Keeps daily work steady and respects formal contracts.</td><td>Drives change, innovation, and inspires a shared vision.</td></tr><tr><td><strong>How they lead</strong></td><td>Uses simple reward-and-punishment deals.</td><td>Uses personal charisma, inspiration, and coaching.</td></tr><tr><td><strong>Leader Role</strong></td><td>Directing, monitoring, and fixing worker mistakes.</td><td>Empowering and growing workers into leaders.</td></tr></tbody></table></div>"
          },
          {
            q: "Option B: Differentiate between Autocratic and Participative leadership styles.",
            a: "<div class='custom-table-wrapper'><table class='custom-table'><thead><tr><th>Feature</th><th>Autocratic Leadership (Bossy)</th><th>Participative Leadership (Friendly)</th></tr></thead><tbody><tr><td><strong>Decision Making</strong></td><td>Made 100% by the boss alone.</td><td>Workers are consulted, decisions are joint.</td></tr><tr><td><strong>Trust level</strong></td><td>Zero trust in subordinates.</td><td>High trust and delegation.</td></tr><tr><td><strong>Communication</strong></td><td>One-way top-to-bottom.</td><td>Two-way open discussions.</td></tr></tbody></table></div>"
          },
          {
            q: "Option C: Explain Blake and Mouton's Managerial Grid theory in simple terms.",
            a: "<p>This grid rates managers on a scale of 1 to 9 on two axes:</p><ul><li><strong>Concern for Production (X-axis):</strong> Focus on work output.</li><li><strong>Concern for People (Y-axis):</strong> Focus on employee happiness.</li></ul><p>Key positions: 1,1 (Impoverished - worst), 9,1 (Task management - bossy), 1,9 (Country Club - happy but slow), and <strong>9,9 (Team management - ideal best)</strong>.</p>"
          }
        ]
      },
      sectionC: {
        title: "Section C: High-Weight Essay (10 Marks - Choose 1 of 2 Options)",
        isChoice: true,
        questions: [
          {
            q: "Option A: Discuss Hersey and Blanchard's Situational Leadership Model.",
            a: "<p>This situational theory says there is no single best style of leadership. A leader must adapt their style in response to the <strong>Readiness level</strong> of the followers (their combination of ability and willingness):</p><ol><li><strong>Telling (S1):</strong> High Task, Low Relationship focus. Used when followers are unable and unwilling (R1). The boss gives strict, one-way orders.</li><li><strong>Selling (S2):</strong> High Task, High Relationship focus. Used when followers are unable but willing (R2). The boss guides tasks but explains decisions to keep them motivated.</li><li><strong>Participating (S3):</strong> Low Task, High Relationship focus. Used when followers are able but unwilling or insecure (R3). The boss shares decisions to build trust.</li><li><strong>Delegating (S4):</strong> Low Task, Low Relationship focus. Used when followers are highly able and willing (R4). The boss gives complete freedom.</li></ol>"
          },
          {
            q: "Option B: Discuss the Behavioural theories of leadership (specifically the Ohio State and University of Michigan studies).",
            a: "<p>Behavioural theories state that great leaders are made, not born. They focus on what leaders do (their actions and behaviors):</p><h3>1. Ohio State University Study</h3><p>Identified two main leadership behaviors:</p><ul><li><strong>Initiating Structure (Task-oriented):</strong> Organizing work, setting schedules, and defining clear tasks.</li><li><strong>Consideration (People-oriented):</strong> Showing high trust, respect, and warm relationships with subordinates.</li></ul><h3>2. University of Michigan Study</h3><p>Identified two opposite leadership styles:</p><ul><li><strong>Employee-Centered:</strong> Focuses heavily on warm workplace relations, employee safety, and growth. (Achieves higher long-run output).</li><li><strong>Production-Centered:</strong> Focuses strictly on physical output, speed, and standard rules.</li></ul>"
          }
        ]
      }
    }
  },
  unit5: {
    title: "Unit 5: Contemporary Issues",
    badge: "Syllabus Guide (25 Marks)",
    sections: {
      sectionA: {
        title: "Section A: Quick Definitions (2 Marks × 5 Questions = 10 Marks)",
        subtitle: "Click on any question card below to reveal the answer!",
        questions: [
          {
            q: "What is the meaning of 'Workplace Diversity'?",
            a: "<p>Having workers of different ages, genders, cultures, and physical skills inside one office. It brings fresh viewpoints to the team, boosting creativity.</p>"
          },
          {
            q: "Define 'Democracy in management'.",
            a: "<p>A system where employees participate in corporate choices and decision-making, often through voting and discussions, rather than only following orders.</p>"
          },
          {
            q: "What is 'Sociocracy' in corporate organizational structure?",
            a: "<p>A modern, flat corporate structure that uses circular, self-managed teams to make decisions based on <strong>consent</strong> (meaning no member has a valid objection), ensuring complete equality.</p>"
          },
          {
            q: "State two major environmental challenges faced by businesses today.",
            a: "<ol><li><strong>Pollution Control:</strong> Reducing carbon emissions and factory waste.</li><li><strong>Resource Scarcity:</strong> Moving to sustainable resources (like recycling and green energy) to avoid running out of raw inputs.</li></ol>"
          },
          {
            q: "What is the relevance of Indian values & ethics in management?",
            a: "<p>Indian Ethos keeps corporate governance honest and transparent. It teaches doing work selflessly (<em>Nishkama Karma</em>) and working for the collective good (<em>Lokusangraha</em>).</p>"
          }
        ]
      },
      sectionB: {
        title: "Section B: Medium Explanations (5 Marks - Choose 1 of 3 Options)",
        subtitle: "Click on your preferred option to study!",
        isChoice: true,
        questions: [
          {
            q: "Option A: Discuss the major ethical and environmental challenges faced by corporations in the 21st century.",
            a: "<ul><li><strong>Pollution & Climate Pressure:</strong> Spikes in green laws forcing firms to lower carbon outputs and switch to clean wind/solar energies.</li><li><strong>Data Safety and Privacy:</strong> Massive ethical duty to protect consumer data securely and prevent breaches (like GDPR compliance).</li><li><strong>Preventing Bribery and Fraud:</strong> Maintaining absolute transparency in financial accounting and avoiding corrupt deals.</li><li><strong>Circular Economy (Waste):</strong> Minimizing packaging plastic, recycling scrap, and targeting zero waste to avoid landfills.</li></ul>"
          },
          {
            q: "Option B: Explain the difference between Democracy and Sociocracy in corporate structures.",
            a: "<div class='custom-table-wrapper'><table class='custom-table'><thead><tr><th>Feature</th><th>Democracy</th><th>Sociocracy</th></tr></thead><tbody><tr><td><strong>Decision Rule</strong></td><td>Majority voting wins (sometimes ignoring the minority).</td><td>Consent based (decisions are made only if no member objects).</td></tr><tr><td><strong>Structure</strong></td><td>Usually standard hierarchy with voting slots.</td><td>Interlinked circular, self-governing teams.</td></tr><tr><td><strong>Equality</strong></td><td>Focuses on political voting rights.</td><td>Focuses on equal voice in discussions.</td></tr></tbody></table></div>"
          },
          {
            q: "Option C: Discuss the advantages of workplace diversity inside modern businesses.",
            a: "<ul><li><strong>Boosts Creativity:</strong> People from different backgrounds bring fresh, unique ideas.</li><li><strong>Better Problem Solving:</strong> Looking at issues from different angles helps find the best answers.</li><li><strong>Market reach:</strong> A diverse team understands and connects with diverse customer groups easily.</li></ul>"
          }
        ]
      },
      sectionC: {
        title: "Section C: High-Weight Essay (10 Marks - Choose 1 of 2 Options)",
        isChoice: true,
        questions: [
          {
            q: "Option A: Explain the impact of Digitization and Automation on contemporary management processes.",
            a: "<p>Digitization (converting work into digital formats) and Automation (using machines/software instead of hands) have changed the way companies operate:</p><h3>Key Positive Impacts</h3><ol><li><strong>Data-Driven Decisions (Planning):</strong> Using Big Data and AI tools to predict customer demand with high accuracy.</li><li><strong>Flat Hierarchies (Organizing):</strong> Digital tools (Slack, Teams) eliminate middle layers, allowing instant top-to-bottom talk.</li><li><strong>Real-Time Controlling:</strong> Dashboards track budgets and quality metrics automatically, signaling warnings immediately.</li><li><strong>Gig Workforce (Staffing):</strong> Hiring top experts globally without geographic limits.</li></ol><h3>Major Challenges</h3><ul><li>Risk of security breaches (cyber attacks).</li><li>High initial installation costs.</li><li>Employee stress from the 'always-on' work culture and fear of losing jobs to AI.</li></ul>"
          },
          {
            q: "Option B: Discuss the relevance of Indian values and ethics in guiding corporate governance (including case examples of Indian Corporates like Tata or Wipro).",
            a: "<p>Indian Ethos offers rich, value-based concepts that help managers keep corporate governance highly ethical, balanced, and sustainable:</p><ol><li><strong>Nishkama Karma (Selfless Duty):</strong> Focus on doing your professional job with absolute dedication without stressing about the reward. This prevents greed, corruption, and shortcuts.</li><li><strong>Lokusangraha (Welfare of All):</strong> Serving the society, workers, and nature, aligning perfectly with CSR.</li><li><strong>Yogastha Kuru Karmani (Self-Discipline):</strong> Bosses must maintain inner calmness and self-control before trying to lead others.</li></ol><h3>Indian Corporate Case Examples</h3><ul><li><strong>The Tata Group:</strong> Globally admired for ethical governance. Under Ratan Tata, they prioritized community welfare and green energy, contributing massive chunks of profits to charity trusts.</li><li><strong>Wipro (Azim Premji):**</strong> A pioneer in ethical corporate governance and ESG. Premji committed billions of dollars of shares to support rural primary education, setting a benchmark for selfless leadership.</li></ul>"
          }
        ]
      }
    }
  },
  pyq2024: {
    title: "2024 Exam Paper",
    badge: "Solved PYQ (60 Marks)",
    sections: {
      sectionA: {
        title: "Section 1: Choose the correct answers (1 × 8 = 8 Marks)",
        subtitle: "Click on any question card below to reveal the correct answer!",
        questions: [
          {
            q: "(a) Henry Fayol's contribution to Management is regarded as:",
            a: "<p><strong>Answer:</strong> (ii) General Administrative Theory</p><div class='memorize-box'><div class='memorize-title'>Reason</div>Fayol is the Father of Administrative Management. He created the 14 principles of management for bosses.</div>"
          },
          {
            q: "(b) Strategic plans are:",
            a: "<p><strong>Answer:</strong> (i) Long Term</p><div class='memorize-box'><div class='memorize-title'>Reason</div>Strategic plans are made by top bosses for the far future (3 to 5+ years).</div>"
          },
          {
            q: "(c) MBO (Management by Objective) is also known as:",
            a: "<p><strong>Answer:</strong> (ii) Management by Results</p><div class='memorize-box'><div class='memorize-title'>Reason</div>MBO measures workers strictly on their final outcomes compared against set targets.</div>"
          },
          {
            q: "(d) Leadership Continuum Theory was evolved by:",
            a: "<p><strong>Answer:</strong> Tannenbaum and Schmidt</p><div class='memorize-box'><div class='memorize-title'>Reason</div>This theory states leadership style is like a continuous line from highly bossy to highly free.</div>"
          },
          {
            q: "(e) In Herzberg's Two-Factor theory, which factor is not included in hygiene factors?",
            a: "<p><strong>Answer:</strong> (iii) Recognition</p><div class='memorize-box'><div class='memorize-title'>Reason</div>Hygiene factors prevent anger (like salary). Recognition is a motivator because it actively makes you happy to work.</div>"
          },
          {
            q: "(f) Who suggested equitable division of work and responsibility between management and labour?",
            a: "<p><strong>Answer:</strong> (ii) F. W. Taylor</p><div class='memorize-box'><div class='memorize-title'>Reason</div>Taylor advocated splitting work 50/50: managers plan, workers execute.</div>"
          },
          {
            q: "(g) Leaders who create a shared vision with their followers:",
            a: "<p><strong>Answer:</strong> (ii) Transformational Leaders</p><div class='memorize-box'><div class='memorize-title'>Reason</div>They change the company by inspiring everyone with a beautiful shared dream.</div>"
          },
          {
            q: "(h) Automation increases cost of production of goods and services. (True or False)",
            a: "<p><strong>Answer:</strong> False</p><div class='memorize-box'><div class='memorize-title'>Reason</div>Upfront costs are high, but automation makes per-unit production much cheaper in the long run.</div>"
          }
        ]
      },
      sectionB: {
        title: "Section 2: Write short answers (2 × 6 = 12 Marks)",
        subtitle: "Click on any question card below to reveal the answer!",
        questions: [
          {
            q: "(a) State two similarities in Taylor's and Fayol's theories.",
            a: "<ol><li><strong>Focus on efficiency:</strong> Both wanted to eliminate waste and make work go faster.</li><li><strong>Scientific mindset:</strong> Both believed in using clear rules instead of guessing.</li></ol>"
          },
          {
            q: "(b) Mention two limitations of Weber's Bureaucracy Theory.",
            a: "<ol><li><strong>Slow decisions:</strong> Too many rules and paper approvals delay decision-making.</li><li><strong>Kills creativity:</strong> Workers follow rules blindly and lose their freedom to suggest ideas.</li></ol>"
          },
          {
            q: "(c) What do you mean by Management by Exception (MBE)?",
            a: "<p>A rule where managers only step in when things go very wrong. If work is going fine, workers handle it. This saves the boss's time.</p>"
          },
          {
            q: "(d) What do you mean by Automation?",
            a: "<p>Using machines and computers to do work instead of human hands. It makes work faster and stops human errors.</p>"
          },
          {
            q: "(e) State two features of Laissez-faire style of leadership.",
            a: "<ol><li><strong>Full freedom:</strong> Workers make all their own decisions and choices.</li><li><strong>No bossing:</strong> The leader only helps when workers ask.</li></ol>"
          },
          {
            q: "(f) Mention two limitations of Hawthorne Experiments.",
            a: "<ol><li><strong>Watching bias:</strong> Workers worked harder simply because they knew someone was watching them.</li><li><strong>Small groups:</strong> The tests only used a few workers, which is not enough proof.</li></ol>"
          },
          {
            q: "(g) Give two differences between single-use plan and standing plan.",
            a: "<p><strong>Single-use plan:</strong> Made only once for a special goal (like a project budget).</p><p><strong>Standing plan:</strong> Used again and again for daily work (like office safety rules).</p>"
          },
          {
            q: "(h) Give two differences between Hygiene and Motivational factors.",
            a: "<p><strong>Hygiene factors:</strong> External things (like good pay, clean desk) that stop anger.</p><p><strong>Motivational factors:</strong> Internal feelings (like getting praised) that make you love your job.</p>"
          },
          {
            q: "(i) Mention two challenges faced by business in 21st century.",
            a: "<ol><li><strong>Fast-changing tech:</strong> Always having to learn new software, apps, and tools.</li><li><strong>Going green:</strong> High pressure to protect the environment and stop pollution.</li></ol>"
          },
          {
            q: "(j) Mention two barriers of Effective Planning.",
            a: "<ol><li><strong>Uncertain future:</strong> Nobody knows tomorrow's market changes or new laws.</li><li><strong>No dedication:</strong> If workers do not care, the plan fails.</li></ol>"
          }
        ]
      },
      sectionC: {
        title: "Section 3 & 4: Medium & Long Answers (Solved Questions)",
        questions: [
          {
            q: "3(a) Explain the features of Weber's Bureaucratic Model. (5 Marks)",
            a: "<p>Weber wanted a highly structured organization where work is done fairly and without personal bias:</p><ol><li><strong>Strict rules:</strong> Every task is guided by clear, written rules.</li><li><strong>Pyramid boss structure:</strong> Lower workers report directly to higher bosses.</li><li><strong>Division of labor:</strong> Every worker is given one specialized job.</li><li><strong>No favoritism:</strong> Decisions are based on rules, not personal friendships.</li><li><strong>Merit hiring:</strong> People are hired only if they have the skills.</li></ol>"
          },
          {
            q: "4(a) Discuss the technique of Taylor's Scientific Management. (10 Marks)",
            a: "<ol><li><strong>Functional Foremanship (8 specialized bosses):</strong> Taylor separated planning and execution. He set 8 bosses for each worker:<ul><li><em>Planning Bosses:</em> Route Clerk, Instruction Card Clerk, Time & Cost Clerk, Disciplinarian.</li><li><em>Execution Bosses:</em> Gang Boss, Speed Boss, Repair Boss, Inspector.</li></ul></li><li><strong>Standardization:</strong> Using standard tools and hours to ensure uniform quality.</li><li><strong>Work Study:</strong> Method study (best way), Motion study (cut useless moves), Time study (set standard time), and Fatigue study (rest breaks).</li><li><strong>Differential Piece Wage:</strong> Efficient workers get paid high rates; slow workers get paid low rates to discourage laziness.</li><li><strong>Mental Revolution:</strong> Complete shift in attitude where workers and managers cooperate as a team.</li></ol>"
          }
        ]
      }
    }
  },
  pyq2025: {
    title: "2025 Exam Paper",
    badge: "Solved PYQ (60 Marks)",
    sections: {
      sectionA: {
        title: "Section 1: Answer as directed (1 × 8 = 8 Marks)",
        subtitle: "Click on any card below to reveal the answer!",
        questions: [
          {
            q: "(a) Which of the following is not a Classical Management Theory?",
            a: "<p><strong>Answer:</strong> (iii) Contingency Theory</p><div class='memorize-box'><div class='memorize-title'>Reason</div>Classical theories are old-school rules (Taylor, Fayol, Weber). Contingency Theory is a modern theory which says style depends on the situation.</div>"
          },
          {
            q: "(b) Which of the following is a technique used for group decision-making?",
            a: "<p><strong>Answer:</strong> (i) Brainstorming</p><div class='memorize-box'><div class='memorize-title'>Reason</div>Brainstorming is a group meeting where everyone shares creative ideas freely without critique.</div>"
          },
          {
            q: "(c) Herzberg's Theory is also known as:",
            a: "<p><strong>Answer:</strong> Two-Factor (or Motivation-Hygiene) Theory</p>"
          },
          {
            q: "(d) Likert's leadership theory includes four systems of management. (True or False)",
            a: "<p><strong>Answer:</strong> True</p><div class='memorize-box'><div class='memorize-title'>Reason</div>Likert set 4 systems ranging from highly bossy (System 1) to highly friendly (System 4).</div>"
          },
          {
            q: "(e) Democracy in management emphasises:",
            a: "<p><strong>Answer:</strong> (ii) Participation</p><div class='memorize-box'><div class='memorize-title'>Reason</div>Democracy means letting workers actively participate in making company decisions.</div>"
          },
          {
            q: "(f) Transactional leadership is based on a system of _________ and rewards.",
            a: "<p><strong>Answer:</strong> punishments (or penalties)</p>"
          },
          {
            q: "(g) Which issue is not generally considered ethical and environmental challenges?",
            a: "<p><strong>Answer:</strong> (iii) Productivity</p><div class='memorize-box'><div class='memorize-title'>Reason</div>Productivity is a work speed metric. Pollution, Bribery, and Sustainability are ethical/green issues.</div>"
          },
          {
            q: "(h) MBO (Management by Objectives) is also known as:",
            a: "<p><strong>Answer:</strong> (ii) Management by Results</p>"
          }
        ]
      },
      sectionB: {
        title: "Section 2: Write short answers (2 × 6 = 12 Marks)",
        subtitle: "Click on any question card below to reveal the answer!",
        questions: [
          {
            q: "(a) Who proposed Managerial Role Model? Mention one role.",
            a: "<p><strong>Answer:</strong> Henry Mintzberg.</p><p><strong>One Role:</strong> <em>Figurehead</em> (performing symbolic duties like welcoming guests or signing papers).</p>"
          },
          {
            q: "(b) Mention two Hygiene Factors of Herzberg's theory.",
            a: "<ol><li><strong>Salary:</strong> Fair financial pay.</li><li><strong>Working Conditions:</strong> A clean and safe workspace.</li></ol>"
          },
          {
            q: "(c) What is Corporate Level Strategy?",
            a: "<p>The highest level plan made by top corporate bosses. It decides what businesses the company should enter, and how to split budgets between them.</p>"
          },
          {
            q: "(d) Mention any two challenges of management in the 21st century.",
            a: "<ol><li><strong>AI & Tech Updates:</strong> Learning to work with computers and advanced software.</li><li><strong>Multi-generational teams:</strong> Managing workers of completely different ages under one roof.</li></ol>"
          },
          {
            q: "(e) What is 'Workplace Diversity'?",
            a: "<p>Having workers of different ages, genders, cultures, and physical skills inside one office. It brings fresh viewpoints to the team.</p>"
          },
          {
            q: "(f) Mention two principles of Indian Ethos for Management.",
            a: "<ol><li><strong>Unified View (Holistic):</strong> Treating all workers and nature as one interconnected family.</li><li><strong>Self-Management:</strong> Gaining control over your own mind before trying to lead others.</li></ol>"
          },
          {
            q: "(g) Write two techniques of group decision-making.",
            a: "<ol><li><strong>Brainstorming:</strong> Group sharing of creative ideas without critique.</li><li><strong>Nominal Group Technique (NGT):**</strong> Structured meeting where members write ideas silently and vote.</li></ol>"
          },
          {
            q: "(h) Mention two principles of Goal-Setting Theory.",
            a: "<ol><li><strong>Goal Specificity:</strong> Clear goals (e.g. 'make 10 sales') motivate better than vague advice.</li><li><strong>Goal Difficulty:</strong> Hard but realistic goals motivate workers much better than simple tasks.</li></ol>"
          },
          {
            q: "(i) State any two characteristics of effective planning.",
            a: "<ol><li><strong>Goal-focused:</strong> Directs everyone to a common target.</li><li><strong>Flexible:</strong> Easy to adjust if plans hit an unexpected wall.</li></ol>"
          },
          {
            q: "(j) Mention two principles of Scientific Management.",
            a: "<ol><li><strong>Science, not guesswork:</strong> Researching exact steps instead of using old habits.</li><li><strong>Harmony, not fighting:</strong> Absolute peace and coordination between bosses and workers.</li></ol>"
          }
        ]
      },
      sectionC: {
        title: "Section 3 & 4: Medium & Long Answers (Solved Questions)",
        questions: [
          {
            q: "3(a) Explain the concept of Management as both Science and an Art. (5 Marks)",
            a: "<p><strong>Management as a Science:</strong></p><ul><li><em>Structured knowledge:</em> Has its own rules, theories, and concepts.</li><li><em>Testing:</em> Principles were developed through real observation.</li><li><em>Cause & Effect:</em> Bad work conditions lead to lower output.</li></ul><p><strong>Management as an Art:</strong></p><ul><li><em>Personal style:</em> Applied differently based on personalities.</li><li><em>Hands-on experience:</em> Mastered only through actual practice.</li><li><em>Creativity:</em> Requires creative coordination to solve crises.</li></ul>"
          },
          {
            q: "4(a) Discuss the contribution of Henri Fayol in the field of Management. (10 Marks)",
            a: "<h3>1. Five Functions of Management (Fayol's POCCC)</h3><ul><li><strong>Planning:</strong> Outlining future courses of action.</li><li><strong>Organizing:</strong> Structuring resources to execute plans.</li><li><strong>Commanding:</strong> Directing and guiding staff.</li><li><strong>Coordinating:</strong> Binding together all departmental actions.</li><li><strong>Controlling:</strong> Checking actual results against original plans.</li></ul><h3>2. 14 Principles of Management (Key 6)</h3><ul><li><strong>Division of Work:</strong> Dividing tasks to boost speed.</li><li><strong>Unity of Command:</strong> Receives commands from only one boss.</li><li><strong>Unity of Direction:</strong> One head and one plan for shared goals.</li><li><strong>Scalar Chain:</strong> The formal hierarchy from top to bottom (with Gang Plank shortcut).</li><li><strong>Subordination of Individual Interest:</strong> Corporate goals take priority.</li><li><strong>Esprit de Corps:</strong> Fostering team spirit and unity.</li></ul>"
          }
        ]
      }
    }
  },
  pyqsessional: {
    title: "Sessional Exam Paper",
    badge: "Solved Paper (40 Marks)",
    sections: {
      sectionA: {
        title: "Section 1: Answer all questions (2 × 5 = 10 Marks)",
        subtitle: "Click on any question card below to reveal the answer!",
        questions: [
          {
            q: "a) What is the meaning of coordination?",
            a: "<p>Coordination means linking, balancing, and aligning the work of different departments and workers so they all work smoothly toward the same corporate goals.</p><div class='memorize-box'><div class='memorize-title'>Easy Way to Memorize</div>It is called the <strong>'essence of management'</strong> because it is the thread that binds all other management functions together.</div>"
          },
          {
            q: "b) Define Scientific Management.",
            a: "<p>F.W. Taylor defined it as: <em>'Knowing exactly what you want men to do and seeing that they do it in the best and cheapest way.'</em></p>"
          },
          {
            q: "c) What is the meaning of Management by Objectives (MBO)?",
            a: "<p>MBO is a democratic style where managers and workers jointly set clear targets together and check workers based on their actual results.</p>"
          },
          {
            q: "d) What are planning premises?",
            a: "<p>Planning premises are the future assumptions, forecasts, and guesses about the environment that you use as a base to make your plans (e.g. inflation, new laws).</p>"
          },
          {
            q: "e) State two techniques of Scientific Management.",
            a: "<ol><li><strong>Functional Foremanship:</strong> Dividing workshop supervision among 8 specialized bosses (4 for planning, 4 for execution).</li><li><strong>Time Study:</strong> Measuring the exact standard time a well-trained worker needs to complete a task.</li></ol>"
          }
        ]
      },
      sectionB: {
        title: "Section 2: Answer any two questions (5 × 2 = 10 Marks)",
        subtitle: "Click on any card below to reveal the answer!",
        questions: [
          {
            q: "a) Explain the limitations of planning.",
            a: "<ol><li><strong>Too rigid:</strong> Workers follow plans blindly. When sudden changes happen, they cannot adapt.</li><li><strong>Fails in dynamic markets:</strong> Rapid changes in technology or laws make future guesses completely wrong.</li><li><strong>Very costly:</strong> Conducting research and hiring planning experts costs too much money.</li><li><strong>Slows work down:</strong> Approving plans takes time, making the firm miss sudden opportunities.</li></ol>"
          },
          {
            q: "b) What are the functions of management? Explain with example.",
            a: "<p>Management consists of five primary steps: **Planning, Organizing, Staffing, Directing, and Controlling (POSDC)**.</p><ul><li><strong>Planning:</strong> Setting a goal (Example: A shop plans to grow sales by 10% next year).</li><li><strong>Organizing:</strong> Arranging work (Example: Separating marketing and delivery teams).</li><li><strong>Staffing:</strong> Hiring talent (Example: Hiring 2 mobile app developers).</li><li><strong>Directing:</strong> Guiding staff (Example: Hosting weekly meetings to motivate).</li><li><strong>Controlling:</strong> Checking results (Example: Checking monthly sales; if sales are low, changing strategies).</li></ul>"
          },
          {
            q: "c) Differentiate between planning and strategy.",
            a: "<div class='custom-table-wrapper'><table class='custom-table'><thead><tr><th>Feature</th><th>Planning</th><th>Strategy</th></tr></thead><tbody><tr><td><strong>Main Focus</strong></td><td>Outlines *what* to do and *how* to do it. Focuses on internal work.</td><td>Outlines *how to win* and defeat rival brands. Focuses on external competitive market.</td></tr><tr><td><strong>Horizon</strong></td><td>Short to medium-term.</td><td>Long-term (usually looking 3 to 5+ years ahead).</td></tr></tbody></table></div>"
          },
          {
            q: "d) Differentiate between administrative management and scientific management.",
            a: "<div class='custom-table-wrapper'><table class='custom-table'><thead><tr><th>Feature</th><th>Administrative Management (Fayol)</th><th>Scientific Management (Taylor)</th></tr></thead><tbody><tr><td><strong>Perspective</strong></td><td><strong>Top-Down:</strong> Focuses on overall office management and top bosses.</td><td><strong>Bottom-Up:</strong> Focuses on shop-floor worker efficiency, speed, and tools.</td></tr><tr><td><strong>Applicability</strong></td><td>Universal (applicable to all offices, schools).</td><td>Specific (manufacturing environments and factories).</td></tr></tbody></table></div>"
          }
        ]
      },
      sectionC: {
        title: "Section 3: Answer any two questions (10 × 2 = 20 Marks)",
        questions: [
          {
            q: "a) Explain Michael Porter's Five Forces Model.",
            a: "<p>Porter's 5 forces analyze how competitive and profitable an industry is:</p><ol><li><strong>Threat of New Competitors:</strong> How easy is it for new rivals to start? Easy if startup cost is low and there are few regulations.</li><li><strong>Buyer Power (Customers):</strong> How much power do customers have to demand lower prices? High if there are many alternative brands.</li><li><strong>Supplier Power:</strong> How much power do raw material sellers have to raise prices? High if there are very few suppliers of a key component.</li><li><strong>Threat of Substitutes:</strong> Can customers switch to a totally different type of product? (e.g. taking a train instead of buying a car).</li><li><strong>Rivalry Level:</strong> How intense is the direct fight among existing rival firms? High if there are many equal-sized competitors.</li></ol>"
          },
          {
            q: "b) What is holistic management? Discuss its characteristics.",
            a: "<p>Holistic management means treating the company as a unified, living ecosystem. It balances financial profits with human values, social ethics, and environmental protection:</p><ol><li><strong>Everything is linked:</strong> A decision in one department affects everything else.</li><li><strong>Value-driven leadership:</strong> Prioritizes moral values and duties over blind profit-making.</li><li><strong>Triple focus (People, Planet, Profit):</strong> Success is judged on social welfare, green environment, and sustainable money.</li><li><strong>Indian Ethos integration:</strong> Combines spiritual values like doing duty selflessly (<em>Nishkama Karma</em>) and staying calm in success/failure (<em>Samatvam</em>).</li><li><strong>Team trust:</strong> Promotes respect and collaborative teams instead of bossy, fearful hierarchies.</li></ol>"
          }
        ]
      }
    }
  }
};

// State Variables
let currentTab = 'dashboard';
let baseFontSize = 16;
let activeFontFamily = 'sans'; // 'sans' or 'serif'
let isStudyMode = false;
let nightShieldActive = false;

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  renderContent('dashboard');
});

/* ==========================================================================
   NAVIGATION EVENT HANDLERS
   ========================================================================== */
function setupNavigation() {
  // Desktop Menu clicks
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const tabId = item.getAttribute('data-tab');
      
      // Update Active Navigation Item UI
      navItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      
      switchTab(tabId);
    });
  });

  // Mobile Menu Pill Click
  const menuTrigger = document.getElementById('mobile-menu-trigger');
  if (menuTrigger) {
    menuTrigger.addEventListener('click', openMobileDrawer);
  }

  // Mobile Drawer clicks
  const drawerItems = document.querySelectorAll('.mobile-drawer-item');
  drawerItems.forEach(item => {
    item.addEventListener('click', () => {
      const tabId = item.getAttribute('data-tab');
      
      // Update drawer active UI
      drawerItems.forEach(d => d.classList.remove('active'));
      item.classList.add('active');
      
      // Update standard desktop active state
      const navItems = document.querySelectorAll('.nav-item');
      navItems.forEach(ni => {
        if (ni.getAttribute('data-tab') === tabId) {
          navItems.forEach(n => n.classList.remove('active'));
          ni.classList.add('active');
        }
      });

      closeMobileDrawer();
      switchTab(tabId);
    });
  });

  // Close Mobile Drawer clicking outside or X
  document.querySelector('.mobile-drawer-overlay').addEventListener('click', closeMobileDrawer);
  document.querySelector('.mobile-drawer-close').addEventListener('click', closeMobileDrawer);
}

function switchTab(tabId) {
  currentTab = tabId;
  renderContent(tabId);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==========================================================================
   MOBILE DRAWER (SLIDE DRAWER) LOGIC
   ========================================================================== */
function openMobileDrawer() {
  document.querySelector('.mobile-drawer-overlay').classList.add('open');
  document.querySelector('.mobile-drawer').classList.add('open');
}

function closeMobileDrawer() {
  document.querySelector('.mobile-drawer-overlay').classList.remove('open');
  document.querySelector('.mobile-drawer').classList.remove('open');
}

/* ==========================================================================
   TOOLBAR CONTROLS (FONT SIZE, STYLE, SEPIA EYE FILTER, STUDY MODE)
   ========================================================================== */
function setupToolbarControls() {
  // Font Size Scaling
  document.getElementById('font-decrease').addEventListener('click', () => {
    if (baseFontSize > 12) {
      baseFontSize -= 1;
      updateFontSize();
    }
  });

  document.getElementById('font-increase').addEventListener('click', () => {
    if (baseFontSize < 24) {
      baseFontSize += 1;
      updateFontSize();
    }
  });

  // Font Style Toggle (Serif vs Sans-Serif)
  const fontToggleBtn = document.getElementById('toggle-font-style');
  fontToggleBtn.addEventListener('click', () => {
    const textPanel = document.getElementById('reading-text-panel');
    if (activeFontFamily === 'sans') {
      activeFontFamily = 'serif';
      textPanel.classList.add('serif');
      fontToggleBtn.classList.add('active');
      fontToggleBtn.querySelector('.btn-label').innerText = 'Book Style';
    } else {
      activeFontFamily = 'sans';
      textPanel.classList.remove('serif');
      fontToggleBtn.classList.remove('active');
      fontToggleBtn.querySelector('.btn-label').innerText = 'Modern';
    }
  });

  // Eye Protection Overlay Toggling
  const nightShieldBtn = document.getElementById('toggle-night-shield');
  nightShieldBtn.addEventListener('click', () => {
    nightShieldActive = !nightShieldActive;
    if (nightShieldActive) {
      document.body.classList.add('night-shield');
      nightShieldBtn.classList.add('active');
    } else {
      document.body.classList.remove('night-shield');
      nightShieldBtn.classList.remove('active');
    }
  });

  // Active Recall Study Mode Toggle
  const studyModeBtn = document.getElementById('toggle-study-mode');
  studyModeBtn.addEventListener('click', () => {
    isStudyMode = !isStudyMode;
    if (isStudyMode) {
      studyModeBtn.classList.add('active');
      studyModeBtn.querySelector('.btn-label').innerText = 'Study Mode: On';
    } else {
      studyModeBtn.classList.remove('active');
      studyModeBtn.querySelector('.btn-label').innerText = 'Study Mode: Off';
    }
    renderContent(currentTab); // Re-render to inject study mode state classes
  });
}

function updateFontSize() {
  const textPanel = document.getElementById('reading-text-panel');
  if (textPanel) {
    textPanel.style.fontSize = `${baseFontSize}px`;
  }
}

/* ==========================================================================
   RENDERER ENGINE (HTML CARD GENERATION)
   ========================================================================== */
function renderContent(tabId) {
  const headerTitle = document.getElementById('header-title');
  const textPanel = document.getElementById('reading-text-panel');

  if (tabId === 'dashboard') {
    headerTitle.innerText = 'PPM Study Portal';
    textPanel.innerHTML = renderDashboardHTML();
    setupDashboardCardClicks();
    return;
  }

  const doc = STUDY_DATA[tabId];
  if (!doc) return;

  headerTitle.innerText = doc.title;
  let html = '';

  // Render Section A Cards
  if (doc.sections.sectionA) {
    html += `<div class='card-header-badge'>${doc.badge}</div>`;
    html += `<h2 class='card-title' style='margin-bottom: 1.5rem; font-family: var(--font-editorial); font-size: 1.6rem; color: #fff;'>${doc.sections.sectionA.title}</h2>`;
    if (doc.sections.sectionA.subtitle && !isStudyMode) {
      html += `<p style='color: var(--text-muted); margin-bottom: 1.5rem; font-size: 0.9rem; font-style: italic;'>${doc.sections.sectionA.subtitle}</p>`;
    } else if (isStudyMode) {
      html += `<p style='color: #818cf8; margin-bottom: 1.5rem; font-size: 0.9rem; font-weight: 700; display: flex; align-items: center; gap: 0.4rem;'>⚡ ACTIVE RECALL ACTIVE: Tap any question card to reveal the hidden answer!</p>`;
    }

    doc.sections.sectionA.questions.forEach((qObj, index) => {
      const cardClass = isStudyMode ? 'card active-recall-card' : 'card';
      html += `
        <div class="${cardClass}" onclick="handleCardClick(this)">
          <h3>Q${index + 1}: ${qObj.q}</h3>
          <div class="answer-section">
            ${qObj.a}
          </div>
          ${isStudyMode ? `<div class="tap-reveal-hint">👆 Tap to Reveal Answer</div>` : ''}
        </div>
      `;
    });
  }

  // Render Section B Cards (Choices)
  if (doc.sections.sectionB) {
    html += `<hr style='border: none; border-top: 1px solid var(--border-color); margin: 1.5rem 0;' />`;
    html += `<h2 class='card-title' style='margin-bottom: 1.5rem; font-family: var(--font-editorial); font-size: 1.6rem; color: #fff;'>${doc.sections.sectionB.title}</h2>`;
    if (doc.sections.sectionB.subtitle && !isStudyMode) {
      html += `<p style='color: var(--text-muted); margin-bottom: 1.5rem; font-size: 0.9rem; font-style: italic;'>${doc.sections.sectionB.subtitle}</p>`;
    }

    doc.sections.sectionB.questions.forEach((qObj, index) => {
      const cardClass = isStudyMode ? 'card active-recall-card' : 'card';
      html += `
        <div class="${cardClass}" onclick="handleCardClick(this)">
          <h3>${qObj.q}</h3>
          <div class="answer-section">
            ${qObj.a}
          </div>
          ${isStudyMode ? `<div class="tap-reveal-hint">👆 Tap to Reveal Solution</div>` : ''}
        </div>
      `;
    });
  }

  // Render Section C Cards (Choices)
  if (doc.sections.sectionC) {
    html += `<hr style='border: none; border-top: 1px solid var(--border-color); margin: 1.5rem 0;' />`;
    html += `<h2 class='card-title' style='margin-bottom: 1.5rem; font-family: var(--font-editorial); font-size: 1.6rem; color: #fff;'>${doc.sections.sectionC.title}</h2>`;

    doc.sections.sectionC.questions.forEach((qObj, index) => {
      html += `
        <div class="card">
          <h3 style="border-left: 2px solid var(--accent-color); padding-left: 0.75rem;">${qObj.q}</h3>
          <div>
            ${qObj.a}
          </div>
        </div>
      `;
    });
  }

  textPanel.innerHTML = html;
  
  // Enforce font-size and family rules on render
  updateFontSize();
  if (activeFontFamily === 'serif') {
    textPanel.classList.add('serif');
  } else {
    textPanel.classList.remove('serif');
  }
}

/* ==========================================================================
   ACTIVE RECALL INTERACTIVE CLICK HANDLER
   ========================================================================== */
function handleCardClick(cardElement) {
  if (isStudyMode && cardElement.classList.contains('active-recall-card')) {
    cardElement.classList.toggle('expanded');
  }
}

/* ==========================================================================
   HOME DASHBOARD GENERATION
   ========================================================================== */
function renderDashboardHTML() {
  return `
    <div class="dashboard-hero">
      <h2>Welcome to your <span>PPM Study Portal</span></h2>
      <p>This web application is highly optimized for long reading sessions and active learning. Use the sidebar on desktop or the navigation buttons at the bottom on mobile to explore solved question papers and unit-wise notes.</p>
    </div>

    <h2 style="font-family: var(--font-headings); font-size: 1.5rem; margin-bottom: 1.5rem; color: #fff;">📚 Syllabus Unit Guides</h2>
    <div class="grid-dashboard">
      <div class="dash-card" data-tab="unit1">
        <div class="dash-card-icon">1</div>
        <div class="dash-card-info">
          <h3>Unit 1: Introduction</h3>
          <p>Coordination, Management Functions, Classical & Neo-classical theories, Indian Ethos.</p>
        </div>
      </div>
      <div class="dash-card" data-tab="unit2">
        <div class="dash-card-icon">2</div>
        <div class="dash-card-info">
          <h3>Unit 2: Planning & Strategy</h3>
          <p>MBO, Planning premises, decision-making, Porter's Five Forces, Strategy levels.</p>
        </div>
      </div>
      <div class="dash-card" data-tab="unit3">
        <div class="dash-card-icon">3</div>
        <div class="dash-card-info">
          <h3>Unit 3: Motivation</h3>
          <p>Maslow's pyramid, Herzberg's hygiene/motivators, McGregor's Theory X/Y.</p>
        </div>
      </div>
      <div class="dash-card" data-tab="unit4">
        <div class="dash-card-icon">4</div>
        <div class="dash-card-info">
          <h3>Unit 4: Leadership</h3>
          <p>Situational models, Likert 4 systems, Transactional vs. Transformational leadership.</p>
        </div>
      </div>
      <div class="dash-card" data-tab="unit5">
        <div class="dash-card-icon">5</div>
        <div class="dash-card-info">
          <h3>Unit 5: Contemporary</h3>
          <p>Digitization/automation, diversity, democracy, sociocracy, ethics (Tata/Wipro).</p>
        </div>
      </div>
    </div>

    <h2 style="font-family: var(--font-headings); font-size: 1.5rem; margin-bottom: 1.5rem; color: #fff; margin-top: 2rem;">📝 Solved Examination Papers</h2>
    <div class="grid-dashboard">
      <div class="dash-card" data-tab="pyq2024">
        <div class="dash-card-icon">📄</div>
        <div class="dash-card-info">
          <h3>2024 Past Paper</h3>
          <p>Full 2024 solved paper in ultra-simple English.</p>
        </div>
      </div>
      <div class="dash-card" data-tab="pyq2025">
        <div class="dash-card-icon">📄</div>
        <div class="dash-card-info">
          <h3>2025 Past Paper</h3>
          <p>Full 2025 solved paper in ultra-simple English.</p>
        </div>
      </div>
      <div class="dash-card" data-tab="pyqsessional">
        <div class="dash-card-icon">📝</div>
        <div class="dash-card-info">
          <h3>Sessional Paper</h3>
          <p>Solved B.Com sessional sessional questions.</p>
        </div>
      </div>
    </div>
  `;
}

function setupDashboardCardClicks() {
  const dashCards = document.querySelectorAll('.dash-card');
  dashCards.forEach(card => {
    card.addEventListener('click', () => {
      const tabId = card.getAttribute('data-tab');
      
      // Update navigation active states
      const navItems = document.querySelectorAll('.nav-item');
      navItems.forEach(ni => {
        if (ni.getAttribute('data-tab') === tabId) {
          navItems.forEach(n => n.classList.remove('active'));
          ni.classList.add('active');
        }
      });

      switchTab(tabId);
    });
  });
}
