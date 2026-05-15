#  Clinic Wait-Time Tracker (Live Queue System)

A real-time web application to manage patient queues in local clinics. It provides patients with live wait-time updates via a simple QR code scan, eliminating the need for app downloads.

## ✨ Key Features
- **Real-Time Polling:** Dashboard updates every 5 seconds without refreshing the page.
- **Estimated Time Logic:** Dynamically calculates wait time based on the number of patients ahead.
- **Role-Based Access:** Separate dashboards for Patients and Doctors/Receptionists.
- **Crash-Proof Backend:** Uses MongoDB atomic operations to ensure queue data is never lost or corrupted.

## 🛠️ Tech Stack
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Logic:** FIFO (First-In-First-Out) Queue Data Structure.

## 🚀 Setup & Installation
1. Clone the repo: `git clone <your-repo-link>`
2. Install dependencies: `npm install`
3. Add your `MONGO_URI` in the `.env` file.
4. Start the app: `npm start`

## 👨‍💻 Developed By
**Raghav** - B.Tech Student