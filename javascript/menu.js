// Lắng nghe sự kiện click trên nút có icon
document.querySelector('.select-header').addEventListener('click', function() {
    
    // Tìm phần tử danh sách tùy chọn tương ứng
    const optionsList = this.closest('.custom-select-menu').querySelector('.select-options');
    
    // Dùng thuộc tính 'toggle' của classList để đơn giản hóa việc ẩn/hiện
    optionsList.classList.toggle('show-list');
});

// Ẩn menu khi click ra ngoài (Tùy chọn)
window.addEventListener('click', function(e) {
    if (!e.target.closest('.custom-select-menu')) {
        // Đảm bảo đóng tất cả các menu đang mở
        document.querySelectorAll('.select-options').forEach(options => {
            options.classList.remove('show-list');
        });
    }
});