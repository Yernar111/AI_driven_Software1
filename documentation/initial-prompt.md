Build a complete, modern and professional single-page personal portfolio website for Suinullayev Yernar, a third-year Computer Technology and Software student at Kazakhstan-British Technical University (KBTU), Kazakhstan.

The target audience is IT professionals, AI/ML engineers and recruiters.

The website should communicate technical curiosity, academic development, practical AI/ML experience and long-term career ambitions.

**Important:** Actually implement the website in the project workspace. Do not simply describe the implementation or print the source code in the chat. After creating the files, provide only a short completion summary.

## 1. Technology and Architecture

- Use React + Vite, TypeScript and maintainable CSS.
- Build a single-page website with anchor-based navigation.
- Use reusable components and separate content from presentation.
- No backend, database, authentication or user registration.
- No unnecessary dependencies or paid services.
- The website must generate a static production build compatible with InfinityFree hosting.
- Production files must be generated in `dist`.
- Use semantic HTML and UTF-8.

## 2. Design

Create an elegant, modern, minimalist technology portfolio.

Visual direction:
- Professional typography and clear hierarchy.
- Neutral background with a restrained accent color.
- Generous whitespace.
- Attractive project cards and achievement presentations.
- Subtle gradients and animations.
- Smooth navigation and polished hover effects.
- Consistent icons and spacing.

Avoid generic templates, excessive decoration and clutter.

The desktop layout should use horizontal navigation and balanced content sections. On mobile, use a hamburger menu and single-column layout.

The website must be fully responsive, accessible and comfortable to use.

## 3. Personal Information

**English name:** Suinullayev Yernar  
**Russian/Kazakh display name:** Суйнуллаев Ернар

**University:** Kazakhstan-British Technical University (KBTU)
**Major:** Computer Technology and Software(Russian: "Вычислительная техника и программное обеспечение", Kazakh: "Есептеу техникасы және бағдарламалық қамтамасыз ету")
**Academic year:** Third-year undergraduate student  
**Previous school:** No. 107 Physics and Mathematics Lyceum.

Do not invent GPA, grades, employment history, enrollment dates or additional qualifications.

## 4. Website Sections

Implement the following sections in this order:

### A. Home

Display:
- Personal portrait.
- Name.
- University and academic specialization.
- Professional introduction.
- Navigation.
- A button linking to Projects.

Suggested headline:

"Growing is what truly matters."

Suggested introduction:

"Computer Technology and Software student at KBTU with a interest in Machine Learning, Deep Learning and AI Engineering. I enjoy solving challenging problems, exploring modern AI technologies and turning theoretical knowledge into practical projects."

### B. Education

Present KBTU, Computer Technology and Software, third-year undergraduate status and previous education at No. 107 Physics and Mathematics Lyceum.

Add a short explanation of the student's academic direction.

### C. Academic Portfolio

Present selected completed disciplines:
- Database
- Statistics
- Web Development
- Object-Oriented Programming
- Algorithms and Data Structures
- Introduction to Machine Learning
- Deep Learning

Also display these achievements:
- ICPC 1/4 — 2024
- Mastercard DataQuest 2026 — 3rd Place
- 2nd Place in a School Mathematics Olympiad

Use attractive achievement cards or a timeline. Preserve the exact achievement descriptions without inventing additional details.

### D. Hobbies and Activities

Include three interests:

**Hiking:** During summer, i enjoy hiking in the Almaty Mountains, exploring nature and staying active.

**Algorithmic Problem Solving:** I enjoy brainstorming, approaching difficult problems and developing logical solutions.

**AI Engineering and Competitive Programming:** In my free time, i occasionally solve problems on Codeforces and explore modern AI Engineering technologies.

Present these as visually distinct content cards.

### E. Technical Skills

Organize skills into four categories:

**Programming and Development**
Python, SQL, Git, FastAPI, REST API.

**Machine Learning and Deep Learning**
PyTorch, TensorFlow, Torchvision, Computer Vision.

**Generative AI and LLM Engineering**
Hugging Face Ecosystem, PEFT/LoRA, RAG.

**Vector Databases**
Qdrant Vector Database.

Use clean technology tags or visual skill groups. Do not invent proficiency percentages or experience durations.

### F. Projects

This is one of the most important sections. Give it substantial visual attention.

Display three detailed projects. Each should have an overview, objective, technical approach, implementation details and technology tags.

**PROJECT 1 — Butterfly Images Classification**

Category: Computer Vision / Deep Learning.

A computer vision project that classifies images into 75 butterfly species using transfer learning with a pretrained ResNet18 model.

Implementation details:
- Pretrained ResNet18 and Transfer Learning.
- 75-class image classification.
- Validation loss and history saved in JSON.
- Inference pipeline with Top-3 predictions and confidence scores.
- Asynchronous REST API.

**PROJECT 2 — Qwen2.5-0.5B-Instruct Fine-Tuning**

Category: LLM Engineering.

