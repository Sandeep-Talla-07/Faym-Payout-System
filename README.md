# Faym User Payout Management System

## Overview

This project is a backend system developed for the Faym SDE Intern Assignment.

It manages affiliate sales, advance payouts, final reconciliation, withdrawals, and failed payout recovery.

---

## Tech Stack

- Node.js
- Express.js
- MySQL
- mysql2
- dotenv
- CORS

---

## Features

### Sales

- Create Sale
- Get All Sales
- Process 10% Advance Payout
- Approve Sale
- Reject Sale

### Withdrawals

- Create Withdrawal
- One Withdrawal per 24 Hours
- Failed Withdrawal Recovery

---

## Project Structure

```
project
│
├── config
│   └── db.js
│
├── controllers
│   ├── saleController.js
│   └── withdrawalController.js
│
├── routes
│   ├── saleRoutes.js
│   └── withdrawalRoutes.js
│
├── services
│   ├── saleService.js
│   └── withdrawalService.js
│
├── app.js
├── package.json
└── README.md
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

Create a .env file

```
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=faym_payout_system
```

Run the server

```bash
npm start
```

or

```bash
npm run dev
```

---

## API Endpoints

### Sales

POST /sales

GET /sales

POST /sales/advance

POST /sales/:id/approve

POST /sales/:id/reject

---

### Withdrawals

POST /withdrawals

POST /withdrawals/:id/fail

---

## Business Rules

- Every pending sale receives a 10% advance payout.
- Advance payout is processed only once.
- Approved sales receive the remaining payout.
- Rejected sales deduct the advance already paid.
- Users can withdraw only once every 24 hours.
- Failed withdrawals refund the amount to the user's balance.

---

## Database Tables

- users
- sales
- withdrawals

---

## Future Improvements

- Authentication
- Admin APIs
- Cron Job for automatic advance payout
- Docker support
- Unit Testing

---

## Author

Sandeep
