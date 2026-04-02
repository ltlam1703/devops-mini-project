# 🚀 DevOps Mini Project

## 📌 Giới thiệu

Đây là project mini áp dụng kiến thức **DevOps** với mô hình:

* **Frontend (React)**
* **Backend (Node.js + Express)**
* **Database (MongoDB)**
* **Nginx (Reverse Proxy)**
* **Docker & Docker Compose**

---

## 👨‍🎓 Thông tin sinh viên

* **Họ tên:** Lương Thanh Lâm
* **MSSV:** 2251220173
* **Lớp:** 22CT1

---

## 🏗️ Kiến trúc hệ thống

```
Client (Browser)
       ↓
   Nginx (Port 8080)
       ↓
   Backend (Node.js - Port 5000)
       ↓
   MongoDB
```

---

## 📂 Cấu trúc thư mục

```
devops-mini-project/
├── backend/          
├── frontend/         
├── docker-compose.yml
├── .env.example
├── README.md
```

---

## ⚙️ Công nghệ sử dụng

* Frontend: ReactJS
* Backend: Node.js (Express)
* Database: MongoDB
* Reverse Proxy: Nginx
* Container: Docker, Docker Compose

---

## Hướng dẫn chạy project

### 1. Clone project

```bash
git clone <your-repo-url>
cd devops-mini-project
```

---

### 2. Cấu hình môi trường

Tạo file `.env` từ `.env.example`:

```bash
cp .env.example .env
```

---

### 3. Chạy bằng Docker

```bash
docker compose down
docker compose up --build
```

---

## 🌐 Truy cập ứng dụng

* Frontend (Nginx):

```
http://localhost:8080/
```

* Backend API:

```
http://localhost:5000/health
http://localhost:5000/about
```

---

## 🔗 API Endpoints

### ✅ Health Check

```
GET /health
```

Response:

```json
{
  "status": "ok"
}
```

---

### Thông tin sinh viên

```
GET /about
```

---

### Todo API

```
GET /api/todos
POST /api/todos
```

---

## Kiểm tra hoạt động

* Frontend hiển thị danh sách công việc
* Có thể thêm công việc mới
* Backend trả dữ liệu JSON
* Health check hoạt động

---

## Docker Services

* frontend
* backend
* mongodb
* nginx

---

## Ghi chú

* Nếu gặp lỗi, thử:

```bash
docker compose down
docker compose up --build
```

* Đảm bảo Docker đã được bật trước khi chạy

---

## Kết luận

Project đã triển khai thành công:

* Container hóa ứng dụng
* Kết nối frontend - backend
* Sử dụng Nginx làm reverse proxy
* Triển khai bằng Docker Compose

---