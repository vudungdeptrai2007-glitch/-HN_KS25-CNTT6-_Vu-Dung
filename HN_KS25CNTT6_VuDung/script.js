
let staff = JSON.parse(localStorage.getItem("staff")) || [];
let editingId = null;

const inputDob = document.getElementById("inputDob");
const inputName = document.getElementById("inputName");
const emptyState = document.getElementById("emptyState");
const inputEmail = document.getElementById("inputEmail");
const inputAddress = document.getElementById("inputAddress");
const searchInput = document.getElementById("searchInput");
const formTitle = document.getElementById("formTitle");
const tableBody = document.getElementById("tableBody");
const btnSubmit = document.getElementById("btnSubmit");
const totalBadge = document.getElementById("totalBadge");
const listCount = document.getElementById("listCount");

function renderTable() {
  const keyword = searchInput.value.trim().toLowerCase();
  
  let filteredData = staff.filter(emp => 
    emp.name.toLowerCase().includes(keyword) || 
    emp.email.toLowerCase().includes(keyword)
  );

  if (filteredData.length === 0) {
    tableBody.innerHTML = "";
    emptyState.style.display = "block";
    emptyState.querySelector("p").innerText = keyword ? "Không tìm thấy nhân viên phù hợp." : "Chưa có nhân viên nào.";
  } else {
    emptyState.style.display = "none";
    tableBody.innerHTML = filteredData.map((emp, index) => `
      <tr>
        <td>${index + 1}</td>
        <td class="td-name">${emp.name}</td>
        <td>${formatDate(emp.dob)}</td>
        <td class="td-email">${emp.email}</td>
        <td>${emp.address || "---"}</td>
        <td>
          <div class="td-actions">
            <button class="btn btn-sm btn-edit" onclick="editStaff('${emp.id}')">✏ Sửa</button>
            <button class="btn btn-sm btn-delete" onclick="deleteStaff('${emp.id}', '${emp.name}')">✕ Xóa</button>
          </div>
        </td>
      </tr>
    `).join("");
  }

  totalBadge.innerText = `${staff.length} nhân viên`;
  listCount.innerText = `${filteredData.length} kết quả`;
}

btnSubmit.onclick = function() {
  const name = inputName.value.trim();
  const dob = inputDob.value;
  const email = inputEmail.value.trim();
  const address = inputAddress.value.trim();

  if (!name) return alert("Họ và tên không được để trống ");
  if (!dob) return alert("Ngày sinh không được để trống ");
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) return alert("Email không hợp lệ!");

  const isEmailExist = staff.some(emp => emp.email === email && emp.id !== editingId);
  if (isEmailExist) return alert("Email này đã tồn tại trong hệ thống!");

  if (editingId) {
    const index = staff.findIndex(emp => emp.id === editingId);
    staff[index] = { ...staff[index], name, dob, email, address };
    alert("Cập nhật nhân viên thành công!");
  } else {
    const newStaff = {
      id: "NV" + Date.now(),
      name,
      dob,
      email,
      address
    };
    staff.push(newStaff);
    alert("Thêm nhân viên thành công!");
  }

  saveAndRefresh();
  resetForm();
};

window.editStaff = function(id) {
  const emp = staff.find(e => e.id === id);
  if (!emp) return;

  editingId = id;
  inputName.value = emp.name;
  inputDob.value = emp.dob;
  inputEmail.value = emp.email;
  inputAddress.value = emp.address;

  formTitle.innerText = "Cập nhật nhân viên mới";
  btnSubmit.innerText = "Lưu thay đổi";
  inputName.focus();
};

window.deleteStaff = function(id, name) {
  if (confirm(`Bạn có chắc muốn xóa nhân viên [${name}] không?`)) {
  staff = staff.filter(emp => emp.id !== id);
    saveAndRefresh();
    alert("Xóa nhân viên thành công!");
  }
};

function saveAndRefresh() {
  localStorage.setItem("employees", JSON.stringify(staff));
  renderTable();
}

function resetForm() {
  editingId = null;
  inputName.value = "";
  inputDob.value = "";
  inputEmail.value = "";
  inputAddress.value = "";
  formTitle.innerText = "Thêm nhân viên mới";
  btnSubmit.innerText = "Thêm nhân viên";
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-");
  return `${d}/${m}/${y}`;
}

searchInput.oninput = renderTable;
document.querySelector(".btn-secondary").onclick = resetForm;

renderTable();

