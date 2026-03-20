# 🎭 Playwright E2E Practice with OOP

A structured end-to-end test automation framework built with [Playwright](https://playwright.dev/) and TypeScript, following **Object-Oriented Programming (OOP)** principles. This project demonstrates clean test architecture using the Page Object Model (POM) pattern, data models, and reusable utilities.

---

## 📁 Project Structure

```
Playwright_E2E_practice_with_OOP/
├── .github/
│   └── workflows/          
├── Models/                 # Data models & TypeScript interfaces
├── Pages/                  # Page Object classes (POM pattern)
├── tests/                  # Test spec files
├── utils/                  # Helper utilities and reusable functions
├── playwright.config.ts    # Playwright configuration
├── package.json            # Project dependencies and metadata
└── .gitignore
```

---

## 🧱 Architecture Overview

This project is structured around the **Page Object Model (POM)** design pattern:

- **`Pages/`** — Each file represents a page or component of the application under test, encapsulating selectors and actions as TypeScript class methods.
- **`Models/`** — TypeScript interfaces and data models used to type test data cleanly across specs.
- **`tests/`** — Test spec files that consume page objects and models, keeping test logic readable and maintainable.
- **`utils/`** — Shared helper functions (e.g., data generators, wait helpers, custom assertions) reused across tests.

---

## 🛠️ Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| [Playwright](https://playwright.dev/) | `^1.58.2` | Browser automation & test runner |
| [TypeScript](https://www.typescriptlang.org/) | — | Static typing |
| [@faker-js/faker](https://fakerjs.dev/) | `^10.3.0` | Dynamic test data generation |

---

## ⚙️ Configuration Highlights

From `playwright.config.ts`:

| Setting | Value |
|---|---|
| Test directory | `./tests` |
| Browser | Chromium (Desktop Chrome) |
| Parallel execution | Disabled (`fullyParallel: false`) |
| Headless mode | `false` (headed locally) |
| Retries | 2 on CI, 0 locally |
| Reporter | HTML |
| Tracing | On first retry |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/nayeem112358/Playwright_E2E_practice_with_OOP.git
cd Playwright_E2E_practice_with_OOP

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Running Tests

```bash
# Run all tests
npx playwright test

# Run in headed mode (browser visible)
npx playwright test --headed

# Run a specific test file
npx playwright test tests/<your-test-file>.spec.ts

# Run against a specific browser
npx playwright test --project=chromium
```

### Viewing the HTML Report

```bash
npx playwright show-report
```

---

## 📦 Dependencies

```json
"devDependencies": {
  "@playwright/test": "^1.58.2",
  "@types/node": "^25.5.0"
},
"dependencies": {
  "@faker-js/faker": "^10.3.0"
}
```

---

## 📝 Key Concepts Practiced

- ✅ Page Object Model (POM) with TypeScript classes
- ✅ OOP principles — encapsulation, abstraction, reusability
- ✅ Dynamic test data generation with Faker.js
- ✅ Playwright project configuration and multi-browser setup
- ✅ HTML reporting and Playwright trace viewer

---

## 👤 Author

**Nayeem** — [@nayeem112358](https://github.com/nayeem112358)

---

## 📄 License

This project is licensed under the **ISC License**.
