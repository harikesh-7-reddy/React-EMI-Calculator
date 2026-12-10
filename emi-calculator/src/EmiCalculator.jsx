import React, { useState } from 'react';

export default function EmiCalculator() {
    const [principal, setPrincipal] = useState('');
    const [rate, setRate] = useState('');
    const [tenure, setTenure] = useState('');
    const [monthlyemi, setMonthlyemi] = useState('₹ 0');

    function calculate() {
        let emi = 0;
        let P = principal;
        let R = rate;
        let N = tenure;

        if (P === '' || R === '' || N === '') {
            clearResult();
            alert('Please fill all the fields');
            return;
        }

        P = Number(P);
        R = Number(R);
        N = Number(N);

        if (!Number.isFinite(P) ||
            !Number.isFinite(R) ||
            !Number.isFinite(N) ||
            P <= 0 || R < 0 || N <= 0 ||
            !Number.isInteger(N)) {
            clearResult();
            alert('Please enter valid loan details');
            return;
        }

        R = R / 100;

        if (R === 0) {
            emi = P / N;
        } else {
            emi = P * (R / -Math.expm1(-N * Math.log1p(R)));
        }

        if (!Number.isFinite(emi) || emi <= 0) {
            clearResult();
            alert('Please enter valid loan details');
            return;
        }

        setMonthlyemi('₹' + emi.toFixed(2));
    }

    function clearResult() {
        setMonthlyemi('₹ 0');
    }

    function reset() {
        setPrincipal('');
        setRate('');
        setTenure('');
        setMonthlyemi('₹ 0');
    }

    return (
        <div className="container">
            <h1>EMI Calculator</h1>

            <div className="inputs">
                <h3>Principal amount ₹</h3>
                <input id="P" type="number" value={principal}
                    onChange={(e) => {
                        setPrincipal(e.target.value);
                        clearResult();
                    }} />

                <h3>Monthly interest rate in %</h3>
                <input id="R" type="number" value={rate}
                    onChange={(e) => {
                        setRate(e.target.value);
                        clearResult();
                    }} />

                <h3>Loan tenure in months</h3>
                <input id="N" type="number" value={tenure}
                    onChange={(e) => {
                        setTenure(e.target.value);
                        clearResult();
                    }} />
            </div>

            <br />

            <button className="calculate" onClick={calculate}>Calculate</button>{' '}
            <button className="reset" onClick={reset}>Reset</button>

            <h3>Monthly EMI</h3>
            <p id="monthlyemi">{monthlyemi}</p>
        </div>
    );
}
