// Sample student performance data
const studentData = [
    {
        id: "STU001",
        name: "Emma Johnson",
        gpa: 3.8,
        subjects: {
            cse: 92,
            ece: 88,
            civil: 95,
            mech: 85,
            cse_ai: 94
        },
        semester: "fall2024",
        trend: "up",
        attendance: 95
    },
    {
        id: "STU002",
        name: "Liam Smith",
        gpa: 3.2,
        subjects: {
            cse: 78,
            ece: 82,
            civil: 75,
            mech: 80,
            cse_ai: 85
        },
        semester: "fall2024",
        trend: "stable",
        attendance: 88
    },
    {
        id: "STU003",
        name: "Olivia Brown",
        gpa: 3.9,
        subjects: {
            cse: 96,
            ece: 94,
            civil: 98,
            mech: 92,
            cse_ai: 97
        },
        semester: "fall2024",
        trend: "up",
        attendance: 98
    },
    {
        id: "STU004",
        name: "Noah Davis",
        gpa: 2.7,
        subjects: {
            cse: 65,
            ece: 70,
            civil: 68,
            mech: 72,
            cse_ai: 75
        },
        semester: "fall2024",
        trend: "down",
        attendance: 75
    },
    {
        id: "STU005",
        name: "Ava Wilson",
        gpa: 3.5,
        subjects: {
            cse: 85,
            ece: 88,
            civil: 82,
            mech: 86,
            cse_ai: 90
        },
        semester: "fall2024",
        trend: "up",
        attendance: 92
    },
    {
        id: "STU006",
        name: "Elijah Martinez",
        gpa: 3.1,
        subjects: {
            cse: 75,
            ece: 78,
            civil: 80,
            mech: 77,
            cse_ai: 82
        },
        semester: "fall2024",
        trend: "stable",
        attendance: 85
    },
    {
        id: "STU007",
        name: "Sophia Anderson",
        gpa: 3.7,
        subjects: {
            cse: 90,
            ece: 92,
            civil: 88,
            mech: 89,
            cse_ai: 93
        },
        semester: "fall2024",
        trend: "up",
        attendance: 94
    },
    {
        id: "STU008",
        name: "Mason Taylor",
        gpa: 2.9,
        subjects: {
            cse: 70,
            ece: 75,
            civil: 72,
            mech: 76,
            cse_ai: 78
        },
        semester: "fall2024",
        trend: "down",
        attendance: 80
    },
    {
        id: "STU009",
        name: "Isabella Thomas",
        gpa: 3.6,
        subjects: {
            cse: 88,
            ece: 90,
            civil: 92,
            mech: 87,
            cse_ai: 91
        },
        semester: "fall2024",
        trend: "stable",
        attendance: 93
    },
    {
        id: "STU010",
        name: "William Jackson",
        gpa: 3.3,
        subjects: {
            cse: 82,
            ece: 85,
            civil: 78,
            mech: 83,
            cse_ai: 87
        },
        semester: "fall2024",
        trend: "up",
        attendance: 89
    }
];

// Historical data for trends
const historicalData = {
    fall2023: {
        avgGPA: 3.2,
        passRate: 85,
        gradeDistribution: { A: 25, B: 35, C: 25, D: 10, F: 5 }
    },
    spring2024: {
        avgGPA: 3.3,
        passRate: 87,
        gradeDistribution: { A: 28, B: 37, C: 23, D: 8, F: 4 }
    },
    fall2024: {
        avgGPA: 3.4,
        passRate: 90,
        gradeDistribution: { A: 32, B: 38, C: 20, D: 7, F: 3 }
    }
};

// Chart instances
let gradeDistributionChart, performanceTrendsChart, subjectPerformanceChart;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupEventListeners();
});

function initializeDashboard() {
    updateSummaryCards();
    createGradeDistributionChart();
    createPerformanceTrendsChart();
    createSubjectPerformanceChart();
    populateStudentsTable();
    updateTopPerformers();
}

function updateSummaryCards() {
    const totalStudents = studentData.length;
    const avgGPA = (studentData.reduce((sum, student) => sum + student.gpa, 0) / totalStudents).toFixed(2);
    const passRate = Math.round((studentData.filter(student => student.gpa >= 2.0).length / totalStudents) * 100);
    const atRiskStudents = studentData.filter(student => student.gpa < 2.5).length;

    document.getElementById('totalStudents').textContent = totalStudents;
    document.getElementById('avgGPA').textContent = avgGPA;
    document.getElementById('passRate').textContent = passRate + '%';
    document.getElementById('atRiskStudents').textContent = atRiskStudents;
}

