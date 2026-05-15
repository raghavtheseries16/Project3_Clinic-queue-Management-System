const TIME_PER_PATIENT = 10; 

async function fetchQueueStatus() {
    try {
        const response = await fetch('/api/status');
        
        if (!response.ok) throw new Error("Server Error");

        const data = await response.json();
        updateUI(data);
    } catch (error) {
        console.error("Fetch Error:", error);
        document.getElementById('status-text').innerText = "Connecting to server...";
        document.getElementById('status-bar').style.background = "#6c757d"; 
    }
}

function updateUI(data) {
    // --- 1. Management Console (Doctor Desk) Logic ---
    if (document.getElementById('admin-token')) {
        document.getElementById('admin-token').innerText = data.servingToken || "--";
        document.getElementById('admin-count').innerText = data.currentWaiters !== undefined ? data.currentWaiters : "0";
    }

    // --- 2. Patient view
    if (document.getElementById('current-token')) {
        document.getElementById('current-token').innerText = data.servingToken || "--";
    }
    if (document.getElementById('remaining-count')) {
        document.getElementById('remaining-count').innerText = data.currentWaiters !== undefined ? data.currentWaiters : "0";
    }

    // --- 3. Common Elements (Wait Time & Status) ---
    const waitTimeEl = document.getElementById('wait-time');
    if (waitTimeEl) {
        const waiters = data.currentWaiters|| 0;
        const totalWait = waiters * TIME_PER_PATIENT;
        waitTimeEl.innerText = `${totalWait} Mins`;
    }

    const statusBar = document.getElementById('status-bar');
    const statusText = document.getElementById('status-text');

    
    
    if(statusBar && statusText){
        if (data.currentWaiters > 5) {
            statusText.innerText = "High Rush - Expect Delay";
            statusBar.style.background = "#dc3545"; 
        } else if (data.currentWaiters === 0) {
            statusText.innerText = "Available - Walk in Now";
            statusBar.style.background = "#28a745"; 
        } else {
            statusText.innerText = "Normal Queue - Moving Fast";
            statusBar.style.background = "#28a745"; 
        }
    }
}
     

// 4. Function: Owner Control (Add/Next/Reset)
async function updateQueue(action) {
    try {
        const response = await fetch(`/api/queue/${action}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });

        if (response.ok) {
            fetchQueueStatus(); // Update UI immediately after action
        } else {
            alert("Failed to update queue. Try again.");
        }
    } catch (error) {
        alert("Check your internet connection!");
    }
}

// 5. Initialize: App start hone par kya ho
document.addEventListener('DOMContentLoaded', () => {
    // Turant data fetch karo
    fetchQueueStatus();

    // any 5 second  auto-update (No page refresh needed)
    setInterval(fetchQueueStatus, 5000);

    // Current Date display 
    if(document.getElementById('date-time')) {
        const now = new Date();
        document.getElementById('date-time').innerText = now.toDateString();
    }
});