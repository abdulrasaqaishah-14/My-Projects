document.addEventListener('DOMContentLoaded', () => {
    // 1. Set Real-time Date
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').innerText = new Date().toLocaleDateString('en-NG', dateOptions);

    // 2. Sample Data for "Now Playing" logic
    const classes = [
        { name: "Data Structures", start: "08:00", end: "10:00", day: "Wednesday" },
        { name: "Advanced Calculus", start: "08:00", end: "10:00", day: "Monday" }
    ];

    function updateActiveTracker() {
        const now = new Date();
        const currentDay = now.toLocaleDateString('en-US', { weekday: 'long' });
        const currentTime = now.getHours() + ":" + now.getMinutes().toString().padStart(2, '0');

        const active = classes.find(c => c.day === currentDay && currentTime >= c.start && currentTime <= c.end);
        
        const display = document.getElementById('nowPlaying');
        if (active) {
            display.innerText = `${active.name} (${active.start} - ${active.end})`;
            display.classList.replace('text-emerald-600', 'text-indigo-600');
        } else {
            display.innerText = "No active classes";
        }
    }

    // Run on load and every minute
    updateActiveTracker();
    setInterval(updateActiveTracker, 60000);

    // 3. Highlight Current Day Column
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    document.querySelectorAll('.day-column').forEach(col => {
        if (col.getAttribute('data-day') === today) {
            col.querySelector('div').classList.add('text-emerald-600', 'border-emerald-500');
        }
    });
});