function createGradeDistributionChart() {
    const canvas = document.getElementById('gradeDistributionChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const currentData = historicalData.fall2024.gradeDistribution;
    
    // Destroy existing chart if it exists
    if (gradeDistributionChart) {
        gradeDistributionChart.destroy();
    }
    
    gradeDistributionChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['A (90-100)', 'B (80-89)', 'C (70-79)', 'D (60-69)', 'F (Below 60)'],
            datasets: [{
                data: [currentData.A, currentData.B, currentData.C, currentData.D, currentData.F],
                backgroundColor: [
                    '#10b981',
                    '#3b82f6',
                    '#f59e0b',
                    '#ef4444',
                    '#6b7280'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return context.label + ': ' + context.parsed + ' students (' + percentage + '%)';
                        }
                    }
                }
            }
        }
    });
}

function createPerformanceTrendsChart() {
    const canvas = document.getElementById('performanceTrendsChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Destroy existing chart if it exists
    if (performanceTrendsChart) {
        performanceTrendsChart.destroy();
    }
    
    performanceTrendsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Fall 2023', 'Spring 2024', 'Fall 2024'],
            datasets: [{
                label: 'Average GPA',
                data: [3.2, 3.3, 3.4],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                fill: true
            }, {
                label: 'Pass Rate (%)',
                data: [85, 87, 90],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4,
                fill: true,
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'GPA'
                    },
                    min: 2.5,
                    max: 4.0
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Pass Rate (%)'
                    },
                    min: 80,
                    max: 100,
                    grid: {
                        drawOnChartArea: false
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

function createSubjectPerformanceChart() {
    const canvas = document.getElementById('subjectPerformanceChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Destroy existing chart if it exists
    if (subjectPerformanceChart) {
        subjectPerformanceChart.destroy();
    }
    
    const subjects = ['CSE', 'ECE', 'CIVIL', 'MECH', 'CSE-AI'];
    const avgScores = subjects.map(subject => {
        const subjectKey = subject.toLowerCase().replace('-', '_');
        return studentData.reduce((sum, student) => sum + student.subjects[subjectKey], 0) / studentData.length;
    });
    
    subjectPerformanceChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: subjects,
            datasets: [{
                label: 'Average Score',
                data: avgScores,
                backgroundColor: [
                    '#3b82f6',
                    '#10b981',
                    '#f59e0b',
                    '#ef4444',
                    '#8b5cf6'
                ],
                borderWidth: 0,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Average Score'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Average: ' + context.parsed.y.toFixed(1) + '%';
                        }
                    }
                }
            }
        }
    });
}

function populateStudentsTable(filteredData = studentData) {
    const tbody = document.getElementById('studentsTableBody');
    tbody.innerHTML = '';
    
    filteredData.forEach(student => {
        const row = document.createElement('tr');
        row.className = 'table-hover';
        row.onclick = () => showStudentDetails(student);
        
        const status = getStudentStatus(student.gpa);
        const trendIcon = getTrendIcon(student.trend);
        
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${student.id}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${student.name}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${student.gpa.toFixed(2)}</td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="status-badge status-${status.class}">${status.label}</span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="trend-indicator trend-${student.trend}">
                    ${trendIcon} ${student.trend}
                </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <button onclick="event.stopPropagation(); showStudentDetails(${JSON.stringify(student).replace(/"/g, '&quot;')})" 
                        class="text-blue-600 hover:text-blue-900">
                    <i class="fas fa-eye"></i> View
                </button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

function getStudentStatus(gpa) {
    if (gpa >= 3.7) return { label: 'Excellent', class: 'excellent' };
    if (gpa >= 3.0) return { label: 'Good', class: 'good' };
    if (gpa >= 2.0) return { label: 'Average', class: 'average' };
    return { label: 'Poor', class: 'poor' };
}

function getTrendIcon(trend) {
    switch(trend) {
        case 'up': return '<i class="fas fa-arrow-up"></i>';
        case 'down': return '<i class="fas fa-arrow-down"></i>';
        default: return '<i class="fas fa-minus"></i>';
    }
}

function updateTopPerformers() {
    const topStudents = [...studentData]
        .sort((a, b) => b.gpa - a.gpa)
        .slice(0, 5);
    
    const container = document.getElementById('topPerformersList');
    container.innerHTML = '';
    
    topStudents.forEach((student, index) => {
        const studentDiv = document.createElement('div');
        studentDiv.className = 'flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer';
        studentDiv.onclick = () => showStudentDetails(student);
        
        studentDiv.innerHTML = `
            <div class="flex items-center">
                <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <span class="text-xs font-semibold text-blue-600">${index + 1}</span>
                </div>
                <div>
                    <p class="text-sm font-medium text-gray-900">${student.name}</p>
                    <p class="text-xs text-gray-500">${student.id}</p>
                </div>
            </div>
            <div class="text-right">
                <p class="text-sm font-semibold text-gray-900">${student.gpa.toFixed(2)}</p>
                <p class="text-xs text-gray-500">GPA</p>
            </div>
        `;
        
        container.appendChild(studentDiv);
    });
}

