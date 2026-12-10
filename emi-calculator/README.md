# EMI Calculator

React version of the original HTML EMI calculator, with the same styling and behavior. Enter the principal amount in rupees, **monthly** interest rate in percent, and loan tenure in months. Click Calculate to display the monthly EMI. Reset clears all fields and the result. Invalid input displays an alert. Zero-interest loans are supported.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

For Vercel, select Vite, set the root directory to the folder containing `package.json`, and use `dist` as the output directory.
