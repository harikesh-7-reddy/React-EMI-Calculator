export function validate({ amount, rate, tenure }) {
  const errors = {};
  const present = value => String(value ?? '').trim() !== '';
  const valid = value => present(value) && Number.isFinite(Number(value));
  if (!valid(amount) || Number(amount) <= 0 || Number(amount) > 1e9) {
    errors.amount = 'Enter an amount between ₹0.01 and ₹1,00,00,00,000.';
  } else if (Number(amount) < 0.01) {
    errors.amount = 'Enter at least ₹0.01.';
  }
  if (!valid(rate) || Number(rate) < 0 || Number(rate) > 100) {
    errors.rate = 'Enter an annual interest rate from 0 to 100%.';
  }
  if (!valid(tenure) || !Number.isInteger(Number(tenure)) || Number(tenure) < 1 || Number(tenure) > 600) {
    errors.tenure = 'Enter a whole number from 1 to 600 months.';
  }
  return errors;
}

export function calculateEmi(values) {
  if (Object.keys(validate(values)).length) throw new Error('Invalid loan details');
  const principal = Number(values.amount);
  const monthlyRate = Number(values.rate) / 1200;
  const months = Number(values.tenure);
  // expm1/log1p prevent loss of precision for very small interest rates.
  const emi = monthlyRate === 0 ? principal / months
    : principal * monthlyRate / -Math.expm1(-months * Math.log1p(monthlyRate));
  const totalInterest = Math.max(0, emi * months - principal);
  return { emi, totalInterest };
}
