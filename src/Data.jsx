// Contact details come from the review document. Confirm them before publishing.
export const CONTACT = {
  company: "Bhavi Craft Private Limited",
  phone: "9167351616",
  phoneDisplay: "+91 91673 51616",
  email: "bhavicraft.skill@gmail.com",
  site: "bhavicraft.in",
  address: "Panvel, Raigad, Maharashtra – 410206",
};

// Order is fixed and used everywhere: Campus to Corporate, Corporate, TTT, Individuals.
export const programmes = [
  {
    slug: "campus-to-corporate", path: "/programmes/campus-to-corporate", enquirePath: "/enquire/campus-to-corporate",
    title: "Campus to Corporate Programme", audience: "For Colleges • Universities • Higher Education Institutions",
    line: "Bridging the gap between academic knowledge and professional expectations.",
    outcome: "Career-ready, professionally confident graduates.",
    explore: "Explore Campus to Corporate", enquire: "Enquire About Campus to Corporate",
    image: "/images/hero-campus.webp", alt: "Young adults in conversation outside a college campus building",
    h1: "Campus to Corporate Programme", eyebrow: "Personal Growth to Professional Success",
    subtitle: "A Holistic Personality Development Programme",
    lead: "Bridging the gap between academic knowledge and professional expectations through practical, experience-led development.",
    blocks: [
      ["The gap we address", "Many capable individuals hesitate to speak up, present ideas, ask questions or attempt unfamiliar challenges. We create a safe environment to discover capabilities, practise them and develop professional confidence."],
      ["Who it is for", "Colleges, universities and higher education institutions. Training interventions can be customised to address the developmental requirements of individuals across all semesters."],
      ["Development focus", "Communication, personality development, professional confidence, interview readiness and workplace readiness."],
      ["Our approach", "Interactive facilitation, brainstorming, mind mapping, role-plays, presentations and real-life challenges. Development is observed through practical application and constructive feedback."],
      ["Intended outcomes", "Career readiness, professional confidence and the ability to apply capabilities independently."],
    ],
    note: "Detailed topics, duration and commercial terms are shared in customised proposals.",
  },
  {
    slug: "corporate-training", path: "/programmes/corporate-training", enquirePath: "/enquire/corporate-training",
    title: "Corporate Trainings & Team Development Programme", audience: "For Organisations • Leadership Teams • Working Professionals",
    line: "Enhancing human capital, leadership capabilities and organisational effectiveness.",
    extra: "Programmes shaped by Training Needs Identification (TNI) and Training Needs Analysis (TNA).",
    outcome: "High-performing teams and effective professionals.",
    explore: "Explore Corporate Training", enquire: "Enquire About Corporate Training",
    image: "/images/hero-corporate.png", alt: "Colleagues gathered around a table for a team workshop",
    h1: "Building capable professionals and accountable teams", eyebrow: "Corporate Trainings & Team Development Programme",
    blocks: [
      ["The need we address", "Effective communication is more than speaking well. It includes listening, giving clear instructions, understanding others and taking responsibility. Teams also need to manage time and stress, collaborate, make timely decisions and address challenges constructively."],
      ["Who it is for", {
        list: ["New Hires & Early-Career Professionals", "Experienced Professionals", "First-Time Managers", "Middle Management Professionals", "Senior Managers & Experienced Leaders", "Cross-Functional Teams", "Customer-Facing Professionals"],
        text: "Training interventions are customised to address the evolving developmental needs of professionals across different career stages and organisational hierarchies.",
      }],
      ["Development focus", "Behavioural and professional effectiveness, leadership, teamwork, communication, decision-making, strategic and critical thinking, conflict resolution, empathy and accountability."],
      ["Customised interventions", "Training Needs Identification (TNI) and Training Needs Analysis (TNA) guide the design of interventions aligned with organisational objectives, audience requirements and workplace challenges."],
      ["Our approach", "Experience-led activities, workplace scenarios, simulations, reflection and practical application, with constructive feedback."],
      ["Intended outcomes", "More effective professionals, stronger collaboration, responsible leadership and improved workplace effectiveness."],
    ],
    note: "Detailed modules and fees are shared in customised proposals.",
  },
  {
    slug: "ttt", path: "/programmes/ttt", enquirePath: "/enquire/ttt",
    title: "Train-the-Trainer / Teacher Programme (TTT)", audience: "For Faculty • Trainers • Educators • Facilitators",
    line: "Elevating facilitation competencies, instructional effectiveness and training excellence.",
    outcome: "Confident, competent and high-impact facilitators.",
    explore: "Explore Train-the-Trainer", enquire: "Enquire About TTT",
    image: "/images/hero-faculty.webp", alt: "Faculty members at a lamp-lighting ceremony opening an institutional session",
    h1Lines: ["Empowering Educators.", "Elevating Facilitation."], h1: "Empowering Educators. Elevating Facilitation.", eyebrow: "Train-the-Trainer / Teacher Programme",
    lead: "Transforming instructional expertise into meaningful, engaging and impactful facilitation through experience-led professional development.",
    heroAudience: "For Faculty • Teachers • Trainers • Educators • Facilitators • Academic Leaders",
    blocks: [
      ["Purpose", "Elevating facilitation competencies, instructional effectiveness and training excellence through an experience-led approach."],
      ["Beyond content delivery", "Effective facilitation begins with understanding the audience. It creates opportunities for discovery, engagement, reflection and practical application rather than relying solely on information delivery."],
      ["Development focus", "Audience psychology, facilitation techniques, session design, experiential activities, communication and constructive feedback."],
      ["Our approach", "Pedagogical and andragogical principles, practical facilitation exercises, peer reflection and contextualised activities."],
      ["Intended outcomes", "Confident, competent and high-impact facilitators who can design relevant and engaging development experiences."],
    ],
    note: "",
  },
  {
    // Fourth vertical (addendum 08 Dec 2026). No photograph: it uses the same card with a gradient + icon panel and the logo watermark.
    slug: "individuals", path: "/individuals", enquirePath: "/enquire/individuals", custom: true, icon: "individual",
    image: "/images/ppdp.jpeg", alt: "Figure with raised arms, symbolising self-discovery and personal growth",
    title: "Personal & Professional Development Programmes", audience: "For Individuals • All Age Groups • All Walks of Life",
    line: "Facilitating self-discovery, confidence, effective communication and personal growth through customised, experience-led interventions.",
    outcome: "Confident, expressive and self-assured individuals.",
    explore: "Explore Individual Programmes", enquire: "Enquire About Individual Programmes",
  },
];
export const bySlug = (s) => programmes.find((p) => p.slug === s);

