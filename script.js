// AI Summarizer Interaction
const aiBtn = document.getElementById('ai-btn');
const aiOutput = document.getElementById('ai-output');
const summaryList = document.getElementById('summary-points');


if (aiBtn) {
    aiBtn.addEventListener('click', () => {
        const input = document.getElementById('ai-input').value;
        if (!input) return alert("Please paste a notice first!");

        aiBtn.innerText = "Gemini AI is thinking...";
        
        setTimeout(() => {
            aiBtn.innerText = "Summarize with AI";
            aiOutput.style.display = "block";
            
            const results = [
                "Submission deadline set for Jan 15th.",
                "Physical presence required in Room 302.",
                "Late entries will not be accepted."
            ];
            
            summaryList.innerHTML = "";
            results.forEach(text => {
                let li = document.createElement('li');
                li.innerHTML = "✅ " + text;
                summaryList.appendChild(li);
            });
        }, 1500);
    });
}

// Click to mark dates on calendar
document.querySelectorAll('.day').forEach(day => {
    day.addEventListener('click', function() {
        if(!this.classList.contains('empty')) {
            this.style.background = "#ff4757";
            this.style.color = "white";
        }
    });
});