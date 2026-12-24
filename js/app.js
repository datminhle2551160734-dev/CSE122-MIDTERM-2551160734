
let names = ["Gói Gym Cơ bản", "Gói Yoga Thư giãn", "Gói PT Cá nhân"];

let prices = [699000, 799000, 1990000];

let quantities = [0, 0, 0];

function addCart(index) {
    quantities[index]++;

    showCart();
}

function showCart() {
    let list = document.getElementById("cart-list");

    list.innerHTML = "";

    let total = 0;
    let count = 0;

    for (let i = 0; i < 3; i++) {

        if (quantities[i] > 0) {

            let money = prices[i] * quantities[i];

            total = total + money;
            count = count + quantities[i];

            list.innerHTML += `
                <tr>
                    <td>${names[i]}</td>
                    <td>${prices[i].toLocaleString("vi-VN")} đ</td>
                    <td>
                        <button onclick="changeNumber(${i}, -1)">-</button>
                        ${quantities[i]}
                        <button onclick="changeNumber(${i}, 1)">+</button>
                    </td>
                    <td>${money.toLocaleString("vi-VN")} đ</td>
                    <td>
                        <button onclick="removeItem(${i})">Xóa</button>
                    </td>
                </tr>
            `;
        }
    }

    document.getElementById("total").innerHTML =
        total.toLocaleString("vi-VN") + " đ";

    document.getElementById("count").innerHTML = count;
}

function changeNumber(index, number) {
    if (quantities[index] + number >= 1) {
        quantities[index] = quantities[index] + number;
    }

    showCart();
}

function removeItem(index) {
    quantities[index] = 0;

    showCart();
}

function clearCart() {
    for (let i = 0; i < 3; i++) {
        quantities[i] = 0;
    }

    showCart();
}

function register(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    let message = document.getElementById("message");

    if (name.trim() == "") {
        message.innerHTML = "Vui lòng nhập họ tên";
        return;
    }

    if (email.indexOf("@") == -1) {
        message.innerHTML = "Email không hợp lệ";
        return;
    }

    if (phone.length != 10 || isNaN(phone)) {
        message.innerHTML = "Số điện thoại phải có 10 chữ số";
        return;
    }

    let check = false;

    for (let i = 0; i < 3; i++) {
        if (quantities[i] > 0) {
            check = true;
        }
    }

    if (check == false) {
        message.innerHTML = "Bạn chưa chọn gói tập";
        return;
    }

    message.innerHTML = "Đăng ký thành công! Cảm ơn " + name;

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";

    clearCart();
}

showCart();
