# Loan EMI Calculator

A simple and responsive Loan EMI Calculator built using **HTML, CSS, and JavaScript**. This project calculates the monthly EMI, total interest payable, and total repayment amount based on the loan details entered by the user.

The application uses vanilla JavaScript without any external libraries or frameworks.

## Features

- Calculate monthly loan EMI.
- Calculate total interest payable.
- Calculate total repayment amount.
- Support for 0% interest rate.
- Input validation for loan amount, interest rate, and tenure.
- Display validation messages for invalid inputs.
- Responsive design for desktop and mobile screens.
- Reset functionality to restore the default values.

## Technologies Used

- **HTML5** – Structure of the application.
- **CSS3** – Styling and responsive layout.
- **JavaScript** – EMI calculation, input validation, and dynamic result display.

## Project Structure

```text
loan-emi-calculator/
│
├── index.html    # Application structure
├── style.css     # Styling and responsive design
├── script.js     # EMI calculation and validation logic
└── README.md     # Project documentation
```

## How to Run the Project

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a web browser.
4. Enter the loan amount, annual interest rate, and loan tenure in months.
5. Click **Calculate EMI** to view the results.

No additional installations, dependencies, or build tools are required.

## EMI Calculation Formula

The calculator uses the reducing-balance EMI formula:

**EMI = P × r × (1 + r)ⁿ / ((1 + r)ⁿ − 1)**

Where:

- **P** = Principal loan amount
- **r** = Monthly interest rate (Annual interest rate / 12 / 100)
- **n** = Loan tenure in months

For a 0% interest rate:

**EMI = Principal Loan Amount / Loan Tenure**

The calculated results are:
- Monthly EMI
- Total Interest = Total Repayment − Principal
- Total Repayment = EMI × Loan Tenure

*Note: The displayed values are estimates. Actual repayment amounts may vary depending on lender charges, rounding rules, and repayment schedules.*

## Input Validation

The application validates the following inputs:

| Input | Validation |
|---|---|
| Loan Amount | Must be a valid positive number |
| Annual Interest Rate | Must be between 0% and 100% |
| Loan Tenure | Must be a whole number between 1 and 600 months |

Invalid inputs display an error message and prevent the calculation.

## QA Test Scenarios

The following scenarios can be used to test the application:

1. Verify EMI calculation with valid loan details.
2. Verify calculation when the interest rate is 0%.
3. Verify validation for an empty loan amount.
4. Verify validation for zero or negative loan amounts.
5. Verify validation for negative interest rates.
6. Verify validation for interest rates above 100%.
7. Verify validation for tenure below 1 month.
8. Verify validation for tenure above 600 months.
9. Verify that decimal values are not accepted for tenure.
10. Verify that total repayment equals EMI multiplied by tenure, subject to rounding.
11. Verify that total interest equals total repayment minus principal.
12. Verify that the reset functionality restores the default values.
13. Verify the application's layout on desktop and mobile screens.

## Author

Developed as a sample project to demonstrate basic frontend development and functional testing concepts.
