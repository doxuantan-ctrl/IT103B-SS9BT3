let choice;
do {
    choice = +prompt(
        "--- MENU TÍNH TOÁN HÌNH HỌC ---\n" +
        "1. Tính diện tích hình tròn\n" +
        "2. Tính chu vi hình tròn\n" +
        "3. Tính diện tích hình chữ nhật\n" +
        "4. Tính chu vi hình chữ nhật\n" +
        "5. Thoát\n\n" +
        "Vui lòng nhập lựa chọn của bạn:"
    );

    switch (choice) {
        case 1: {
            // S = PI * r^2
            let r = +prompt("Nhập bán kính hình tròn (r):");
            const dienTichTron = (r) => Math.PI * r * r;
            console.log(`Diện tích hình tròn (r=${r}): ${dienTichTron(r).toFixed(2)}`);
            break;
        }

        case 2: {
            // C = 2 * PI * r
            let r = +prompt("Nhập bán kính hình tròn (r):");
            const chuViTron = (r) => 2 * Math.PI * r;
            console.log(`Chu vi hình tròn (r=${r}): ${chuViTron(r).toFixed(2)}`);
            break;
        }

        case 3: {
            // S = a * b
            let a = +prompt("Nhập chiều dài:");
            let b = +prompt("Nhập chiều rộng:");
            const dienTichHCN = (a, b) => a * b;
            console.log(`Diện tích hình chữ nhật (${a}x${b}): ${dienTichHCN(a, b)}`);
            break;
        }

        case 4: {
            // P = (a + b) * 2
            let a = +prompt("Nhập chiều dài:");
            let b = +prompt("Nhập chiều rộng:");
            const chuViHCN = (a, b) => (a + b) * 2;
            console.log(`Chu vi hình chữ nhật (${a}, ${b}): ${chuViHCN(a, b)}`);
            break;
        }

        case 5: {
            alert("Đã thoát chương trình tính hình học!");
            break;
        }

        default:
            alert("Lựa chọn không hợp lệ, vui lòng nhập từ 1-5");
            break;
    }
} while (choice !== 5);