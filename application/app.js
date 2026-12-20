
// ==========================================
// 1. KHAI BÁO DỮ LIỆU SẢN PHẨM
// ==========================================

const products = [
  {
    id: 1,
    name: "Laptop Dell Inspiron",
    category: "Laptop",
    price: 15000000,
    description: "Laptop phục vụ học tập và làm việc."
  },
  {
    id: 2,
    name: "Laptop Asus Vivobook",
    category: "Laptop",
    price: 18000000,
    description: "Laptop thiết kế hiện đại."
  },
  {
    id: 3,
    name: "Chuột Logitech",
    category: "Phụ kiện",
    price: 350000,
    description: "Chuột không dây tiện lợi."
  },
  {
    id: 4,
    name: "Bàn phím cơ DareU",
    category: "Phụ kiện",
    price: 750000,
    description: "Bàn phím cơ dành cho học tập."
  },
  {
    id: 5,
    name: "Màn hình Samsung",
    category: "Màn hình",
    price: 4500000,
    description: "Màn hình chất lượng cao."
  },
  {
    id: 6,
    name: "Tai nghe Sony",
    category: "Âm thanh",
    price: 1200000,
    description: "Tai nghe âm thanh rõ nét."
  }
];

// ==========================================
// 2. KHAI BÁO CÁC PHẦN TỬ HTML
// ==========================================

const catalog = document.querySelector("#catalog");
const query = document.querySelector("#query");
const category = document.querySelector("#category");
const sort = document.querySelector("#sort");
const empty = document.querySelector("#empty");

const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");
const clearCart = document.querySelector("#clearCart");

const contact = document.querySelector("#contact");
const formStatus = document.querySelector("#formStatus");

// ==========================================
// TODO 1: HIỂN THỊ SẢN PHẨM
// ==========================================

function renderProducts(list) {
  // Xóa nội dung cũ
  catalog.innerHTML = "";

  // Kiểm tra danh sách sản phẩm
  empty.classList.toggle("d-none", list.length !== 0);

  // Duyệt từng sản phẩm
  list.forEach(product => {

    // Tạo cột Bootstrap
    const col = document.createElement("div");
    col.className = "col";

    // Tạo card
    const card = document.createElement("div");
    card.className = "card h-100 shadow-sm";

    // Tạo phần thân card
    const body = document.createElement("div");
    body.className = "card-body";

    // Tạo tên sản phẩm
    const name = document.createElement("h5");
    name.className = "card-title";
    name.textContent = product.name;

    // Tạo danh mục
    const type = document.createElement("p");
    type.className = "text-secondary";
    type.textContent = product.category;

    // Tạo mô tả
    const description = document.createElement("p");
    description.className = "card-text";
    description.textContent = product.description;

    // Tạo giá
    const price = document.createElement("p");
    price.className = "fw-bold text-primary";
    price.textContent = product.price.toLocaleString("vi-VN") + " ₫";

    // Tạo nút xem chi tiết
    const detailButton = document.createElement("button");
    detailButton.className = "btn btn-outline-primary btn-sm me-2";
    detailButton.textContent = "Chi tiết";

    detailButton.addEventListener("click", () => {
      document.querySelector("#detailTitle").textContent = product.name;
      document.querySelector("#detailText").textContent =
        product.description + " Giá: " +
        product.price.toLocaleString("vi-VN") + " ₫";

      const modal = new bootstrap.Modal(
        document.querySelector("#detailModal")
      );
      modal.show();
    });

    // Tạo nút thêm vào giỏ
    const addButton = document.createElement("button");
    addButton.className = "btn btn-primary btn-sm";
    addButton.textContent = "Thêm vào giỏ";

    addButton.addEventListener("click", () => {
      addToCart(product);
    });

    // Ghép các phần tử lại với nhau
    body.appendChild(name);
    body.appendChild(type);
    body.appendChild(description);
    body.appendChild(price);
    body.appendChild(detailButton);
    body.appendChild(addButton);

    card.appendChild(body);
    col.appendChild(card);
    catalog.appendChild(col);
  });
}

// ==========================================
// TODO 2: TÌM KIẾM, LỌC VÀ SẮP XẾP
// ==========================================

function filterProducts() {

  let result = [...products];

  // Tìm kiếm theo tên
  const keyword = query.value.toLowerCase().trim();

  if (keyword !== "") {
    result = result.filter(product =>
      product.name.toLowerCase().includes(keyword)
    );
  }

  // Lọc theo danh mục
  if (category.value !== "all") {
    result = result.filter(product =>
      product.category === category.value
    );
  }

  // Sắp xếp theo giá
  if (sort.value === "low") {
    result.sort((a, b) => a.price - b.price);
  } else if (sort.value === "high") {
    result.sort((a, b) => b.price - a.price);
  }

  renderProducts(result);
}

// Lắng nghe sự kiện tìm kiếm
query.addEventListener("input", filterProducts);

// Lắng nghe sự kiện chọn danh mục
category.addEventListener("change", filterProducts);

// Lắng nghe sự kiện sắp xếp
sort.addEventListener("change", filterProducts);

// ==========================================
// TODO 3: CHỨC NĂNG GIỎ HÀNG
// ==========================================

let cartCountValue = 0;
let cartTotalValue = 0;

function updateCart() {
  cartCount.textContent = cartCountValue;

  cartTotal.textContent =
    cartTotalValue.toLocaleString("vi-VN") + " ₫";
}

function addToCart(product) {

  cartCountValue++;

  cartTotalValue += product.price;

  updateCart();

  // Hiển thị thông báo Bootstrap Toast
  const toastElement = document.querySelector("#cartToast");
  const toast = bootstrap.Toast.getOrCreateInstance(toastElement);
  toast.show();
}

// Xóa giỏ hàng
clearCart.addEventListener("click", () => {

  cartCountValue = 0;
  cartTotalValue = 0;

  updateCart();

});

// ==========================================
// TODO 4: KIỂM TRA FORM LIÊN HỆ
// ==========================================

contact.addEventListener("submit", function(event) {

  // Ngăn trang web tải lại
  event.preventDefault();

  // Kiểm tra dữ liệu
  if (contact.checkValidity()) {

    formStatus.textContent = "Gửi yêu cầu thành công!";
    formStatus.className = "ms-3 text-success";

    // Xóa dữ liệu sau khi gửi
    contact.reset();

  } else {

    formStatus.textContent = "Vui lòng kiểm tra lại thông tin!";
    formStatus.className = "ms-3 text-danger";

    // Hiển thị lỗi Bootstrap
    contact.classList.add("was-validated");
  }

});

// ==========================================
// KHỞI CHẠY TRANG WEB
// ==========================================

renderProducts(products);
updateCart();
