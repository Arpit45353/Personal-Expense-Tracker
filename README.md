# Personal Expense Tracker

## Project Description

Personal Expense Tracker is a simple web application that helps users manage their daily income and expenses. It automatically calculates total income, total expenses and the remaining balance. This project is designed for second-year college students.

## Objectives

- Track daily financial transactions.
- Calculate the remaining balance automatically.
- Improve personal money management.
- Practice HTML, CSS, JavaScript and browser-based data storage.

## Features

- Add income and expense transactions.
- Enter transaction description, amount, category and date.
- Display total income, expenses and remaining balance.
- Support Indian currency (₹).
- View transaction history.
- Filter transactions by income or expense.
- Delete unwanted transactions.
- Automatically save data using LocalStorage.
- Responsive and user-friendly interface.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Webpage structure |
| CSS | Styling and responsive layout |
| JavaScript | Calculations and transaction management |
| LocalStorage | Store transactions in the browser |

## Project Structure

```
expense-tracker/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run

1. Download and extract the project ZIP file.
2. Open the expense-tracker folder.
3. Open the folder in Visual Studio Code.
4. Open `index.html` in a browser or use Live Server.
5. Start using the application.

No additional installation or internet connection is required.

## How to Use

1. Enter the transaction description and amount.
2. Select Income or Expense.
3. Select the category and date.
4. Click the Add Transaction button.
5. View the updated balance and transaction history.
6. Use the filter or delete button as required.

## Sample Output

| Transaction | Type | Amount |
|---|---|---:|
| Salary | Income | ₹10,000 |
| Food | Expense | ₹500 |
| Travel | Expense | ₹1,000 |

**Total Income:** ₹10,000

**Total Expenses:** ₹1,500

**Remaining Balance:** ₹8,500

## Formula

```
Balance = Total Income - Total Expenses
```

## Limitations

- This is a frontend-only project.
- User authentication is not available.
- No external database is connected.
- Data may be lost if browser storage is cleared.

## Future Enhancements

- User login and registration.
- Monthly expense charts.
- Budget planning and alerts.
- Dark mode.
- Export transactions to CSV or PDF.
- Database integration.

## Conclusion

The Personal Expense Tracker demonstrates fundamental web development concepts using HTML, CSS and JavaScript. It provides a simple and effective way to manage personal finances while improving practical programming skills.
