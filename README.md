# DocNexus – Playwright & Artillery Test Suite

End-to-end functional and load testing suite for the **DocNexus** healthcare provider intelligence platform, built with [Playwright](https://playwright.dev/) and [Artillery](https://www.artillery.io/).

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [Playwright](https://playwright.dev/) | Browser automation & functional E2E tests |
| [Artillery](https://www.artillery.io/) | Load / performance testing using Playwright engine |
| [dotenv](https://github.com/motdotla/dotenv) | Secure credential management via environment variables |

---

## Project Structure

```
├── page/
│   ├── loginPO.js              # Login page object (Page Object Model)
│   └── searchProviderPO.js     # Search & provider profile page object
├── tests/
│   └── searchProvider.spec.js  # Playwright functional test specs
├── fixture/
│   └── data.json               # Test data (gitignored – not committed)
├── loadTest.yml                # Artillery load test configuration
├── playwright.config.js        # Playwright configuration
├── .env.example                # Environment variable template
└── .gitignore
```

---

## Features Tested

### Functional Tests (Playwright)
- Provider search by name, specialty, and state (US providers)
- Search result card verification (name, specialty, location, stats)
- Provider profile – Overview tab (hospital affiliations, education, contact info)
- Provider profile – Clinical Trials tab
- Provider profile – Payments tab (total payments, breakdown by company/product)
- Provider profile – HCP Graphs tab (Knowledge Graph, DocNexus Connections)
- Provider profile – Multimedia tab (YouTube videos, podcasts)
- AI Supercharge feature validation
- Profile action buttons (Add to List, Export to PDF, Interaction Timeline)
- All profile tabs visibility verification (Publications, Medicare Info, Social Media, Notes, Diagnosis, Procedure, Payer Mix, Referrals, Prescriptions)

### Load Tests (Artillery + Playwright Engine)
- Simulates concurrent user sessions hitting the search provider flow
- Configured for 30 arrivals/second over a 1-minute duration
- Runs headless Chromium via the Artillery Playwright engine

---

## Getting Started

### Prerequisites

- Node.js v18+
- npm

### Installation

```bash
npm install
npx playwright install
```

### Environment Setup

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

```env
USER_EMAIL="your_email@example.com"
USER_PASSWORD="your_password"
```

> **Note:** Never commit the `.env` file. It is gitignored.

---

## Running Tests

### Functional Tests (Playwright)

```bash
# Run all tests
npx playwright test

# Run with UI mode
npx playwright test --ui

# Run a specific test file
npx playwright test tests/searchProvider.spec.js
```

### Load Tests (Artillery)

```bash
# Install Artillery globally (if not installed)
npm install -g artillery

# Install the Playwright engine
npm install -g @artillery/engine-playwright

# Run the load test
artillery run loadTest.yml
```

---

## Page Object Model

This project follows the **Page Object Model (POM)** pattern to keep tests clean and maintainable:

- **`LoginPage`** — handles navigation to the app and authentication
- **`SearchPage`** — encapsulates all selectors and actions for the provider search and profile pages

---

## Test Data

Test data is stored in `fixture/data.json` and loaded via `require`. This file is **gitignored** to protect client data. To run the tests, create your own `fixture/data.json` following this structure:

```json
{
  "providerUS": [
    {
      "name": "Provider Name",
      "specialty": "Specialty",
      "state": "State",
      "city": "CITY, ST",
      "publications": "100",
      "clinicalTrials": "5",
      "paymentCount": "200",
      "fullName": "FULL PROVIDER NAME",
      "hospital1": "Hospital Name",
      "education": "University Name",
      "phoneNo": "000.000.0000",
      "email": "provider@example.com",
      "totalPayment": "$100,000",
      "publicationsDetail": [
        {
          "pubCount": "100",
          "journalCount": "50",
          "coauthorCount": "200",
          "citationCount": "1000",
          "indexCount": "30"
        }
      ]
    }
  ]
}
```
