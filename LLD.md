# Low-Level Design (LLD)

# User Payout Management System

## 1. Overview

The User Payout Management System manages affiliate sales and user payouts.

The system supports:

- Sale creation
- Advance payout (10%)
- Sale reconciliation
- Withdrawal requests
- Failed payout recovery

---

# 2. System Architecture

```
Client
   │
   ▼
Express Routes
   │
   ▼
Controllers
   │
   ▼
Services (Business Logic)
   │
   ▼
MySQL Database
```

---

# 3. Database Schema

## Users

| Field                | Type    |
| -------------------- | ------- |
| id                   | INT     |
| username             | VARCHAR |
| withdrawable_balance | DECIMAL |

---

## Sales

| Field          | Type      |
| -------------- | --------- |
| id             | INT       |
| user_id        | INT       |
| brand          | VARCHAR   |
| earning        | DECIMAL   |
| status         | ENUM      |
| advance_paid   | BOOLEAN   |
| advance_amount | DECIMAL   |
| created_at     | TIMESTAMP |

---

## Withdrawals

| Field        | Type      |
| ------------ | --------- |
| id           | INT       |
| user_id      | INT       |
| amount       | DECIMAL   |
| status       | ENUM      |
| requested_at | TIMESTAMP |
| processed_at | TIMESTAMP |

---

# 4. Relationships

Users (1) ---------- (M) Sales

Users (1) ---------- (M) Withdrawals

---

# 5. Business Rules

## Advance Payout

- Pending sales receive 10% advance.
- Advance is paid only once.

---

## Approved Sale

Remaining payout

Final Payout = Earnings − Advance Paid

Example

Earnings = ₹500

Advance = ₹50

Remaining = ₹450

---

## Rejected Sale

Advance amount is deducted.

Example

Advance = ₹50

Adjustment = −₹50

---

## Withdrawal

A user can withdraw only once every 24 hours.

---

## Failed Withdrawal

If withdrawal fails:

- Refund amount
- Update withdrawal status

---

# 6. API Design

## Sales

POST /sales

Create Sale

---

GET /sales

Get All Sales

---

POST /sales/advance

Process Advance Payout

---

POST /sales/:id/approve

Approve Sale

---

POST /sales/:id/reject

Reject Sale

---

## Withdrawals

POST /withdrawals

Create Withdrawal

---

POST /withdrawals/:id/fail

Refund Failed Withdrawal

---

# 7. Folder Structure

```
config/

controllers/

routes/

services/

app.js
```

---

# 8. Design Decisions

- Express.js used for REST APIs.
- MySQL stores transactional data.
- Services contain business logic.
- Controllers handle HTTP requests.
- Routes map endpoints.
- Database transactions ensure consistency during financial operations.

---

# 9. Trade-offs

Advantages

- Simple architecture
- Easy to maintain
- Clear separation of concerns
- Transaction-safe financial operations

Limitations

- No authentication
- No authorization
- Manual advance payout trigger (can be automated with Cron)
- No notification system

---

# 10. Future Improvements

- JWT Authentication
- Role-based Access Control
- Scheduled advance payout using node-cron
- Docker support
- Unit Testing
- API Documentation (Swagger)
- Logging and Monitoring
