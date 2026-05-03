/**
 * ARIA Offline Knowledge Base
 * A massive structured database for the AI Help Bot to answer queries without an API.
 */

window.ARIA_KNOWLEDGE = {
    // --- STREAMS & PATHS ---
    streams: [
        {
            keywords: ['science', 'pcm', 'pcb', 'physics', 'chemistry', 'biology'],
            title: "Science Stream",
            content: `**Science Stream** is the path for those interested in technical, medical, and research fields.
            • **PCM (Physics, Chemistry, Math)**: Best for Engineering, Architecture, and Pure Sciences.
            • **PCB (Physics, Chemistry, Biology)**: Best for MBBS, BDS, Nursing, and Biotech.
            • **Key Degrees**: B.Tech, MBBS, B.Sc, BCA, B.Pharma.
            • **Top Exams**: JEE Main/Advanced, NEET, BITSAT.`
        },
        {
            keywords: ['commerce', 'accounts', 'economics', 'finance', 'business'],
            title: "Commerce Stream",
            content: `**Commerce Stream** focuses on trade, business, and financial systems.
            • **Key Subjects**: Accountancy, Economics, Business Studies, Informatics Practices.
            • **Career Paths**: Chartered Accountant (CA), Investment Banking, MBA, Stock Market.
            • **Key Degrees**: B.Com, BBA, BMS, Economics Hons.
            • **Top Exams**: CAT, CA Foundation, CLAT (for Corporate Law).`
        },
        {
            keywords: ['arts', 'humanities', 'history', 'civics', 'social'],
            title: "Arts & Humanities",
            content: `**Arts Stream** offers the widest variety of career opportunities in modern fields.
            • **Key Subjects**: History, Political Science, Geography, Psychology, Sociology.
            • **Career Paths**: Civil Services (IAS/IPS), Law, Design, Journalism, Fine Arts.
            • **Key Degrees**: BA, LLB, B.Des, B.FA.
            • **Top Exams**: UPSC CSE, CLAT, NID, NIFT.`
        }
    ],

    // --- ENTRANCE EXAMS ---
    exams: [
        {
            keywords: ['jee', 'iit', 'nit', 'engineering exam'],
            title: "JEE (Joint Entrance Examination)",
            content: `**JEE** is the gateway to India's premier engineering colleges.
            • **JEE Main**: For NITs, IIITs, and GFTIs. Passing this allows you to sit for Advanced.
            • **JEE Advanced**: For admission to the IITs.
            • **Syllabus**: Class 11 & 12 Physics, Chemistry, and Math.
            • **Prep Tip**: NCERT is sufficient for Main Chemistry; for Physics and Math, focus on HC Verma and RD Sharma.`
        },
        {
            keywords: ['neet', 'mbbs', 'medical exam', 'doctor exam'],
            title: "NEET (National Eligibility cum Entrance Test)",
            content: `**NEET** is the mandatory exam for Medical and Dental courses in India.
            • **Course**: MBBS, BDS, BAMS, BHMS.
            • **Syllabus**: Biology (50%), Physics (25%), Chemistry (25%).
            • **Prep Tip**: Biology NCERT is your bible—memorize it word for word. Focus on speed, as you have 180 questions to solve.`
        },
        {
            keywords: ['upsc', 'ias', 'ips', 'civil services'],
            title: "UPSC (Union Public Service Commission)",
            content: `**UPSC CSE** is India's most prestigious competitive exam for civil services.
            • **Stages**: Prelims (General Studies + CSAT), Mains (9 Papers), and Interview.
            • **Eligibility**: Any Graduate (21-32 years old).
            • **Prep Tip**: Start with basic NCERTs (Class 6-12) for History, Geography, and Polity before moving to advanced books like Laxmikanth.`
        },
        {
            keywords: ['cat', 'mba', 'iim', 'management exam'],
            title: "CAT (Common Admission Test)",
            content: `**CAT** is the entrance exam for the Indian Institutes of Management (IIMs) and other top B-schools.
            • **Sections**: VARC (Verbal), DILR (Data/Logic), and QA (Quantitative).
            • **Eligibility**: Graduate with 50% marks.
            • **Prep Tip**: Reading newspapers like 'The Hindu' helps with the Verbal section; practice mental math for QA.`
        },
        {
            keywords: ['clat', 'law', 'nlu', 'lawyer exam'],
            title: "CLAT (Common Law Admission Test)",
            content: `**CLAT** is the entrance for National Law Universities (NLUs).
            • **Focus**: Logical Reasoning, English, Current Affairs, and Legal Reasoning.
            • **Course**: 5-year Integrated LLB (BA LLB/BBA LLB).
            • **Prep Tip**: Legal Reasoning is about applying principles, not just knowing laws. Read legal news regularly.`
        }
    ],

    // --- ACADEMIC SUBJECTS ---
    subjects: [
        {
            keywords: ['physics', 'mechanics', 'optics', 'electricity'],
            title: "Physics",
            content: `**Physics** is about understanding how the universe behaves.
            • **Key Topics**: Mechanics, Thermodynamics, Electromagnetism, Modern Physics.
            • **Study Tip**: Don't just memorize formulas; understand the derivation. Solve numerical problems daily to build intuition.`
        },
        {
            keywords: ['chemistry', 'organic', 'inorganic', 'chemical'],
            title: "Chemistry",
            content: `**Chemistry** is the study of matter and its changes.
            • **Physical**: Requires math and understanding of laws (Mole concept, Kinetics).
            • **Organic**: Focus on reaction mechanisms and named reactions.
            • **Inorganic**: Periodic table trends and NCERT based facts are crucial.`
        },
        {
            keywords: ['math', 'mathematics', 'calculus', 'algebra'],
            title: "Mathematics",
            content: `**Mathematics** is the language of all technical fields.
            • **Calculus**: Focus on Limits, Derivatives, and Integrals (High weightage in JEE).
            • **Algebra**: Vectors, Matrices, and Probability are scoring topics.
            • **Study Tip**: Practice is the only way. Solve different variations of the same problem.`
        },
        {
            keywords: ['biology', 'botany', 'zoology', 'life science'],
            title: "Biology",
            content: `**Biology** is the study of living organisms.
            • **Botany**: Study of plants, photosynthesis, and genetics.
            • **Zoology**: Human physiology, evolution, and reproduction.
            • **Study Tip**: Draw diagrams. Visualizing the structures helps in remembering complex biological processes.`
        }
    ],

    // --- SKILLS & TECHNOLOGY ---
    skills: [
        {
            keywords: ['coding', 'programming', 'software', 'developer'],
            title: "Software Engineering",
            content: `**Coding** is one of the most high-paying skills today.
            • **Roadmap**: Learn logic with Python → Build web apps with JavaScript → Master Data Structures (DSA).
            • **Platforms**: freeCodeCamp, LeetCode, GitHub.`
        },
        {
            keywords: ['design', 'ui', 'ux', 'figma'],
            title: "UI/UX Design",
            content: `**UI/UX Design** combines creativity with problem-solving.
            • **Tools**: Figma, Adobe XD.
            • **Focus**: User research, wireframing, and visual hierarchy.
            • **Career**: Product Designer, UX Researcher.`
        }
    ],

    // --- GENERAL EDUCATION ---
    general: [
        {
            keywords: ['study tips', 'concentration', 'focus', 'how to study'],
            title: "Study & Focus Tips",
            content: `**How to Study Effectively**:
            1. **Pomodoro Technique**: 25 mins study + 5 mins break.
            2. **Active Recall**: Test yourself instead of just re-reading.
            3. **Spaced Repetition**: Review topics at increasing intervals.
            4. **Environment**: Keep your study desk clutter-free and turn off notifications.`
        },
        {
            keywords: ['notes', 'taking notes', 'how to take notes'],
            title: "Note Taking Methods",
            content: `**Best Note-Taking Methods**:
            • **Cornell Method**: Divide page into Cues, Notes, and Summary.
            • **Mind Mapping**: Visual links between concepts.
            • **Digital**: Using Notion or Obsidian for interconnected knowledge.`
        }
    ]
};
