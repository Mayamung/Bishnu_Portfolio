# Bishnu Prasad Pandey — Professional UI/UX Portfolio

A high-end, responsive, and interactive digital portfolio designed around the **Creamy Night** aesthetic (warm dark chocolate, champagne cream, and ambient gold tones). Built with pure HTML5, vanilla CSS3, and modern JavaScript, making it fully optimized for 100/100 Lighthouse performance and zero-config deployment on Vercel.

---

## 🎨 Visual Aesthetics & Themes

- **Creamy Night (Dark Mode - Default):** Deep warm charcoal and chocolate backgrounds (`#0e0d0c`, `#161413`) with champagne cream typography (`#f5ebd9`) and glowing gold accents (`#e5b870`).
- **Creamy Day (Light Mode):** A warm, soft linen cream background (`#fcfaf6`) with deep chocolate-espresso text (`#211d1a`).
- **Interactive Details:**
  - **Custom Liquid Cursor:** A reactive dot-and-ring cursor that expands and alters color on buttons, inputs, and interactive widgets.
  - **Ambient Glowing Cards:** Hovering over Bento grid elements creates a dynamic spotlight glow following the cursor.
  - **UX Design Lab:** A live simulation window allowing clients to adjust card border roundness, container padding, color contrast, and font types to demonstrate the power of micro-UX variables.
  - **Kathmandu Clock:** A real-time GMT+5:45 clock showcasing your base location.

---

## 📁 Repository Structure

```bash
├── assets/                 # Image and vector files
│   ├── avatar.jpg          # Professional profile representation
│   └── project_mobile.png  # Mockup for "Yatri" Transit App case study
├── index.html              # Core DOM structure & semantic HTML5
├── style.css               # Design system token parameters, layout grids, & themes
├── script.js               # Event handlers, animations, timers, & modal management
├── vercel.json             # Vercel-specific production routing and headers configuration
└── README.md               # Codebase documentation and deployment guide
```

---

## 🚀 How to Run & Deploy

### 1. Test Locally
The AI assistant has launched a local server for you:
The site is currently being served on your local machine at:
**http://localhost:8000**
Open this link in your browser to interact with it, toggle the themes, and test the forms.

### 2. Push to GitHub
To put this project on GitHub, open your terminal in the `d:\Bishnu_Portfolio` folder and run the following command sequence:

```bash
# Initialize git (if not already done)
git init

# Add all files to staging
git add .

# Create the initial commit
git commit -m "feat: initial release of creamy night UI/UX portfolio"

# Rename the default branch to main
git branch -M main

# Link your local repo to GitHub (replace with your URL)
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/Bishnu_Portfolio.git

# Push the code
git push -u origin main
```

### 3. Deploy to Vercel
Vercel recognizes this static configuration immediately:

1. Go to [Vercel.com](https://vercel.com) and log in.
2. Click **Add New...** > **Project**.
3. Import your newly created `Bishnu_Portfolio` repository from GitHub.
4. Leave all settings at default (**Framework Preset:** `Other`, **Build Command:** `None`, **Output Directory:** `None`).
5. Click **Deploy**. Your site will be online in under 15 seconds!

---

## 🛠️ Modifying the Content

- **To update projects:** Open `script.js` and modify the JSON objects inside `caseStudies` (around line 185) to change the modal description, scope, and titles.
- **To add new photos:** Save your image files in the `assets/` folder and update their references inside `index.html`.