/* ------------------------------------------------------------------ */
/* Programme catalogues (addendum 08 Dec 2026)                         */
/* ------------------------------------------------------------------ */

// Campus to Corporate: 15 flexible programme models (publicly visible; also selectable in the enquiry form).
export const campusModels = [
  ["Short-term Workshop", "2–6 hours", "Single-day engagement"],
  ["Bootcamp Programme", "3–5 days", "Consecutive days"],
  ["Intensive Development Programme", "30–60 hours", "5–10 consecutive days"],
  ["Weekly Development Programme", "1–2 hours per week", "Throughout the semester"],
  ["Semester-wise Programme", "6–12 hours per semester", "Twice an academic year"],
  ["Annual Development Programme", "18–30 hours", "Monthly sessions"],
  ["Foundation Development Programme", "12–24 hours", "Beginning of the academic year"],
  ["Year-wise Progressive Development Programme", "12–30 hours per academic year", "First year to final year"],
  ["Placement Readiness Programme", "30–60 hours", "Prior to placement drives"],
  ["Value-Added Programme (VAP)", "30–60 hours", "Aligned with the academic calendar"],
  ["Add-on Certificate Programme", "30–40 hours", "Across the semester"],
  ["Finishing School Programme", "40–120 hours", "Prior to graduation"],
  ["Vacation Training Programme", "20–40 hours", "Summer or winter break"],
  ["Faculty Development & Train-the-Trainer Programme", "6–24 hours", "As per institutional requirements"],
  ["Customized Development Programme", "As per requirement", "Flexible scheduling"],
];

