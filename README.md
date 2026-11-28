# Sunandan Ghosh — Developer Portfolio

Personal developer portfolio showcasing my production projects, tech stack, and software engineering experience across the MEAN and MERN ecosystems. Built with **React** and **Tailwind CSS**.

---

## 🚀 Getting Started

### 1. Development Mode
Run the local Vite development server with Hot Module Replacement (HMR):

```bash
# Install dependencies
npm install

# Start local server
npm run dev
```

### 2. Production Build
Compile and bundle assets for production deployment:

```bash
npm run build
```
The output will be placed in the `/dist` directory, ready to deploy to Vercel, Netlify, or GitHub Pages.

### 3. Standalone Preview
You can also open `portfolio.html` directly in any web browser without needing a build step.

---

## 🛠️ Tech Stack & Architecture

* **Frontend**: React 18, Tailwind CSS, Lucide Icons
* **Build Tool**: Vite
* **Core Languages**: TypeScript, JavaScript (ES6+), HTML5, CSS3/SCSS
* **Backend Stacks**: Node.js, Express.js, MongoDB, RESTful APIs

---

## 📂 Project Structure

```
Portfolio/
├── index.html                  # Vite root entry
├── package.json                # Project dependencies and scripts
├── tailwind.config.js          # Tailwind CSS configuration
├── vite.config.js              # Vite configuration
├── portfolio.html              # Standalone single-file preview
└── src/
    ├── main.jsx                # React root mount
    ├── App.jsx                 # Main layout and modal state
    ├── index.css               # Styling and custom utility layers
    ├── data/
    │   └── portfolioData.js    # Developer profile and project details
    └── components/
        ├── Navbar.jsx          # Header navigation & CV action
        ├── Introduction.jsx    # Interactive terminal & profile introduction
        ├── About.jsx           # Technical pillars & professional background
        ├── Experience.jsx      # Work timeline & achievements
        ├── Projects.jsx        # Production platforms with category filters
        ├── Skills.jsx          # Categorized technical competencies
        ├── Education.jsx       # Academic credentials
        ├── Contact.jsx         # Direct contact methods & inquiry form
        ├── Footer.jsx          # Footer & quick links
        └── ResumeModal.jsx     # Viewable/printable CV modal
```
