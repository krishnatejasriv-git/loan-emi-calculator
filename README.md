# Loan EMI Calculator

A small, responsive loan EMI calculator built with **HTML, CSS and vanilla JavaScript**. React was optional in the task, so this implementation uses plain JavaScript to keep the component lightweight and easy to test.

## Run locally
1. Download or clone this project.
2. Open `index.html` in a modern browser.
3. Enter the loan amount, annual interest rate and tenure in months.
4. Select **Calculate EMI** to see the monthly EMI, total interest and total repayment.

No build tools or dependencies are required.

## Calculation
For a monthly reducing-balance loan:

- Monthly rate `r = annual interest rate / 12 / 100`
- `EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`
- `P` is the principal and `n` is the tenure in months.
- At 0% interest, EMI is `P / n`.

The figures are estimates. Lender fees, rounding rules and repayment schedules may change the final amount.

## Validation
- Loan amount: required, numeric, from ₹1 to ₹1,000,000,000.
- Annual interest rate: required, numeric, from 0% to 100%.
- Tenure: required, whole number from 1 to 600 months.
- Invalid fields show an inline message and prevent calculation.

## QA test ideas
1. Valid default values calculate and display all four result values.
2. Empty each field individually and verify its required-field message.
3. Enter zero/negative/out-of-range amount and verify validation.
4. Enter a negative or greater-than-100 interest rate and verify validation.
5. Enter tenure as 0, 601, or a decimal and verify validation.
6. Enter 0% interest and verify EMI equals principal divided by months.
7. Verify total repayment equals EMI × tenure (subject to displayed rounding), and total interest equals total repayment minus principal.
8. Reset the form and verify the sample values and outputs return.
9. Verify layout and keyboard focus on desktop and mobile-sized screens.

## Project structure
- `index.html` — markup, styling and calculator logic.
- `README.md` — setup, formula, validation and QA scenarios.