// Expandable categories. `icon` is resolved in components/Solutions.jsx. `blurb` is the one-line category description.
// Corporate Development Solutions: 11 + 14 + 12 = 37 programme formats.
// REVIEW: the addendum notes that the final eight role-based entries were proposed and are not yet verified against the original list.
export const corporateCategories = [
  { slug: "corporate-training-development", title: "Corporate Training & Development", icon: "briefcase", unit: "Programme Formats",
    blurb: "Structured, continuous and customised professional development.",
    items: ["Short-term Corporate Workshop", "Full-day Development Programme", "Corporate Bootcamp", "Intensive Development Programme", "Weekly Development Programme", "Monthly Development Programme", "Quarterly Development Programme", "Annual Learning & Development Programme", "Microlearning Programme", "Refresher & Reinforcement Programme", "Customized Corporate Development Programme"] },
  { slug: "corporate-events-experiential", title: "Corporate Events & Experiential Engagements", icon: "users", unit: "Programme Formats",
    blurb: "Experiential, activity-led and event-based corporate engagements.",
    items: ["Annual Meet Engagement", "Corporate Offsite Facilitation", "Outbound Training (OBT)", "Experiential Team Building", "Employee Engagement Programme", "Leadership Retreat", "Sales Meet & Kick-off Facilitation", "Conference & Convention Facilitation", "Corporate Energizer Sessions", "Motivational & Inspirational Sessions", "Corporate Wellness & Personal Effectiveness Sessions", "Strategy & Team Alignment Workshop", "Corporate Learning Week", "Corporate Away Day"] },
  { slug: "role-based-career-stage", title: "Role-based & Career-stage Development", icon: "trend", unit: "Programme Formats",
    blurb: "Targeted development across professional roles, career stages and organisational hierarchies.",
    items: ["Employee Induction & Onboarding", "Campus-to-Corporate Transition", "First-Time Manager Development", "Managerial Effectiveness Programme", "Emerging Leadership Development", "Middle Management Development", "Senior Leadership Development", "High-Potential Talent Development", "Sales & Business Development Excellence", "Customer Service Excellence", "Cross-Functional Team Development", "Professional & Behavioural Excellence"] },
];

// Educator & Facilitator Development Solutions: 10 + 10 + 8 + 8 = 36 programmes.
export const educatorCategories = [
  { slug: "faculty-educator-development", title: "Faculty & Educator Development", icon: "cap", unit: "Programme Formats",
    blurb: "Strengthening educational effectiveness and professional competencies.",
    items: ["Faculty Development Programme (FDP)", "Teacher Development Programme (TDP)", "Faculty Induction & Orientation Programme", "Pedagogical & Andragogical Development", "Classroom Management & Engagement", "Communication & Presentation Excellence", "Innovative Teaching Methodologies", "Reflective Teaching Practices", "Professional Etiquette & Educator Effectiveness", "Continuous Professional Development (CPD)"] },
  { slug: "trainer-facilitator-development", title: "Trainer & Facilitator Development", icon: "presenter", unit: "Programme Formats",
    blurb: "Developing confident, competent and impactful facilitators.",
    items: ["Train-the-Trainer Programme (TTT)", "Facilitation Excellence Programme", "Experiential Learning & Activity Design", "Audience Psychology & Engagement", "Training Content & Session Design", "Training Delivery & Presentation Excellence", "Training Needs Identification & Analysis (TNI/TNA)", "Assessment & Constructive Feedback", "Virtual Training & Digital Facilitation", "Advanced Facilitation & Master Trainer Development"] },
  { slug: "behavioural-intergenerational", title: "Behavioural & Intergenerational Development", icon: "users", unit: "Programme Formats",
    items: ["Bridging Generational Perspectives", "Teacher–Student Relationship Development", "Emotional Intelligence & Empathy", "Understanding Evolving Audience Psychology", "Interpersonal Communication & Active Listening", "Conflict Resolution & Difficult Conversations", "Stress Management & Emotional Resilience", "Inclusive & Respectful Learning Environments"] },
  { slug: "academic-leadership", title: "Academic Leadership & Institutional Excellence", icon: "trend", unit: "Programme Formats",
    blurb: "Strengthening leadership capabilities and collaborative institutional cultures.",
    items: ["Academic Leadership Development", "Head of Department Development Programme", "First-Time Academic Leader Programme", "Faculty Team Building & Collaboration", "Mentoring & Coaching Excellence", "Decision-Making & Problem-Solving", "Change Management & Adaptability", "Institutional Culture & Professional Accountability"] },
];

