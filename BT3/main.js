function moDangNhap() {
    document.getElementById("lop-phu").style.display = "block";
    document.getElementById("hop").style.display = "block";
}

function dongDangNhap() {
    document.getElementById("lop-phu").style.display = "none";
    document.getElementById("hop").style.display = "none";
}

function kiemTra() {
    const kyTuMatKhau = layKyTuMatKhau();
    const tinhDiem = tinhSoDiem(kyTuMatKhau);
    hienThiDoManh(tinhDiem);
}

function layKyTuMatKhau(){
    const password = document.getElementById("matKhau").value;
    return password;
}
function tinhSoDiem(kyTuMatKhau){
    let coThuong = false;
    let coHoa = false;
    let coSo = false;
    let coDacBiet = false;
    
    for (let number = 0; number < kyTuMatKhau.length; number++) {
        const kyTu = kyTuMatKhau[number];
        if (kyTu >= "a" && kyTu <= "z") coThuong = true;
        if (kyTu >= "A" && kyTu <= "Z") coHoa = true;
        if (kyTu >= "0" && kyTu <= "9") coSo = true;
        if ("!@#$%^&*()_/~".includes(kyTu)) coDacBiet = true;
    }
    let diem = 0;
    if (coThuong) diem = diem + 1;
    if (coHoa) diem = diem + 1;
    if (coSo) diem = diem + 1;
    if (coDacBiet) diem = diem + 1;
    if (kyTuMatKhau.length > 12) diem = diem + 1;
    return diem;
}
function hienThiDoManh(diemMatKhau){
    const thongBao = document.getElementById("thongBao");
    if (diemMatKhau === 5) {
        thongBao.innerText = "Mật khẩu mạnh";
        thongBao.style.color = "green";
    } else if (diemMatKhau >= 3) {
        thongBao.innerText = "Mật khẩu trung bình";
        thongBao.style.color = "goldenrod";
    } else {
        thongBao.innerText = "Mật khẩu yếu";
        thongBao.style.color = "red";
    }
}