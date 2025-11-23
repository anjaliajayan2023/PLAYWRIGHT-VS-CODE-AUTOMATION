# Copilot Instructions for AI Agents

## Project Overview
This project appears to be a Playwright automation workspace, likely for browser-based testing or automation using Playwright. The workspace is currently empty, so the following instructions are based on standard Playwright and VS Code automation practices. Please update this file as the project evolves.

## Key Patterns & Conventions
- **Test Location**: Place Playwright test files in a `tests/` or `e2e/` directory. Use `.spec.ts` or `.spec.js` suffixes for test files.
- **Test Runner**: Use Playwright Test (`npx playwright test`) for running tests. Configure test options in `playwright.config.ts` or `playwright.config.js`.
- **Page Objects**: Store reusable page object models in a `pages/` or `pageObjects/` directory. Name files after the page/component they represent.
- **Fixtures**: Use Playwright fixtures for setup/teardown logic. Place custom fixtures in a `fixtures/` directory.
- **Environment Variables**: Store secrets and environment-specific settings in `.env` files. Reference them in config and tests using `process.env`.

## Developer Workflows
- **Install Dependencies**: Run `npm install` to set up Node.js dependencies.
- **Run Tests**: Use `npx playwright test` to execute all tests. For a specific test, use `npx playwright test path/to/test.spec.ts`.
- **Debug Tests**: Use `npx playwright test --debug` or VS Code's built-in debugger for step-through debugging.
- **Generate Test Reports**: Configure reporting in `playwright.config.*` (e.g., HTML, JUnit). Reports are typically output to a `test-results/` or `reports/` directory.
- **Update Playwright Browsers**: Run `npx playwright install` to ensure all required browsers are available.

## Integration Points
- **External Services**: Document any integrations (APIs, databases, third-party services) in the README or a dedicated `docs/` directory.
- **CI/CD**: Place CI configuration files (e.g., `.github/workflows/`, `azure-pipelines.yml`) in the root or `.github/` directory.

## Example Directory Structure
```
playwright-vs code automation/
├── .github/
│   └── copilot-instructions.md
├── tests/
├── pages/
├── fixtures/
├── playwright.config.ts
├── package.json
└── .env
```

## AI Agent Guidance
- Prefer Playwright's built-in patterns for test structure and configuration.
- Reference and update this file as new conventions and workflows are established.
- If unsure about a pattern, default to Playwright and Node.js best practices.

---
**Update this file as the project grows. Add specific examples and conventions as they emerge.**
