// ===============================
// STEP 2 — Execution Context & Scope
// ===============================
console.log("App Start");

let appName = "Mini Dashboard"; // global scope

function showAppName() {
  let version = "1.0"; // function scope
  console.log(appName);
  console.log(version);
}

showAppName();

// ===============================
// STEP 3 — Data Dummy (Simulasi Database)
// ===============================
const transactions = [
  { id: 1, customer: "Andi", total: 400000, status: "paid" },
  { id: 2, customer: "Budi", total: 450000, status: "unpaid" },
  { id: 3, customer: "Citra", total: 800000, status: "paid" },
];

// ===============================
// STEP 4 — Array Method
// ===============================

// map() → tampilkan data
function renderData(data) {
  const list = document.getElementById("list");
  list.innerHTML = "";

  data.map(item => {
    const li = document.createElement("li");
    
    // Membuat HTML yang lebih rapi sesuai CSS di atas
    li.innerHTML = `
      <div class="item-info">
        <span class="customer-name">${item.customer}</span>
        <span class="item-price">Rp ${item.total.toLocaleString('id-ID')}</span>
      </div>
      <span class="status ${item.status}">${item.status}</span>
    `;
    list.appendChild(li);
  });
}

// filter() → hanya paid
function filterPaid() {
  const paidTransactions = transactions.filter(item => item.status === "paid");
  renderData(paidTransactions);
  calculateTotal(paidTransactions);
}

// filter() → hanya unpaid
function filterUnpaid() {
  const unpaidTransactions = transactions.filter(item => item.status === "unpaid");
  renderData(unpaidTransactions);
  calculateTotal(unpaidTransactions);
}

// reduce() → hitung total omzet
function calculateTotal(data) {
  const total = data.reduce((acc, item) => acc + item.total, 0);
  document.getElementById("total").innerText = "Total: Rp " + total.toLocaleString('id-ID');
}

// ===============================
// STEP 6 — Promise
// ===============================
function fetchTransactions() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true;
      if (success) {
        resolve(transactions);
      } else {
        reject("Gagal ambil data");
      }
    }, 500); // Saya ubah jadi 500ms agar tidak terlalu lama menunggu
  });
}

// ===============================
// STEP 7 — Async/Await
// ===============================
async function loadData() {
  try {
    // Efek loading bisa ditambah di sini jika mau
    const data = await fetchTransactions();
    renderData(data);
    calculateTotal(data);
  } catch (error) {
    console.log(error);
  }
}

// ===============================
// EVENT LISTENERS (Tombol)
// ===============================

// Ketika Load Data ditekan (Menggunakan Async/Await)
document.getElementById("loadBtn").addEventListener("click", loadData);

// Tombol Filter Paid
document.getElementById("filterBtn").addEventListener("click", function() {
  filterPaid();
});

// Tombol Filter Unpaid
document.getElementById("filterUnpaidBtn").addEventListener("click", function() {
  filterUnpaid();
});