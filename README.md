# Task Management Application 📋

Một ứng dụng quản lý công việc (Task Management) hiện đại với kiến trúc Full Stack, xây dựng bằng **Spring Boot 4.0.1** và **Next.js 16**, sử dụng **JWT Authentication** để bảo mật dữ liệu.

---

## 🎯 Tính Năng Chính

### 👤 Quản Lý Người Dùng
- ✅ Đăng ký tài khoản mới (Sign Up)
- ✅ Đăng nhập với Email và Password (Login)
- ✅ Xem và cập nhật thông tin cá nhân
- ✅ Bảo mật mật khẩu với BCrypt encryption
- ✅ Hệ thống Refresh Token tự động

### ✏️ Quản Lý Công Việc
- ✅ Tạo công việc mới
- ✅ Cập nhật thông tin công việc
- ✅ Xóa công việc
- ✅ Xem danh sách công việc (phân theo người dùng)
- ✅ Trạng thái công việc: TODO, IN_PROGRESS, DONE

### 🔐 Bảo Mật
- ✅ JWT Token Authentication (Access Token + Refresh Token)
- ✅ CORS Configuration
- ✅ CSRF Protection
- ✅ Spring Security Configuration
- ✅ Encrypted Password Storage

---

## 🏗️ Kiến Trúc Ứng Dụng

### Backend Architecture
```
Backend (Spring Boot)
├── Controller (REST API)
│   ├── AuthController       (Login, Sign Up)
│   ├── UserController       (User Management)
│   └── TaskController       (Task Management)
├── Service
│   └── JWTService          (Token Generation & Validation)
├── Repository (JPA)
│   ├── UserRepository
│   ├── TaskRepository
│   └── RefreshTokenRepository
├── Model (Entity)
│   ├── User
│   ├── Task
│   └── RefreshToken
├── Filter
│   └── JwtAuthFilter       (JWT Validation)
└── Config
    ├── SecurityConfig      (Spring Security)
    └── WebConfig          (Web Configuration)
```

### Frontend Architecture
```
Frontend (Next.js + TypeScript)
├── App
│   ├── components
│   ├── services            (API Services)
│   │   ├── auth.service.ts
│   │   ├── user.service.ts
│   │   └── task.service.ts
│   ├── types               (TypeScript Types)
│   ├── dto                 (Data Transfer Objects)
│   ├── MainPage            (Dashboard)
│   ├── Task                (Task Management)
│   └── User                (User Management)
└── data
    └── api.ts             (Axios Instance)
```

---

## 💻 Tech Stack

### Backend
- **Java 17** - Programming Language
- **Spring Boot 4.0.1** - Web Framework
- **Spring Security** - Authentication & Authorization
- **Spring Data JPA** - ORM & Database
- **PostgreSQL** - Database
- **JWT (io.jsonwebtoken)** - Token Management
- **BCrypt** - Password Encryption
- **Maven** - Build Tool

### Frontend
- **TypeScript** - Type Safety
- **Next.js 16** - React Framework
- **React 19** - UI Library
- **Tailwind CSS 4** - Styling
- **Axios** - HTTP Client
- **jwt-decode** - JWT Decoding
- **FlyOnUI** - UI Components
- **Dropzone** - File Upload

---

## 📋 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/login` | Đăng nhập |
| POST | `/signup` | Đăng ký tài khoản |
| POST | `/logout` | Đăng xuất |

### User Management
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/user/me` | Lấy thông tin người dùng hiện tại |
| PUT | `/user` | Cập nhật thông tin người dùng |

### Task Management
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/task` | Tạo công việc mới |
| GET | `/tasks/user` | Lấy danh sách công việc của người dùng |
| PUT | `/task/{id}` | Cập nhật công việc |
| DELETE | `/task/{id}` | Xóa công việc |

---

## 🚀 Hướng Dẫn Cài Đặt

### Yêu Cầu Trước
- **Java 17+** cài đặt
- **Node.js 18+** cài đặt
- **PostgreSQL** đã chạy trên `localhost:5432`
- **Maven** hoặc sử dụng Maven Wrapper

### 1️⃣ Backend Setup (Spring Boot)

```bash
# Di chuyển vào thư mục backend
cd demo

# Tạo Database PostgreSQL
createdb fullstack

# Cấu hình database trong application.properties
# File: src/main/resources/application.properties
spring.datasource.url=jdbc:postgresql://localhost:5432/fullstack
spring.datasource.username=postgres
spring.datasource.password=your_password

# Build project
mvn clean build

# Hoặc chạy trực tiếp
mvn spring-boot:run
```

Backend sẽ chạy trên: **http://localhost:8080**

### 2️⃣ Frontend Setup (Next.js)

```bash
# Di chuyển vào thư mục frontend
cd FrontEnd/my-app-first

# Cài đặt dependencies
npm install

# Tạo file .env.local
echo "NEXT_PUBLIC_URL_BACKEND=http://localhost:8080" > .env.local

# Chạy development server
npm run dev
```

Frontend sẽ chạy trên: **http://localhost:3000**

---

## 📝 Cách Sử Dụng

### Đăng Ký Tài Khoản
1. Truy cập trang chủ ứng dụng
2. Click "Sign Up"
3. Nhập Email, Username, Name, Password
4. Submit form để tạo tài khoản

### Đăng Nhập
1. Nhập Email và Password
2. Click "Login"
3. Hệ thống sẽ tạo JWT Access Token
4. Bạn sẽ được chuyển đến Dashboard

