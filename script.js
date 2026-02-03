let students = [
    { name: "Rahul", marks: 80 },
    { name: "Aman", marks: 70 },
    { name: "Neha", marks: 90 },
    { name: "Priya", marks: 85 }
];

let group = [];

function loadStudents(list = students) {
    let table = document.getElementById("studentList");
    table.innerHTML = "";

    list.forEach((s, index) => {
        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${s.name}</td>
            <td>${s.marks}</td>
            <td><button onclick="addToGroup(${index})">Add</button></td>
        `;

        table.appendChild(row);
    });
}

function addToGroup(index) {
    group.push(students[index]);
    updateGroup();
}

function updateGroup() {
    let table = document.getElementById("groupList");
    table.innerHTML = "";

    let totalMarks = 0;

    group.forEach(s => {
        let row = document.createElement("tr");
        row.innerHTML = `<td>${s.name}</td><td>${s.marks}</td>`;
        table.appendChild(row);
        totalMarks += s.marks;
    });

    document.getElementById("total").innerText = group.length;

    let avg = group.length === 0 ? 0 : totalMarks / group.length;
    document.getElementById("average").innerText = avg.toFixed(2);
}

function searchStudent() {
    let input = document.getElementById("search").value.toLowerCase();
    let filtered = students.filter(s =>
        s.name.toLowerCase().includes(input)
    );
    loadStudents(filtered);
}

loadStudents();
