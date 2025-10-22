function isValid(event) {
  event.preventDefault();

  const emailInput = document.getElementById("email").value.trim();
  const passwordInput = document.getElementById("password").value.trim();
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (emailInput === "") {
    alert("Vui lòng nhập email!");
    return false;
  }  if (!emailRegex.test(emailInput)) {
    alert("Email không hợp lệ!");
    return false;
  }

  if (passwordInput === "") {
    alert("Vui lòng nhập mật khẩu!");
    return false;
  } else if (passwordInput.length < 6) {
    alert("Mật khẩu phải có ít nhất 6 ký tự!");
    return false;
  }

  alert("Đăng nhập thành công!");
  return true;
}
