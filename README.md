# Simple E-Commerce Microservices Application

## Project Structure
```
LTP/
├── user-service/          (Port 3001) - User Registration & Login
├── product-service/       (Port 3002) - Products with Image Upload (Multer)
├── cart-service/          (Port 3003) - Shopping Cart
├── order-service/         (Port 3004) - Order Processing
├── payment-service/       (Port 3005) - Payment Processing
├── api-gateway/           (Port 3000) - Route all requests
└── frontend/              (Port 3000) - React UI
```

## Prerequisites
- Node.js installed
- MongoDB running locally (`mongod` command)

## Setup Instructions

### 1. Install MongoDB
Make sure MongoDB is running:
```bash
mongod
```

### 2. Install Dependencies for Each Service

**User Service:**
```bash
cd user-service
npm install
npm start
```

**Product Service:**
```bash
cd product-service
npm install
mkdir uploads
npm start
```

**Cart Service:**
```bash
cd cart-service
npm install
npm start
```

**Order Service:**
```bash
cd order-service
npm install
npm start
```

**Payment Service:**
```bash
cd payment-service
npm install
npm start
```

**API Gateway:**
```bash
cd api-gateway
npm install
npm start
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

## How to Run All at Once

Open 7 terminals and run each service in different terminal:

**Terminal 1 - User Service (3001):**
```bash
cd user-service && npm install && npm start
```

**Terminal 2 - Product Service (3002):**
```bash
cd product-service && npm install && mkdir uploads && npm start
```

**Terminal 3 - Cart Service (3003):**
```bash
cd cart-service && npm install && npm start
```

**Terminal 4 - Order Service (3004):**
```bash
cd order-service && npm install && npm start
```

**Terminal 5 - Payment Service (3005):**
```bash
cd payment-service && npm install && npm start
```

**Terminal 6 - API Gateway (3000):**
```bash
cd api-gateway && npm install && npm start
```

**Terminal 7 - React Frontend (3000):**
```bash
cd frontend && npm install && npm start
```

## Features

✅ **User Service** - Register & Login users  
✅ **Product Service** - Upload products with images using Multer  
✅ **Cart Service** - Add/Remove items from cart  
✅ **Order Service** - Place orders  
✅ **Payment Service** - Process payments  
✅ **API Gateway** - Single entry point for all services  
✅ **React Frontend** - Simple and clean UI  

## Testing the Application

1. **Frontend:** http://localhost:3000
2. **Add Product:** Enter name, price, stock, upload image
3. **View Products:** All products from database display
4. **Add to Cart:** Click "Add to Cart" button
5. **Checkout:** Process payment and create order

## Key Learning Points

- **Microservices Architecture:** Each service runs independently on different ports
- **Multer Image Upload:** See how images are uploaded in product-service
- **Inter-service Communication:** Order service calls Payment service using axios
- **API Gateway Pattern:** Single endpoint routes to all services
- **React Integration:** Frontend communicates via API Gateway

---
**Ready for your lab presentation!** 🎓
