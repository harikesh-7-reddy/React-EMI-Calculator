import React, { useState } from 'react';
import { calculateEmi, validate } from './emi.js';

const initial = { amount: '500000', rate: '10', tenure: '36' };
const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 2,
});
const fields = [
  { name: 'amount', label: 'Loan amount (₹)', step: 'any', placeholder: '500000' },
  { name: 'rate', label: 'Annual interest rate (%)', step: 'any', placeholder: '10' },
  { name: 'tenure', label: 'Loan tenure (months)', step: '1', placeholder: '36' },
];

export default function EmiCalculator() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(() => calculateEmi(initial));

  function handleChange(event) {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (Object.keys(errors).length) setErrors(validate(next));
    setResult(null); // Avoid displaying results for previous inputs.
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setResult(Object.keys(nextErrors).length ? null : calculateEmi(values));
  }

  function handleReset() {
    setValues(initial);
    setErrors({});
    setResult(calculateEmi(initial));
  }

  return (
    <main className="calculator">
      <h1>EMI Calculator</h1>
      <form onSubmit={handleSubmit} noValidate>
        {fields.map(field => (
          <div className="field" key={field.name}>
            <label htmlFor={field.name}>{field.label}</label>
            <input id={field.name} name={field.name} type="number"
              inputMode={field.name === 'tenure' ? 'numeric' : 'decimal'}
              step={field.step} placeholder={field.placeholder} required
              value={values[field.name]} onChange={handleChange}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={errors[field.name] ? `${field.name}-error` : undefined} />
            {errors[field.name] && <small className="error" id={`${field.name}-error`} role="alert">{errors[field.name]}</small>}
          </div>
        ))}
        <div className="actions">
          <button type="submit">Calculate EMI</button>
          <button type="button" className="secondary" onClick={handleReset}>Reset</button>
        </div>
      </form>
      <section className="results" aria-live="polite" aria-label="Loan estimate">
        <div><span>Monthly EMI</span><strong>{result ? currency.format(result.emi) : '—'}</strong></div>
        <div><span>Total interest</span><strong>{result ? currency.format(result.totalInterest) : '—'}</strong></div>
      </section>
      <p className="note">Estimate for a fixed-rate loan with monthly payments. Fees and other charges are not included.</p>
    </main>
  );
}