// For Individuals: 8 + 8 + 8 + 10 + 10 = 44 specialised programmes.
export const individualCategories = [
  { slug: "public-speaking", title: "Public Speaking", icon: "mic", unit: "Specialised Programmes",
    blurb: "Express ideas with clarity, confidence and conviction. Develop stage presence, voice modulation, audience engagement and impactful delivery.",
    items: ["Public Speaking Essentials", "Overcoming Stage Fear", "Impromptu Speaking", "Speech Preparation & Delivery", "Voice Modulation & Vocal Expression", "Storytelling & Audience Engagement", "Presentation Skills", "Anchoring & Emceeing Skills"] },
  { slug: "interview-preparation", title: "Interview Preparation", icon: "briefcase", unit: "Specialised Programmes",
    blurb: "Articulate your capabilities, navigate interview questions, strengthen professional presence and prepare through personalised mock interviews.",
    items: ["Interview Skills & Preparation", "Personalised Mock Interviews", "HR & Behavioural Interview Preparation", "Situational Interview Preparation", "Group Discussion Skills", "Resume & Profile Building", "Professional Self-Introduction", "Interview Grooming & Etiquette"] },
  { slug: "confidence-building", title: "Confidence Building", icon: "trend", unit: "Specialised Programmes",
    blurb: "Confront hesitation, overcome self-doubt, recognise your strengths and develop confidence through meaningful experiential activities.",
    items: ["Self-Discovery & Self-Awareness", "Overcoming Hesitation & Self-Doubt", "Self-Esteem & Personal Confidence", "Assertiveness Development", "Social Confidence Building", "Positive Mindset Development", "Emotional Resilience", "Overcoming Fear of Judgement"] },
  { slug: "communication-skills", title: "Communication Skills", icon: "chat", unit: "Specialised Programmes",
    blurb: "Strengthen verbal and non-verbal communication, active listening, interpersonal effectiveness and everyday self-expression.",
    items: ["Effective Verbal Communication", "Non-Verbal Communication & Body Language", "Conversational English", "Active Listening Skills", "Interpersonal Communication", "Everyday Conversation & Small Talk", "Professional Communication", "Articulation & Clarity of Expression", "Communication in Difficult Situations", "Mother Tongue Influence & Pronunciation"] },
  { slug: "personality-development", title: "Personality Development", icon: "personality", unit: "Specialised Programmes",
    blurb: "Enhance self-awareness, personal presence, emotional intelligence, interpersonal effectiveness, grooming and social etiquette while developing an authentic and impactful personality.",
    items: ["Holistic Personality Development", "Personal Grooming & Presentation", "Social & Professional Etiquette", "Emotional Intelligence & Empathy", "Personal Branding", "Time Management & Self-Discipline", "Decision-Making & Problem-Solving", "Adaptability & Personal Effectiveness", "Leadership & Initiative", "Goal Setting & Personal Growth"] },
];

export const individualAudience = [
  ["Children & Teenagers", "child"], ["Young Adults", "user"], ["Job Aspirants", "briefcase"], ["Working Professionals", "tie"],
  ["Homemakers", "home"], ["Entrepreneurs", "rocket"], ["Senior Citizens", "heart"], ["Individuals from All Walks of Life", "users"],
];
export const individualFormats = [
  ["One-to-One Sessions", "Personalised individual attention.", "user"],
  ["Small Group Sessions", "Interactive and collaborative development.", "users"],
  ["Online Programmes", "Connect from anywhere.", "laptop"],
  ["Offline Programmes", "Face-to-face experiential facilitation.", "target"],
  ["Weekend Programmes", "Development alongside everyday commitments.", "calendar"],
  ["Intensive Bootcamps", "Focused, immersive development experiences.", "bolt"],
  ["Regular Development Sessions", "Continuous practice and progressive development.", "repeat"],
  ["Customised Programmes", "Designed around individual aspirations.", "gear"],
];

