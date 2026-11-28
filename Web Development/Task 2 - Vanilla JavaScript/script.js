
/* ==========================================
   TASKFLOW - INTERACTIVE DASHBOARD
   TEN Web Development - Day 1 Task 2
   Vanilla JavaScript
========================================== */

// 1. Sample Task Data
const tasks = [
    {
        name: "Build responsive homepage",
        category: "Development",
        dueDate: "2026-12-02",
        priority: "High",
        status: "In Progress"
    },
    {
        name: "Design dashboard interface",
        category: "Design",
        dueDate: "2026-12-04",
        priority: "Medium",
        status: "Completed"
    },
    {
        name: "Research user requirements",
        category: "Research",
        dueDate: "2026-12-06",
        priority: "Low",
        status: "Pending"
    },
    {
        name: "Test login functionality",
        category: "Testing",
        dueDate: "2026-12-03",
        priority: "High",
        status: "In Progress"
    },
    {
        name: "Create API integration",
        category: "Development",
        dueDate: "2026-12-08",
        priority: "High",
        status: "Pending"
    },
    {
        name: "Prepare color palette",
        category: "Design",
        dueDate: "2026-12-01",
        priority: "Low",
        status: "Completed"
    },
    {
        name: "Analyze competitor websites",
        category: "Research",
        dueDate: "2026-12-05",
        priority: "Medium",
        status: "Completed"
    },
    {
        name: "Fix navigation bug",
        category: "Testing",
        dueDate: "2026-12-07",
        priority: "High",
        status: "Pending"
    },
    {
        name: "Develop contact form",
        category: "Development",
        dueDate: "2026-12-09",
        priority: "Medium",
        status: "In Progress"
    },
    {
        name: "Test mobile layout",
        category: "Testing",
        dueDate: "2026-12-10",
        priority: "Low",
        status: "Completed"
    }
];

// 2. Get HTML Elements
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusFilter = document.getElementById("statusFilter");
const resetButton = document.getElementById("resetFilters");

const taskTableBody = document.getElementById("taskTableBody");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const progressTasks = document.getElementById("progressTasks");
const pendingTasks = document.getElementById("pendingTasks");

const currentDate = document.getElementById("currentDate");

// 3. Display Current Date
currentDate.textContent = new Date().toLocaleDateString(
    "en-IN",
    {
        day: "numeric",
        month: "short",
        year: "numeric"
    }
);

// 4. Apply Filters
function getFilteredTasks() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedStatus = statusFilter.value;

    return tasks.filter(function(task) {

        const matchesSearch = task.name
            .toLowerCase()
            .includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            task.category === selectedCategory;

        const matchesStatus =
            selectedStatus === "all" ||
            task.status === selectedStatus;

        return matchesSearch &&
               matchesCategory &&
               matchesStatus;
    });
}

// 5. Create Task Table Rows
function renderTasks(filteredTasks) {

    taskTableBody.replaceChildren();

    filteredTasks.forEach(function(task) {

        const row = document.createElement("tr");

        const taskCell = document.createElement("td");
        taskCell.className = "task-name";
        taskCell.textContent = task.name;

        const categoryCell = document.createElement("td");
        categoryCell.className = "category-label";
        categoryCell.textContent = task.category;

        const dateCell = document.createElement("td");
        dateCell.textContent = new Date(
            task.dueDate + "T00:00:00"
        ).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

        const priorityCell = document.createElement("td");
        const priorityBadge = document.createElement("span");

        priorityBadge.className =
            "priority priority-" + task.priority.toLowerCase();

        priorityBadge.textContent = task.priority;
        priorityCell.appendChild(priorityBadge);

        const statusCell = document.createElement("td");
        const statusBadge = document.createElement("span");

        let statusClass = "status-pending";

        if (task.status === "Completed") {
            statusClass = "status-completed";
        } else if (task.status === "In Progress") {
            statusClass = "status-progress";
        }

        statusBadge.className = "status " + statusClass;
        statusBadge.textContent = task.status;
        statusCell.appendChild(statusBadge);

        row.append(
            taskCell,
            categoryCell,
            dateCell,
            priorityCell,
            statusCell
        );

        taskTableBody.appendChild(row);
    });

    // Show or hide empty state
    emptyState.hidden = filteredTasks.length !== 0;

    resultCount.textContent =
        filteredTasks.length +
        (filteredTasks.length === 1 ? " task" : " tasks");
}

// 6. Update Statistics
function updateStatistics(filteredTasks) {

    totalTasks.textContent = filteredTasks.length;

    completedTasks.textContent = filteredTasks.filter(
        task => task.status === "Completed"
    ).length;

    progressTasks.textContent = filteredTasks.filter(
        task => task.status === "In Progress"
    ).length;

    pendingTasks.textContent = filteredTasks.filter(
        task => task.status === "Pending"
    ).length;
}

// 7. Update Dashboard
function updateDashboard() {

    const filteredTasks = getFilteredTasks();

    renderTasks(filteredTasks);

    updateStatistics(filteredTasks);
}

// 8. Search Event
searchInput.addEventListener("input", updateDashboard);

// 9. Category Filter Event
categoryFilter.addEventListener("change", updateDashboard);

// 10. Status Filter Event
statusFilter.addEventListener("change", updateDashboard);

// 11. Reset All Filters
resetButton.addEventListener("click", function() {

    searchInput.value = "";
    categoryFilter.value = "all";
    statusFilter.value = "all";

    updateDashboard();
});

// 12. Initial Dashboard Load
updateDashboard();

console.log("TaskFlow Dashboard loaded successfully!");
console.log("Total sample tasks:", tasks.length);
