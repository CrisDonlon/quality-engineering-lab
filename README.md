# Quality Engineering Lab

A hands on project where I'm building out a test platform to demonstrate different aspects of Quality Engineering from writing automated tests to building the infrastructure around them.

> 🚧 **Work in Progress:** I'm developing this project incrementally, adding new testing capabilities and infrastructure as I go.

## About

I want to demonstrate how I approach Quality Engineering: choosing what to test, building maintainable automation, and creating the tools and processes that make testing reliable and useful to the rest of the engineering team.

The project will cover areas like:

- Web and mobile test automation
- Test strategy and organization
- Test architecture and maintainability
- CI/CD and automated test execution
- Reporting and failure diagnostics
- Test reliability and execution optimization
- Agentic testing and AI-assisted test generation, execution, and analysis.

## What's in the lab today

The current focus is web automation using **Playwright and TypeScript**, with [SauceDemo](https://www.saucedemo.com/) as the application under test.

The suite currently covers login, product details, shopping cart behavior, and checkout. Tests use Page Objects and custom fixtures, with Playwright's HTML reporter, screenshots, and traces to help investigate failures.

| Tool | Purpose |
|---|---|
| TypeScript | Test development |
| Playwright | Browser automation and test execution |
| Biome | Linting |

I'll be adding to this as the project evolves, including mobile automation and more of the CI/CD infrastructure.

## Getting Started

### Prerequisites

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (included with Node.js)

### Installation

Clone the repository:

```bash
git clone https://github.com/CrisDonlon/quality-engineering-lab.git
cd quality-engineering-lab
```

Install dependencies:

```bash
npm ci
```

Install the Playwright Chromium browser:

```bash
npx playwright install chromium
```

### Environment Setup

Copy the example environment file:

```bash
cp .env.example .env
```

The example is configured to use SauceDemo:

```env
BASE_URL=https://www.saucedemo.com
SAUCEDEMO_USERNAME=standard_user
SAUCEDEMO_PASSWORD=secret_sauce
```

You can change these values to run against another compatible environment. Keep your local `.env` file out of version control.

## Running Tests

Run the web test suite:

```bash
npm run test:web
```

Other available commands:

| Command | Description |
|---|---|
| `npm test` | Run the Playwright suite using the root config |
| `npm run test:web:headed` | Run tests with a visible browser |
| `npm run test:web:ui` | Open Playwright UI mode |
| `npm run test:web:report` | Open the HTML test report |
| `npm run lint` | Run Biome linting |

Playwright is configured to capture screenshots and traces when tests fail. After a test run, you can use the HTML report and those artifacts to investigate failures.

---

This project is a work in progress. I'll continue updating the README as new testing capabilities and infrastructure are added.