Fine-tuning Qwen2.5-0.5B-Instruct using the LDJnr/Capybara dataset.

Implementation details:
- Parameter-Efficient Fine-Tuning (PEFT).
- LoRA.
- Supervised Fine-Tuning (SFT).
- System Prompt Engineering.
- Model inference.
- Asynchronous REST API.

**PROJECT 3 — Qwen2.5-0.5B-Instruct with RAG**

Category: Retrieval-Augmented Generation.

A RAG project using Qwen2.5-0.5B-Instruct and the rag-mini-wikipedia dataset.

Implementation details:
- Qdrant Vector Database.
- Retrieval-Augmented Generation.
- Model inference.
- Asynchronous REST API.

Explain the technical concepts clearly but do not invent performance metrics, model accuracy, dataset sizes or unprovided implementation details.

**GitHub repositories:**
- https://github.com/Yernar111/DL
- https://github.com/Yernar111/NLP1

Display both repositories in a separate GitHub area. Do not assign either repository to a specific project until the mapping is confirmed.

### G. Future Plans

Present a professional career roadmap with five stages:

1. **Undergraduate Studies:** Complete the bachelor's degree at KBTU with a strong GPA and strengthen knowledge in computer science and AI.
2. **Master's Degree in Europe:** Pursue a master's degree in Machine Learning or Artificial Intelligence to deepen theoretical and practical knowledge.
3. **Internship:** Gain practical professional experience during master's studies.
4. **Career in Kazakhstan:** Return to Kazakhstan after graduation and pursue a full-time technology position.
5. **International Career:** After gaining senior-level professional experience in Kazakhstan, explore career opportunities in the United States or Europe.

Use an attractive vertical timeline. Present these as personal ambitions, not guaranteed outcomes.

### H. Contact

Display:
- LinkedIn: https://www.linkedin.com/in/yernar-suinullayev
- GitHub: https://github.com/Yernar111/DL
- GitHub: https://github.com/Yernar111/NLP1

Use recognizable icons and secure external links. Do not display a personal phone number, home address or private email.

Add a short privacy statement.

### I. Footer

Include the student's name, copyright notice, navigation links and professional profile links.

## 5. Multilingual Support

This is mandatory.

Implement complete support for:
- Russian (RU)
- Kazakh (KZ)
- English (EN)

**Default language: Russian.**

Requirements:
1. First visit: Russian is selected.
2. Visitors can switch between all three languages.
3. Every essential heading, paragraph, button, navigation label and project description must be translated.
4. Store the selected language in localStorage.
5. Restore the previous language on subsequent visits.
6. Update the document `lang` attribute.
7. Use proper UTF-8 support for Cyrillic and Kazakh characters.

Store translations in separate dictionaries. Avoid incomplete translations or mixed-language sections.

Keep technical names, model names and repository URLs unchanged.

## 6. Images and Privacy

The student will provide original photographs:
- Personal portrait.
- Certificate photographs.
- Award photographs.

All photographs were taken by the student.

Use supplied originals. Never generate a fictional portrait or fabricate certificates and awards.

Until images are provided, use clearly identified placeholders rather than stock portraits.

The student approves public display of his full name, portrait and selected achievement certificates and awards.

Never publish:
- Student ID or private identifiers.
- Home address.
- Personal phone number.
- Academic grades.
- Private personal documents.
- Passwords, API keys or credentials.

The original certificate and award designs belong to their issuing organizations. Do not claim ownership of those designs.

## 7. Implementation Quality

- Use semantic HTML and reusable React components.
- Organize translations, content and assets separately.
- Optimize images and loading performance.
- Support keyboard navigation and visible focus indicators.
- Provide meaningful image alt text.
- Respect `prefers-reduced-motion`.
- Ensure mobile responsiveness without horizontal scrolling.
- Avoid unnecessary tracking and data collection.
- Keep content accurate and substantial.
- Do not use fabricated claims or placeholder achievements.

## 8. Documentation

Create two files:

**README.md**
Include project description, features, technology stack, project structure, installation, development commands, production build and InfinityFree deployment instructions.

**AGENTS.md**
Include project scope, architecture, coding conventions, language requirements, privacy constraints and acceptance criteria for future AI coding sessions.

## 9. Final Acceptance Criteria

The first usable version must include:
- All eight main website sections.
- Working single-page navigation.
- Three complete languages.
- Russian as the default language.
- Language preference persistence.
- All three project descriptions.
- All listed academic achievements.
- Education and personal interests.
- Technical skills.
- Career roadmap.
- LinkedIn and GitHub links.
- Responsive desktop and mobile layouts.
- Basic accessibility.
- No fabricated personal information.
- Static production build compatible with InfinityFree.
- README.md and AGENTS.md.

**Build the actual working website now. Prioritize a complete, polished first version over unnecessary complexity. Inspect the result, fix obvious errors and provide a concise summary of the implemented features and any remaining tasks.**