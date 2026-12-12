const GradingSystem = {
    // Standard Nigerian 100-point scale
    calculateGrade(total) {
        if (total >= 75) return { label: 'A1', remark: 'Excellent', color: '#059669' };
        if (total >= 70) return { label: 'B2', remark: 'Very Good', color: '#10b981' };
        if (total >= 65) return { label: 'B3', remark: 'Good', color: '#3b82f6' };
        if (total >= 60) return { label: 'C4', remark: 'Credit', color: '#6366f1' };
        if (total >= 55) return { label: 'C5', remark: 'Credit', color: '#8b5cf6' };
        if (total >= 50) return { label: 'C6', remark: 'Credit', color: '#475569' };
        if (total >= 45) return { label: 'D7', remark: 'Pass', color: '#f59e0b' };
        if (total >= 40) return { label: 'E8', remark: 'Pass', color: '#fb923c' };
        return { label: 'F9', remark: 'Fail', color: '#ef4444' };
    },

    // Calculate weighted total (e.g., 40% CA + 60% Exam)
    calculateWeightedTotal(ca, exam) {
        const score = Number(ca) + Number(exam);
        return Math.min(100, Math.max(0, score)); // Ensure it stays between 0-100
    },

    // Calculate Class Average
    calculateAverage(subjects) {
        if (subjects.length === 0) return 0;
        const totalSum = subjects.reduce((acc, sub) => {
            return acc + (Number(sub.ca) + Number(sub.exam));
        }, 0);
        return (totalSum / subjects.length).toFixed(2);
    },

    // Optional: Performance Remark based on average
    getGeneralRemark(average) {
        if (average >= 80) return "An exceptional result. Keep maintaining this standard.";
        if (average >= 60) return "A good performance, but there is room for improvement in specific subjects.";
        if (average >= 45) return "A fair result. More effort is required in the coming term.";
        return "Poor performance. Student requires urgent academic intervention.";
    }
};

// Exporting so app.js can use it
window.GradingSystem = GradingSystem;