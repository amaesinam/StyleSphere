// Simple quiz logic - computes a personality type from radio answers
function submitQuiz() {
    const q1 = document.querySelector('input[name="q1"]:checked')?.value;
    const q2 = document.querySelector('input[name="q2"]:checked')?.value;
    const q3 = document.querySelector('input[name="q3"]:checked')?.value;

    if (!q1 || !q2 || !q3) return;

    // naive scoring to pick a personality label
    const choices = [q1, q2, q3];
    const counts = {};
    choices.forEach(c => counts[c] = (counts[c] || 0) + 1);
    let personality = Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0];

    // fallback if no clear winner
    if (!personality) personality = q1;

    document.getElementById('quizResult').innerText = `Your style personality: ${personality}`;
    try { localStorage.setItem('personality', personality); }
    catch (e) { console.warn('Could not save quiz result', e); }
}
