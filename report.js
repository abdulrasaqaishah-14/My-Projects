const subjectInputs = document.getElementById('subjectInputs');
const reportTableBody = document.getElementById('reportTableBody');

let subjects = [
    { name: 'Mathematics', ca: 0, exam: 0 },
    { name: 'English Language', ca: 0, exam: 0 }
];

// Calculate Grade based on Nigerian standard
function getGrade(total) {
    if (total >= 75) return { label: 'A1', color: 'text-emerald-600' };
    if (total >= 70) return { label: 'B2', color: 'text-emerald-500' };
    if (total >= 65) return { label: 'B3', color: 'text-blue-500' };
    if (total >= 50) return { label: 'C', color: 'text-slate-700' };
    if (total >= 40) return { label: 'P', color: 'text-orange-500' };
    return { label: 'F9', color: 'text-red-500' };
}

function updateUI() {
    // Update Header Info
    document.getElementById('outName').innerText = document.getElementById('inName').value || '---';
    document.getElementById('outClass').innerText = document.getElementById('inClass').value || '---';

    // Update Table and Calculations
    reportTableBody.innerHTML = '';
    let totalScore = 0;

    subjects.forEach((sub, index) => {
        const total = Number(sub.ca) + Number(sub.exam);
        totalScore += total;
        const grade = getGrade(total);

        reportTableBody.innerHTML += `
            <tr class="border-b border-slate-100 group">
                <td class="py-4 font-bold text-slate-800">${sub.name}</td>
                <td class="py-4 text-slate-500">${sub.ca}</td>
                <td class="py-4 text-slate-500">${sub.exam}</td>
                <td class="py-4 font-black text-slate-900">${total}</td>
                <td class="py-4 font-black ${grade.color}">${grade.label}</td>
            </tr>
        `;
    });

    const avg = subjects.length > 0 ? (totalScore / subjects.length).toFixed(1) : 0;
    document.getElementById('outAverage').innerText = `${avg}%`;
}

// Initial Render of Inputs
function renderInputs() {
    subjectInputs.innerHTML = '';
    subjects.forEach((sub, i) => {
        subjectInputs.innerHTML += `
            <div class="grid grid-cols-4 gap-2 items-center">
                <input type="text" value="${sub.name}" oninput="subjects[${i}].name=this.value; updateUI()" class="col-span-2 p-2 bg-slate-50 border rounded-lg text-xs font-bold">
                <input type="number" value="${sub.ca}" oninput="subjects[${i}].ca=this.value; updateUI()" class="p-2 bg-slate-50 border rounded-lg text-xs" placeholder="CA">
                <input type="number" value="${sub.exam}" oninput="subjects[${i}].exam=this.value; updateUI()" class="p-2 bg-slate-50 border rounded-lg text-xs" placeholder="Exam">
            </div>
        `;
    });
}

document.getElementById('addSubject').onclick = () => {
    subjects.push({ name: 'New Subject', ca: 0, exam: 0 });
    renderInputs();
    updateUI();
};

document.getElementById('downloadPDF').onclick = () => {
    const element = document.getElementById('reportCard');
    html2pdf().from(element).save('Student_Report_Card.pdf');
};

// Listen for top info changes
['inName', 'inClass', 'inTerm'].forEach(id => {
    document.getElementById(id).addEventListener('input', updateUI);
});

renderInputs();
updateUI();