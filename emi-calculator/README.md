# Loan EMI Calculator

A small React application to calculate the monthly EMI and total interest for a fixed-rate loan. Built with React, JavaScript, CSS and Vite.

## Run locally

Install Node.js (18 or newer), then run:

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Features

- Loan amount in INR, annual interest rate in percent and tenure in months.
- Validation for missing, negative and out-of-range values. Tenure must be a whole number.
- Monthly EMI and total interest, including support for zero-interest loans.
- Calculate and reset buttons, with a responsive layout.

## Calculation

EMI = P × r / (1 − (1 + r)^(-n)), where P is the principal, r is the annual percentage rate divided by 1200, and n is the number of months. For zero interest, EMI = P / n. Total interest = EMI × n − P. Amounts are rounded only for display. Fees and other charges are excluded.

Example: ₹5,00,000 at 10% for 36 months gives ₹16,133.59 monthly EMI and ₹80,809.37 total interest.

## Testing

Run `npm test` to check the calculation and input validation, including zero interest and invalid inputs. Run `npm run build` to create a production build.

The reusable calculator component is in `src/EmiCalculator.jsx`, and the calculation logic is in `src/emi.js`.
