# Sunandan Ghosh - Modern Developer Portfolio

A responsive, production-ready portfolio built with **React**, **Tailwind CSS**, and modern UI design principles, customized based on Sunandan Ghosh's CV.

---

## 🚀 Quick Ways to View & Run

### 1. Instant Preview (No Setup Required)
You can directly double-click or open **`portfolio.html`** in any browser (Chrome, Edge, Firefox, Brave). It runs immediately with self-contained React 18, Tailwind CSS, and interactive components.

### 2. Modern Vite Dev Server (Standard React Workflow)
To run the full modular React + Vite application with Hot Module Reloading:

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production (outputs to /dist)
npm run build
```

---

## 📁 Project Architecture

```
Portfolio/
├── portfolio.html              # Standalone, zero-setup browser-ready React application
├── index.html                  # Vite root entry
├── package.json                # Dependencies (React 18, Tailwind CSS, Lucide Icons, Vite)
├── tailwind.config.js          # Custom colors, fonts, and dark mode configuration
├── vite.config.js              # Vite React configuration
└── src/
    ├── main.jsx                # Application mount point
    ├── App.jsx                 # Root layout & modal management
    ├── index.css               # Tailwind directives & glow utilities
    ├── data/
    │   └── portfolioData.js    # Centralized CV data (Experience, Projects, Skills, Academics)
    └── components/
        ├── Navbar.jsx          # Responsive navigation & resume CTA
        ├── Hero.jsx            # Dynamic headline, stats, terminal mockup, social links
        ├── About.jsx           # Core engineering pillars & background
        ├── Experience.jsx      # Selegic India Pvt Ltd timeline & achievements
        ├── Projects.jsx        # ENCYE, Agentic Article, YELOW PAGES with filters
        ├── Skills.jsx          # Categorized skills (Frontend, Backend, Databases, AI Tools)
        ├── Education.jsx       # B.Tech (9.0 CGPA), 12th (84.2%), 10th (82%)
        ├── Contact.jsx         # Direct copy email/phone & contact form
        ├── Footer.jsx          # Copyright & back to top
        └── ResumeModal.jsx     # Full printable & exportable CV modal
```

---

## 🌟 Sections Included

1. **Hero Header**: High-impact developer introduction, dynamic TypeScript terminal card, quick stats (1.5+ Years, 9.0 CGPA, 3+ Platforms).
2. **About Me**: Narrative overview detailing full-stack MEAN/MERN mastery and AI workflows.
3. **Professional Experience**: Selegic India Private Limited (05/2025 – Present) with 10+ reusable Angular components, Node/Express/MongoDB APIs.
4. **Featured Projects**:
   - **ENCYE**: Social learning platform with intelligent feed and training suite (MEAN Stack).
   - **Agentic Article**: ChatGPT API-powered article generation with SME domain synthesis (React, Node, Python, MongoDB).
   - **YELOW PAGES**: Community book donation and exchange system (MERN Stack).
5. **Categorized Skills**: Frontend, Backend & APIs, Databases & Storage, AI & Developer Tools.
6. **Education & Academics**: B.Tech CSE (9.0 / 10 CGPA), Higher Secondary (84.2%), Secondary (82%).
7. **Contact**: Click-to-copy email (`sunandan.ghosh16@gmail.com`), phone (`+91 9564714174`), and message form.
8. **Curriculum Vitae Modal**: One-click modal to view and print/export the complete CV.

