# Technical Documentation

## 1. System Architecture
The project follows a **Client-Server Architecture**. The Frontend (Client) communicates with the Backend (Node/Express) using REST APIs. Data is stored persistently in MongoDB.



[Image of Client-Server Architecture]


## 2. Core Logic: The Queue (DSA)
This project is a practical implementation of the **Queue Data Structure (FIFO)**.
- **Enqueue:** When the doctor/receptionist clicks "Add Patient", a new entry is incremented in the database.
- **Dequeue:** When "Call Next" is clicked, the current waiter count decreases, and the serving token increases.

## 3. Calculation Formula
Wait time is estimated using a linear algorithm:
- `Wait Time = (Patients Ahead) × (Average Time per Patient)`
- Default Average Time: **10 Minutes** per patient.

## 4. API Endpoints
- `GET /api/status`: Fetches the current serving token and total waiters.
- `POST /api/queue/add`: Increments the patient count.
- `POST /api/queue/next`: Moves the queue forward.
- `POST /api/queue/reset`: Clears the daily data.

## 5. Scalability & Stability
- **No-Crash Polling:** Used `setInterval` with error handling to ensure the UI remains active even if the server is temporarily down.
- **Database Atomicity:** Used MongoDB's `$inc` operator to prevent race conditions during simultaneous updates.