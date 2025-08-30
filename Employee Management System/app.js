let employees = [
    { id: 1, name: "Vrishaa", position: "Developer", salary: 60000, department: "Engineering", availability: true },
    { id: 2, name: "Priya Sharma", position: "Designer", salary: 50000, department: "Design", availability: true },
    { id: 3, name: "Rahul Verma", position: "HR Manager", salary: 55000, department: "HR", availability: false },
];

let nextId = employees.length ? Math.max(...employees.map(e => e.id)) + 1 : 1;

// DOM elements
const form = document.getElementById('employee-form');
const empId = document.getElementById('empID');   // ✅ corrected (HTML uses empID, not empId)
const nameEl = document.getElementById('name');   // ✅ corrected (your HTML was wrong, fix below)
const positionEl = document.getElementById('position');
const salaryEl = document.getElementById('salary');
const departmentEl = document.getElementById('department');
const availabilityEl = document.getElementById('availability');
const addBtn = document.getElementById('addBtn');
const updateBtn = document.getElementById('updateBtn');

const searchEl = document.getElementById('search');
// const sortEl = document.getElementById('sortSalary'); // ❌ remove if not in HTML
const removeIdEl = document.getElementById('removeID'); // ✅ corrected (HTML uses removeID)
const removeBtn = document.getElementById('removeBtn');

const tableBody = document.querySelector('#employeesTable tbody');
const countEl = document.getElementById('count');
const totalAvailableSalaryEl = document.getElementById('totalAvailableSalary');
const deptReportBody = document.querySelector('#deptReport tbody');

// Utility helpers
const toINR = n => `₹${Number(n).toLocaleString('en-IN')}`;

// Clear form
function clearForm() {
    empId.value = '';
    nameEl.value = '';
    positionEl.value = '';
    salaryEl.value = '';
    departmentEl.value = '';
    availabilityEl.checked = true;
}

// Get data from form
function getFormData() {
    return {
        id: empId.value ? Number(empId.value) : null,
        name: nameEl.value.trim(),
        position: positionEl.value.trim(),
        salary: Number(salaryEl.value),
        department: departmentEl.value.trim(),
        availability: availabilityEl.checked
    };
}

// Add new employee
function addEmployee(data) {
    const { name, position, salary, department, availability } = data;

    const newEmployee = {
        id: nextId++,
        name,
        position,
        salary: Number(salary),
        department,
        availability
    };

    employees.push(newEmployee);
    renderEmployees(); // refresh table
}

// Render employees into the table
function renderEmployees(list = employees) {
    tableBody.innerHTML = ""; // clear existing rows

    list.forEach(emp => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.position}</td>
            <td>${toINR(emp.salary)}</td>
            <td>${emp.department}</td>
            <td>${emp.availability ? "Available ✅" : "Not Available ❌"}</td>
        `;

        tableBody.appendChild(row);
    });

    // Update stats
    countEl.textContent = employees.length;

    const totalSalary = employees
        .filter(e => e.availability)
        .reduce((sum, e) => sum + e.salary, 0);

    totalAvailableSalaryEl.textContent = toINR(totalSalary);

    // Generate department report
    const deptTotals = {};
    employees.forEach(e => {
        deptTotals[e.department] = (deptTotals[e.department] || 0) + e.salary;
    });

    deptReportBody.innerHTML = "";
    for (const [dept, total] of Object.entries(deptTotals)) {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${dept}</td>
            <td>${toINR(total)}</td>
        `;
        deptReportBody.appendChild(row);
    }
}

// Add employee event
form.addEventListener("submit", e => {
    e.preventDefault();
    const data = getFormData();
    addEmployee(data);
    clearForm();
});

// Remove employee event
removeBtn.addEventListener("click", () => {
    const id = Number(removeIdEl.value);
    employees = employees.filter(e => e.id !== id);
    renderEmployees();
});

// Search employee event
searchEl.addEventListener("input", () => {
    const term = searchEl.value.toLowerCase();
    const filtered = employees.filter(e => e.name.toLowerCase().includes(term));
    renderEmployees(filtered);
});

// Initial render
renderEmployees();