### Quản Lý Công Việc
1. **Tạo**: Click "New Task" → Nhập Title, Description, Status
2. **Xem**: Tất cả công việc sẽ hiển thị trong danh sách
3. **Cập Nhật**: Click công việc → Thay đổi thông tin → Save
4. **Xóa**: Click Delete icon để xóa công việc

### Cập Nhật Hồ Sơ
1. Vào "Profile" / "Settings"
2. Cập nhật Email, Username, Name, Password
3. Click "Update" để lưu thay đổi

---

## 🔐 Bảo Mật & Authentication

### JWT Token Flow
```
1. User Đăng Nhập
   ↓
2. Backend tạo 2 tokens:
   - Access Token: 24 giờ (JWT)
   - Refresh Token: 15 ngày (JWT)
   ↓
3. Frontend lưu Access Token vào localStorage
   ↓
4. Mỗi API request phải kèm header:
   Authorization: Bearer {access_token}
   ↓
5. Backend validate token qua JwtAuthFilter
   ↓
6. Nếu token hết hạn, dùng Refresh Token để lấy cái mới
```

### Encrypt Password
- Sử dụng **BCrypt** để mã hóa password
- Password không bao giờ lưu ở plain text
- Mỗi lần verify, BCrypt hash password nhập vào và so sánh

---

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(255),
    name VARCHAR(255),
    email VARCHAR(255) UNIQUE,
    password VARCHAR(255)
);
```

### Tasks Table
```sql
CREATE TABLE tasks (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255),
    description TEXT,
    status VARCHAR(50),
    created_date DATE,
    user_id BIGINT REFERENCES users(id)
);
```

### Refresh Tokens Table
```sql
CREATE TABLE refresh_token (
    id BIGSERIAL PRIMARY KEY,
    token TEXT,
    user_id BIGINT REFERENCES users(id)
);
```

---

## 🧪 Kiểm Tra Chức Năng

### Test Authentication
```bash
# 1. Đăng ký
curl -X POST http://localhost:8080/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","username":"testuser","name":"Test User","password":"123456"}'

# 2. Đăng nhập
curl -X POST http://localhost:8080/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}'

# 3. Lấy thông tin user (cần Access Token)
curl -X GET http://localhost:8080/user/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 📁 Cấu Trúc File

```
FirstProject/
├── demo/                           # Backend (Spring Boot)
│   ├── src/main/java/com/example/demo/
│   │   ├── DemoApplication.java
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── model/
│   │   ├── filter/
│   │   ├── config/
│   │   └── dto/
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── pom.xml
│   └── mvnw
│
├── FrontEnd/                       # Frontend (Next.js)
│   └── my-app-first/
│       ├── app/
│       │   ├── components/
│       │   ├── services/
│       │   ├── types/
│       │   ├── dto/
│       │   ├── Task/
│       │   ├── User/
│       │   ├── MainPage/
│       │   └── layout.tsx
│       ├── public/
│       ├── package.json
│       ├── tsconfig.json
│       └── next.config.ts
│
└── README.md
```

---

## 🔧 Cấu Hình Biến Môi Trường

### Backend (.env or application.properties)
```properties
# Database
spring.datasource.url=jdbc:postgresql://localhost:5432/fullstack
spring.datasource.username=postgres
spring.datasource.password=your_password

# JWT Secret & Expiration
spring.security.jwt.secret-key=your_secret_key
spring.security.jwt.expiration-access-token=86400000
spring.security.jwt.expiration-refresh-token=1296000000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_URL_BACKEND=http://localhost:8080
```

---

## 🐛 Xử Lý Lỗi

| HTTP Code | Ý Nghĩa | Giải Pháp |
|-----------|---------|----------|
| 200 OK | Request thành công | ✅ |
| 201 CREATED | Resource tạo thành công | ✅ |
| 204 NO_CONTENT | Thành công, không có body | ✅ |
| 400 BAD_REQUEST | Dữ liệu không hợp lệ | Kiểm tra input |
| 401 UNAUTHORIZED | JWT thiếu/sai hoặc hết hạn | Login lại |
| 403 FORBIDDEN | Không đủ quyền | Kiểm tra token |
| 404 NOT_FOUND | Resource không tồn tại | Kiểm tra ID |
| 500 ERROR | Lỗi server | Kiểm tra logs |

---

## 📚 Tài Liệu Tham Khảo

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Security Guide](https://spring.io/projects/spring-security)
- [JWT.io](https://jwt.io)
- [Next.js Documentation](https://nextjs.org/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

---

## 👨‍💻 Lập Trình Viên

- **Full Stack Developer**: Xây dựng toàn bộ ứng dụng
- **Backend**: Spring Boot + JWT + PostgreSQL
- **Frontend**: Next.js + TypeScript + Tailwind CSS

---

## 📄 License

MIT License

---

## 💡 Hướng Phát Triển Tiếp Theo

- [ ] Thêm role & permission management
- [ ] Email verification khi đăng ký
- [ ] Password reset functionality
- [ ] Task categories/projects
- [ ] Real-time notifications
- [ ] File attachment cho tasks
- [ ] Task comments
- [ ] Team collaboration
- [ ] Analytics dashboard
- [ ] Mobile app

---

## 📞 Hỗ Trợ

Nếu gặp vấn đề, vui lòng:
1. Kiểm tra logs trong console
2. Xác nhận database đã khởi động
3. Kiểm tra các biến môi trường
4. Xem documentation API

---

**Happy Coding! 🚀**

Última cập nhật: January 17, 2026
