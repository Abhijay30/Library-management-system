# Deployment Guide - Library Management System

## Quick Deploy to Railway (Free)

### Step 1: Prepare Backend
1. Update `backend/src/main/resources/application.properties`:
```properties
spring.application.name=library-management

# Use environment variables for production
spring.datasource.url=${DATABASE_URL:jdbc:postgresql://localhost:5432/library_db}
spring.datasource.username=${DATABASE_USERNAME:postgres}
spring.datasource.password=${DATABASE_PASSWORD:password}
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false

# Server Configuration
server.port=${PORT:8080}

# CORS - Update with your frontend URL
spring.web.cors.allowed-origins=${FRONTEND_URL:http://localhost:3000}
```

2. Create `Procfile` in backend folder:
```
web: java -jar target/library-management-1.0.0.jar
```

### Step 2: Deploy Backend to Railway
1. Go to [railway.app](https://railway.app) and sign up
2. Click "New Project" → "Deploy from GitHub repo"
3. Connect your GitHub account and select your repo
4. Add PostgreSQL database:
   - Click "New" → "Database" → "Add PostgreSQL"
5. Set environment variables in backend service:
   - `DATABASE_URL`: Copy from PostgreSQL service
   - `DATABASE_USERNAME`: Copy from PostgreSQL service
   - `DATABASE_PASSWORD`: Copy from PostgreSQL service
   - `FRONTEND_URL`: Will add after deploying frontend
6. Railway will auto-deploy!

### Step 3: Deploy Frontend to Vercel
1. Update `frontend/src/services/api.js`:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
```

2. Create `frontend/.env.production`:
```
VITE_API_URL=https://your-backend-url.railway.app/api
```

3. Deploy:
```bash
cd frontend
npm run build
npx vercel --prod
```

4. Update Railway backend `FRONTEND_URL` with your Vercel URL

### Step 4: Update CORS
Go back to Railway and update the `FRONTEND_URL` environment variable with your Vercel URL.

---

## Alternative: Deploy Everything to Railway

### Backend + Frontend on Railway:
1. Build frontend:
```bash
cd frontend
npm run build
```

2. Copy build to backend:
```bash
cp -r dist ../backend/src/main/resources/static
```

3. Update backend to serve static files (already configured)

4. Deploy backend to Railway - it will serve both!

---

## Local Network Deployment

### For Windows:
1. Create `start-library.bat`:
```batch
@echo off
echo Starting Library Management System...

REM Start Backend
cd backend
start "Library Backend" cmd /k "set JAVA_HOME=C:\Program Files\Java\jdk-24 && mvnw spring-boot:run"

REM Wait for backend to start
timeout /t 10

REM Start Frontend
cd ../frontend
start "Library Frontend" cmd /k "npm run dev"

echo Library Management System is starting...
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
pause
```

2. Double-click to start both servers

### Access from Other Devices:
1. Find your IP: `ipconfig`
2. Update frontend API URL to use your IP
3. Access from other devices: `http://YOUR_IP:3000`

---

## Production Checklist

Before deploying to production:

- [ ] Change database password
- [ ] Set `spring.jpa.show-sql=false`
- [ ] Configure proper CORS origins
- [ ] Set up HTTPS/SSL
- [ ] Configure file upload limits
- [ ] Set up database backups
- [ ] Add authentication/authorization
- [ ] Configure logging
- [ ] Set up monitoring

---

## Costs Comparison

| Platform | Free Tier | Paid |
|----------|-----------|------|
| Railway | 500 hours/month | $5/month |
| Vercel | Unlimited | $20/month |
| Render | 750 hours/month | $7/month |
| DigitalOcean | - | $6/month |
| AWS | 12 months free | $20-50/month |

---

## Need Help?

- Railway Docs: https://docs.railway.app
- Vercel Docs: https://vercel.com/docs
- Spring Boot Deployment: https://spring.io/guides/gs/spring-boot/
