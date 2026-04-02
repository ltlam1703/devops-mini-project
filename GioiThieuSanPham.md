# 📘 DEVOPS MINI PROJECT

---

## 👨‍🎓 Thông tin sinh viên

* **Họ tên:** Lương Thanh Lâm
* **Mã số sinh viên:** 2251220173
* **Lớp:** 22CT1

---

## 📌 Giới thiệu ứng dụng

Ứng dụng là một hệ thống quản lý công việc (Todo App) đơn giản, cho phép người dùng thêm và xem danh sách công việc.

Project được xây dựng nhằm mục đích áp dụng các kiến thức cơ bản về DevOps, bao gồm:

* Quản lý mã nguồn với Git
* Sử dụng biến môi trường (Environment Variables)
* Container hóa ứng dụng với Docker
* Triển khai nhiều service bằng Docker Compose

Hệ thống gồm:

* Frontend (React) hiển thị giao diện người dùng
* Backend (Node.js + Express) cung cấp API
* Database (MongoDB) lưu trữ dữ liệu
* Nginx làm reverse proxy

---

## ⚙️ Tính năng

* Hiển thị danh sách công việc từ database
* Thêm công việc mới thông qua giao diện
* Lưu trữ dữ liệu vào MongoDB (không hard-code)
* API kiểm tra trạng thái hệ thống (/health)
* Trang thông tin sinh viên (/about)
* Kết nối frontend và backend thông qua API
* Triển khai bằng Docker và Docker Compose

---

## 🎯 Use Cases

### 1. Xem danh sách công việc

* Người dùng truy cập vào ứng dụng
* Hệ thống gọi API từ backend
* Hiển thị danh sách công việc hiện có

---

### 2. Thêm công việc mới

* Người dùng nhập nội dung công việc
* Nhấn nút "Thêm"
* Frontend gửi request POST đến backend
* Backend lưu dữ liệu vào MongoDB
* Danh sách được cập nhật lại trên giao diện

---

### 3. Kiểm tra trạng thái hệ thống

* Người dùng truy cập API `/health`
* Hệ thống trả về trạng thái hoạt động (status: ok)

---

### 4. Xem thông tin sinh viên

* Người dùng truy cập API `/about`
* Hệ thống trả về thông tin cá nhân của sinh viên

---

## ✅ Kết luận

Ứng dụng đáp ứng đầy đủ các yêu cầu của bài DevOps Mini Project:

* Có backend, frontend và database
* Có API và giao diện tương tác
* Sử dụng Docker và Docker Compose
* Áp dụng các nguyên tắc DevOps cơ bản

---