function showStudentDetails(student) {
    const modal = document.getElementById('studentModal');
    const content = document.getElementById('studentModalContent');
    
    const subjects = Object.entries(student.subjects).map(([subject, score]) => `
        <div class="flex justify-between items-center py-2 border-b border-gray-100">
            <span class="text-sm text-gray-600">${subject.toUpperCase().replace('_', '-')}</span>
            <div class="flex items-center">
                <div class="w-24 bg-gray-200 rounded-full h-2 mr-3">
                    <div class="bg-blue-600 h-2 rounded-full" style="width: ${score}%"></div>
                </div>
                <span class="text-sm font-medium text-gray-900 w-12 text-right">${score}%</span>
            </div>
        </div>
    `).join('');
    
    content.innerHTML = `
        <div class="space-y-4">
            <div class="flex justify-between items-start">
                <div>
                    <h4 class="text-lg font-semibold text-gray-900">${student.name}</h4>
                    <p class="text-sm text-gray-500">ID: ${student.id}</p>
                </div>
                <span class="status-badge status-${getStudentStatus(student.gpa).class}">
                    ${getStudentStatus(student.gpa).label}
                </span>
            </div>
            
            <div class="grid grid-cols-2 gap-4">
                <div class="bg-gray-50 p-3 rounded-lg">
                    <p class="text-sm text-gray-600">Current GPA</p>
                    <p class="text-xl font-semibold text-gray-900">${student.gpa.toFixed(2)}</p>
                </div>
                <div class="bg-gray-50 p-3 rounded-lg">
                    <p class="text-sm text-gray-600">Attendance</p>
                    <p class="text-xl font-semibold text-gray-900">${student.attendance}%</p>
                </div>
            </div>
            
            <div>
                <h5 class="text-sm font-semibold text-gray-900 mb-3">Subject Performance</h5>
                ${subjects}
            </div>
            
            <div class="flex justify-between items-center pt-4 border-t border-gray-200">
                <div class="flex items-center">
                    <span class="trend-indicator trend-${student.trend}">
                        ${getTrendIcon(student.trend)} Performance Trend: ${student.trend}
                    </span>
                </div>
                <button onclick="closeStudentModal()" class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm">
                    Close
                </button>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    modal.classList.add('modal-enter');
}

function closeStudentModal() {
    const modal = document.getElementById('studentModal');
    modal.classList.add('hidden');
}

function setupEventListeners() {
    // Search functionality
    document.getElementById('searchInput').addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = studentData.filter(student => 
            student.name.toLowerCase().includes(searchTerm) ||
            student.id.toLowerCase().includes(searchTerm)
        );
        populateStudentsTable(filtered);
    });
    
    // Subject filter
    document.getElementById('subjectFilter').addEventListener('change', function(e) {
        if (e.target.value === 'all') {
            populateStudentsTable();
        } else {
            const filtered = studentData.filter(student => 
                student.subjects[e.target.value] !== undefined
            );
            populateStudentsTable(filtered);
        }
    });
    
    // Semester filter
    document.getElementById('semesterFilter').addEventListener('change', function(e) {
        // In a real application, this would filter data by semester
        // For demo purposes, we'll just show a message
        if (e.target.value !== 'all') {
            console.log('Filtering by semester:', e.target.value);
        }
    });
    
    // Export button
    document.getElementById('exportBtn').addEventListener('click', function() {
        exportReport();
    });
    
    // Close modal on outside click
    document.getElementById('studentModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeStudentModal();
        }
    });
}

function exportReport() {
    // Create CSV content
    const headers = ['Student ID', 'Name', 'GPA', 'Status', 'CSE', 'ECE', 'CIVIL', 'MECH', 'CSE-AI'];
    const rows = studentData.map(student => [
        student.id,
        student.name,
        student.gpa.toFixed(2),
        getStudentStatus(student.gpa).label,
        student.subjects.cse,
        student.subjects.ece,
        student.subjects.civil,
        student.subjects.mech,
        student.subjects.cse_ai
    ]);
    
    let csvContent = headers.join(',') + '\n';
    rows.forEach(row => {
        csvContent += row.join(',') + '\n';
    });
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'student_performance_report.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}