/* ------------------------------------------------------------------ */
/* Dedicated enquiry forms                                             */
/* ------------------------------------------------------------------ */
// Field types: text (default), email, tel, number, textarea, select, radio, checkboxes, grouped (category + programme picker), consent.
// `showIf: { field, in: [...] }` shows a field only while another select/radio holds one of the values.
const f = (name, label, o = {}) => ({ name, label, ...o });
const MODES = ["Online", "Offline", "Hybrid"];

export const forms = {
  "campus-to-corporate": {
    title: "Campus to Corporate Programme Enquiry",
    intro: "Tell us about your institution's requirements for the Campus to Corporate Programme. Fields marked * are required.",
    fields: [
      f("institution", "Institution Name", { req: true, autoComplete: "organization" }),
      f("institutionType", "Institution Type", { type: "select", options: ["College", "University", "Other Higher Education Institution"] }),
      f("contactPerson", "Contact Person", { req: true, autoComplete: "name" }),
      f("designation", "Designation"),
      f("email", "Official Email Address", { type: "email", req: true, autoComplete: "email" }),
      f("phone", "Contact Number", { type: "tel", autoComplete: "tel" }),
      f("cityState", "City & State"),
      f("department", "Department / Stream"),
      f("semesters", "Semester(s)", { type: "checkboxes", full: true, options: ["All Semesters", ...Array.from({ length: 10 }, (_, i) => `Semester ${i + 1}`)] }),
      f("participants", "Approximate Number of Participants", { type: "number" }),
      f("trainingAreas", "Preferred Training Areas", { type: "checkboxes", full: true, options: ["Soft Skills & Communication", "Employability & Workplace Readiness", "Interview Preparation", "Verbal Ability", "Aptitude & Technical Training", "Customised Programme"] }),
      f("programmeModel", "Preferred Programme Model", { type: "checkboxes", full: true, options: [...campusModels.map((m) => m[0]), "Require Consultation to Decide"] }),
      f("requirements", "Training Requirements", { type: "textarea", req: true, full: true }),
      f("duration", "Preferred Training Duration"),
      f("mode", "Preferred Training Mode", { type: "select", options: MODES }),
      f("dates", "Tentative Training Dates"),
      f("additional", "Additional Requirements", { type: "textarea", full: true }),
    ],
  },
  "corporate-training": {
    title: "Corporate Training Enquiry",
    intro: "Tell us about your organisation's requirements for Corporate Trainings & Team Development. Fields marked * are required.",
    fields: [
      f("organisation", "Organisation Name", { req: true, autoComplete: "organization" }),
      f("industry", "Industry / Sector"),
      f("contactPerson", "Contact Person", { req: true, autoComplete: "name" }),
      f("designation", "Designation"),
      f("email", "Official Email Address", { type: "email", req: true, autoComplete: "email" }),
      f("phone", "Contact Number", { type: "tel", autoComplete: "tel" }),
      f("location", "Training Location"),
      f("participants", "Approximate Number of Participants", { type: "number" }),
      f("audience", "Target Audience", { type: "checkboxes", full: true, options: ["New Hires & Early-Career Professionals", "Experienced Professionals", "First-Time Managers", "Middle Management Professionals", "Senior Managers & Experienced Leaders", "Cross-Functional Teams", "Customer-Facing Professionals", "Multiple Levels"] }),
      f("programmes", "Category and Programme(s) of Interest", { type: "grouped", full: true, groups: "corporate" }),
      f("requirements", "Training & Development Requirements", { type: "textarea", req: true, full: true }),
      f("tnaConducted", "Existing TNI / TNA Conducted?", { type: "radio", options: ["Yes", "No", "Require Assistance"] }),
      f("outcomes", "Expected Training Outcomes", { type: "textarea", full: true }),
      f("duration", "Preferred Training Duration"),
      f("mode", "Preferred Training Mode", { type: "select", options: MODES }),
      f("dates", "Tentative Training Dates"),
      f("additional", "Additional Requirements", { type: "textarea", full: true }),
    ],
  },
  ttt: {
    title: "Train-the-Trainer / Teacher Programme (TTT) Enquiry",
    intro: "Tell us about your requirements for the Train-the-Trainer / Teacher Programme (TTT). Fields marked * are required.",
    fields: [
      f("organisation", "Institution / Organisation Name (or independent applicant)", { req: true, autoComplete: "organization", full: true }),
      f("contactPerson", "Contact Person", { req: true, autoComplete: "name" }),
      f("designation", "Designation"),
      f("email", "Official Email Address", { type: "email", req: true, autoComplete: "email" }),
      f("phone", "Contact Number", { type: "tel", autoComplete: "tel" }),
      f("cityState", "City & State"),
      f("audience", "Target Audience", { type: "checkboxes", full: true, options: ["School Teachers", "College Faculty", "University Faculty", "Corporate Trainers", "Independent Trainers", "Academic Leadership", "Mixed Group"] }),
      f("experience", "Experience Level", { type: "select", options: ["Early-Career", "Experienced", "Mixed"] }),
      f("participants", "Approximate Number of Participants", { type: "number" }),
      f("programmes", "Category and Programme(s) of Interest", { type: "grouped", full: true, groups: "educator" }),
      f("challenges", "Current Facilitation Challenges", { type: "textarea", req: true, full: true }),
      f("outcomes", "Expected Development Outcomes", { type: "textarea", full: true }),
      f("duration", "Preferred Training Duration"),
      f("mode", "Preferred Training Mode", { type: "select", options: MODES }),
      f("dates", "Tentative Training Dates"),
      f("additional", "Additional Requirements", { type: "textarea", full: true }),
    ],
  },
  individuals: {
    title: "Individual Programmes Enquiry",
    intro: "Tell us about the development you are looking for. Fields marked * are required.",
    fields: [
      f("name", "Full Name", { req: true, autoComplete: "name" }),
      f("age", "Age Group", { type: "select", req: true, options: ["Below 13", "13–17", "18–25", "26–40", "41–60", "Above 60"] }),
      f("occupation", "Current Occupation / Background"),
      f("email", "Email Address", { type: "email", req: true, autoComplete: "email" }),
      f("phone", "Contact Number", { type: "tel", req: true, autoComplete: "tel" }),
      f("cityState", "City & State"),
      // Parent / guardian details appear (and become required) only for minors.
      f("guardianName", "Parent / Guardian Name", { req: true, showIf: { field: "age", in: ["Below 13", "13–17"] } }),
      f("guardianPhone", "Parent / Guardian Contact Number", { type: "tel", req: true, showIf: { field: "age", in: ["Below 13", "13–17"] } }),
      f("guardianConsent", "I am the parent / guardian and I consent to this enquiry being made for the participant.", { type: "consent", req: true, full: true, showIf: { field: "age", in: ["Below 13", "13–17"] } }),
      f("programmes", "Category and Programme(s) of Interest", { type: "grouped", full: true, groups: "individual" }),
      f("mode", "Preferred Training Mode", { type: "radio", options: ["Online", "Offline", "Either"] }),
      f("sessionFormat", "Preferred Session Format", { type: "radio", options: ["One-to-One", "Group Sessions", "Either"] }),
      f("daysTimings", "Preferred Days & Timings", { full: true }),
      f("challenges", "Current Challenges", { type: "textarea", full: true }),
      f("goals", "What Would You Like to Achieve?", { type: "textarea", full: true }),
      f("additional", "Additional Requirements", { type: "textarea", full: true }),
    ],
  },
};

// Category lists used by the "grouped" picker, keyed by the `groups` value above.
export const groupSets = { corporate: corporateCategories, educator: educatorCategories, individual: individualCategories };

export const CONSENT_TEXT = "I consent to Bhavi Craft contacting me regarding this enquiry.";
export const SUCCESS = {
  title: "Thank You for Connecting with Bhavi Craft!",
  text: "We appreciate your interest in our training and development programmes. Our team will connect with you to understand your requirements and discuss the way forward.",
  tagline: "Crafting the Skills to Ignite Potential",
};

export const generalForm = {
  title: "General Enquiry",
  fields: [
    { name: "name", label: "Name", req: true, autoComplete: "name" },
    { name: "organisation", label: "Organisation / institution", req: true, autoComplete: "organization" },
    { name: "designation", label: "Designation" },
    { name: "email", label: "Email", type: "email", req: true, autoComplete: "email" },
    { name: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel" },
    { name: "message", label: "Message", type: "textarea", req: true, full: true },
  ],
};
