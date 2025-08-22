let countdownInterval;
let endDate, startDate, totalDuration;

function startCountdown() {
 // Clear running timer
        clearInterval(countdownInterval);

            const input = document.getElementById("userDateTime").value;
            if (!input) {
                alert("Please select a date and time!");
                return;
            }

        startDate = new Date(); // Now
        endDate = new Date(input);

            if (endDate <= startDate) {
                alert("Selected time is in the past! Choose a future time.");
                return;
            }

        totalDuration = endDate - startDate;

            updateTimer(); // Update immediately
            countdownInterval = setInterval(updateTimer, 1000);
        }
 function updateTimer() {
            if (!endDate) return;

            const now = new Date();
            const distance = endDate - now;

            if (distance <= 0) {
              document.getElementById("days").textContent = "00";
              document.getElementById("hours").textContent = "00";
              document.getElementById("minutes").textContent = "00";
              document.getElementById("seconds").textContent = "00";
              document.getElementById('progress-bar').style.width = "0%";
            clearInterval(countdownInterval);
          return;
        }

           const days = Math.floor(distance / (1000 * 60 * 60 * 24));
           const hrs = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
           const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
           const secs = Math.floor((distance % (1000 * 60)) / 1000);

           document.getElementById("days").textContent = String(days).padStart(2, '0');
           document.getElementById("hours").textContent = String(hrs).padStart(2, '0');
           document.getElementById("minutes").textContent = String(mins).padStart(2, '0');
           document.getElementById("seconds").textContent = String(secs).padStart(2, '0');

   // Calculate progress (remaining / total)
            let progress = (distance / totalDuration) * 100;
           if (progress < 0) progress = 100; 
           if (progress > 100) progress = 100;
           document.getElementById('progress-bar').style.width = progress + '%';
}