# Project Setup Guide

## 1. Clone the Repository

```bash
git clone https://github.com/ayush-125-web/Learning-Mangement-System.git
cd Learning-Mangement-System.
```

## 2. Install Dependencies

Install dependencies for both frontend and backend.

### Frontend
```bash
cd frontend
npm install
```

### Backend
```bash
cd backend
npm install
```

## 3. Environment Variables

Create a `.env` file inside the `backend` folder.

Add the following variables:

```env
MONGO_URI_DEV=your_development_mongodb_uri
MONGO_URI_PROD=your_production_mongodb_uri
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

Replace the placeholder values with your actual credentials.



## 4. Run the Application

Open two separate terminals.

### Terminal 1 – Backend
```bash
cd backend
npm run dev
```

### Terminal 2 – Frontend
```bash
cd frontend
npm run dev
```

## 5. Access the Application

Once both servers are running, open the frontend URL displayed in your terminal.

Usually: `http://localhost:5173`
