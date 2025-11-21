# Ruthless Mentor — Startup Autopsy

## 📋 Description

Ruthless Mentor is a no-fluff startup idea evaluator. Paste your idea and it will shred it across five brutal lenses: clarity, monetization, evidence, differentiation, and execution. Every score updates live so you can iterate from dumpster fire to something resembling battle ready.

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your system:

- [Node.js](https://nodejs.org/) (version 16 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A modern web browser

### Installation

1. Clone this repository:
   ```bash
   git clone <repository-url>
   cd ruthless-mentor
```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000` (or the port specified in the console)

## 📁 Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx   # App shell + metadata
│   │   └── page.tsx     # Ruthless Mentor UI and scoring logic
│   └── app/globals.css  # Tailwind entry styles
├── public/              # Static assets
├── package.json         # Scripts and dependencies
└── README.md            # Project overview
```

## 🛠️ Available Scripts

- `npm run dev` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm run lint` - Runs the linter to check code quality

## 🎨 Features

- Ruthless real-time scoring across five critical dimensions
- Blunt punchlines that call out the weakest parts of your pitch
- Prescriptive fix lists tailored for each failure mode
- Insight panel showing overall pain score and highlight vs. weakest link
- Dark, high-contrast UI that feels like a war room review

## 🔧 Customization

Extend the scoring heuristics in `src/app/page.tsx` to match your review style, or swap in an API-backed evaluator if you want AI-generated commentary instead of rule-based logic.

## 📚 Technologies Used

- Next.js (App Router, TypeScript)
- React + Tailwind CSS
- PostCSS with the official Tailwind plugin

## 🤝 Contributing

If you want to evolve the mentor into an even harsher reviewer, open a PR with additional tests or sharper copy.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

*This README was automatically generated and can be customized to better fit your project's specific needs.*
