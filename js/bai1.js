function nhapSinhVien() {
    let mssv = prompt("Nhập mã số sinh viên:");
    if (!mssv) return;

    let ten = prompt("Nhập họ tên sinh viên:");
    if (!ten) return;

    let lop = prompt("Nhập lớp:");
    if (!lop) return;

    let row = `
        <tr>
            <td>${mssv}</td>
            <td>${ten}</td>
            <td>${lop}</td>
        </tr>
    `;
    document.getElementById("sinhvien").innerHTML += row;
    document.getElementById("bangSinhVien").classList.remove("d-none");
    document.getElementById("btnThem").classList.remove("d-none");
}

window.onload = nhapSinhVien;
document.getElementById("btnThem").addEventListener("click", nhapSinhVien);