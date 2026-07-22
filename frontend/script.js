const list = document.getElementById("list");
const addBtn = document.getElementById("addBtn");

const STORAGE_KEY = "expense_tracker_items";

function loadItems() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed;
    } catch {
        return [];
    }
}

function saveItems(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function renderItems() {
    const items = loadItems();
    list.innerHTML = "";

    for (const item of items) {
        const li = document.createElement("li");
        li.classList.add("expense-item");
        li.dataset.id = String(item.id);

        li.innerHTML = `
            <div class="text">${item.name} <span>- Rs. ${item.amount}</span></div>
            <button type="button" data-action="remove">Remove</button>
        `;

        list.appendChild(li);
    }
}

// Update CSS glow position on hover so it appears to fade over the pointer
addBtn.addEventListener("pointermove", (e) => {
    const r = addBtn.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    addBtn.style.setProperty("--mx", `${x}%`);
    addBtn.style.setProperty("--my", `${y}%`);
});

function addExpense() {
    const name = document.getElementById("name").value.trim();
    const amount = document.getElementById("amount").value.trim();

    if (name === "" || amount === "") return;

    const items = loadItems();
    const id = (typeof crypto !== "undefined" && crypto.randomUUID)
        ? crypto.randomUUID()
        : String(Date.now() + Math.random());

    items.push({ id, name, amount });
    saveItems(items);
    renderItems();

    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
}

// Persist removals (event delegation)
list.addEventListener("click", (e) => {
    const btn = e.target.closest('button[data-action="remove"]');
    if (!btn) return;

    const li = btn.closest("li");
    if (!li) return;

    const id = li.dataset.id;
    const items = loadItems().filter((it) => String(it.id) !== String(id));
    saveItems(items);
    renderItems();
});

// Small click animation for the Add button
addBtn.addEventListener("click", () => {
    addBtn.classList.remove("btn-click");
    // force reflow so animation restarts on rapid clicks
    void addBtn.offsetWidth;
    addBtn.classList.add("btn-click");
    addExpense();

    window.setTimeout(() => {
        addBtn.classList.remove("btn-click");
    }, 220);
});

// Hydrate UI from localStorage on load
renderItems();

