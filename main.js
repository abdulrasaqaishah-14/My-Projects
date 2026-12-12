// Select Input Elements
const inputName = document.getElementById('inputName');
const inputRole = document.getElementById('inputRole');
const inputID = document.getElementById('inputID');
const inputPhoto = document.getElementById('inputPhoto');

// Select Display Elements
const displayName = document.getElementById('displayName');
const displayRole = document.getElementById('displayRole');
const displayID = document.getElementById('displayID');
const displayPhoto = document.getElementById('displayPhoto');
const downloadBtn = document.getElementById('downloadBtn');

// 1. Real-time Text Updates
inputName.addEventListener('input', (e) => displayName.innerText = e.target.value || 'Your Name');
inputRole.addEventListener('input', (e) => displayRole.innerText = e.target.value || 'Designation');
inputID.addEventListener('input', (e) => displayID.innerText = e.target.value || '#000000');

// 2. Photo Upload Preview
inputPhoto.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            displayPhoto.setAttribute('src', e.target.result);
        }
        reader.readAsDataURL(file);
    }
});

// 3. Download Functionality
downloadBtn.addEventListener('click', () => {
    const card = document.getElementById('idCard');
    
    // Using html2canvas to convert the DOM element to a PNG
    html2canvas(card, {
        scale: 2, // Higher quality
        backgroundColor: null,
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = `${displayName.innerText}_ID_Card.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
});