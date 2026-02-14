# 📌 Recipe Website Frontend

Đây là phần **Frontend Angular** của dự án **Recipe Website** — giao diện người dùng giúp người dùng duyệt, tìm kiếm và xem chi tiết công thức nấu ăn.

Frontend được xây dựng để kết nối với backend `RecipeBackendService` qua REST API và mang lại trải nghiệm người dùng hiện đại cho hệ thống chia sẻ công thức nấu ăn.  

---

## 🚀 Tính năng chính

- Trang chủ hiển thị danh sách công thức
- Tìm kiếm công thức theo từ khóa
- Xem chi tiết công thức
- Phân loại theo thể loại món ăn
- Responsive UI tương thích thiết bị di động
- Xác thực người dùng (JWT) để bảo vệ những trang yêu cầu đăng nhập

---

## 🔧 Công nghệ & Tools

Frontend sử dụng:

- Angular (SPA – Single Page Application)
- TypeScript
- HTML & SCSS
- Dockerfile để deploy với NGINX
- Kết nối với backend qua RESTful API

---

## 🗂 Cấu trúc project

```
src/
├── app/
│ ├── components/ # UI components
│ ├── pages/ # Screen/page components
│ ├── services/ # HTTP services
│ ├── models/ # Interfaces / Types
│ ├── guards/ # Route guards
│ └── app.module.ts
├── assets/ # Hình ảnh & styles
├── environments/ # Env configs
├── index.html
├── styles.scss
```

---

## 🚀 Cài đặt & chạy

### 1. Cài dependencies

```
npm install
```
### 2. Chạy phát triển
```
ng serve
```
Ứng dụng sẽ chạy ở:
```
http://localhost:4200
```
### 🔄 Build & Deploy

Build production:
```

ng build --prod
```

Sau khi build, mã tĩnh nằm trong dist/ có thể deploy bằng NGINX hoặc bất kỳ hosting tĩnh nào.

Repo này cũng có file Dockerfile để build & serve bằng NGINX.

### 📡 API Backend

Frontend liên kết với backend để:

- Lấy danh sách công thức

- Tìm kiếm theo từ khóa

- Lấy chi tiết công thức

- Xác thực người dùng

📌 Backend repo:
```
https://github.com/Harrywenq/RecipeBackendService
```
### 📦 Docker

Frontend đã include file Dockerfile để build image và serve production bằng NGINX.

Ví dụ build Docker:
```
docker build -t recipe-frontend .
docker run -p 80:80 recipe-frontend
```
### 📌 Mục tiêu dự án

- Dự án này là một phần của hệ thống Recipe Website — một ứng dụng web đầy đủ tính năng:

- Backend Spring Boot

- Frontend Angular

- AI Chat hỗ trợ tìm kiếm

- CI/CD + Dockerized deployment
