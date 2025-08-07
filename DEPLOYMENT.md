# Deployment Guide

This guide covers deploying the Express React Authentication system to various platforms.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git
- A code editor (VS Code recommended)

## Local Development

### Quick Start

1. **Clone the repository:**

   ```bash
   git clone https://github.com/David-H37/auth-template.git
   cd auth-template
   ```

2. **Install dependencies and start servers:**
   ```bash
   npm run dev
   ```

### Manual Setup

1. **Install dependencies:**

   ```bash
   # Root dependencies
   npm install

   # Backend dependencies
   cd express-backend
   npm install

   # Frontend dependencies
   cd ../react-frontend
   npm install
   ```

2. **Configure environment variables:**

   ```bash
   # Copy the example environment file
   cp express-backend/env.example express-backend/.env

   # Edit the .env file with your configuration
   nano express-backend/.env
   ```

3. **Start the servers:**

   ```bash
   # Terminal 1 - Backend
   cd express-backend
   npm run dev

   # Terminal 2 - Frontend
   cd react-frontend
   npm start
   ```

## Production Deployment

### Environment Variables

Create a production `.env` file:

```env
# Server Configuration
PORT=4000
NODE_ENV=production

# JWT Configuration
JWT_SECRET=your-super-secure-production-jwt-secret
JWT_EXPIRES_IN=24h

# Frontend URL (update with your domain)
FRONTEND_URL=https://yourdomain.com

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=combined
```

### Backend Deployment

#### Option 1: Traditional VPS/Server

1. **Prepare the server:**

   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y

   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs

   # Install PM2 for process management
   sudo npm install -g pm2
   ```

2. **Deploy the application:**

   ```bash
   # Clone repository
   git clone https://github.com/David-H37/auth-template.git
   cd auth-template

   # Install dependencies
   npm install
   cd express-backend && npm install

   # Configure environment
   cp env.example .env
   # Edit .env with production values

   # Start with PM2
   pm2 start server.js --name "express-auth-backend"
   pm2 save
   pm2 startup
   ```

3. **Configure Nginx (optional):**

   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:4000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

#### Option 2: Docker Deployment

1. **Create Dockerfile for backend:**

   ```dockerfile
   FROM node:18-alpine

   WORKDIR /app

   COPY package*.json ./
   RUN npm ci --only=production

   COPY . .

   EXPOSE 4000

   CMD ["npm", "start"]
   ```

2. **Create docker-compose.yml:**

   ```yaml
   version: "3.8"

   services:
     backend:
       build: ./express-backend
       ports:
         - "4000:4000"
       environment:
         - NODE_ENV=production
         - PORT=4000
       env_file:
         - ./express-backend/.env
       restart: unless-stopped

     frontend:
       build: ./react-frontend
       ports:
         - "3000:3000"
       environment:
         - REACT_APP_API_URL=http://localhost:4000
       depends_on:
         - backend
       restart: unless-stopped
   ```

3. **Deploy with Docker:**
   ```bash
   docker-compose up -d
   ```

#### Option 3: Cloud Platforms

##### Heroku

1. **Create Heroku app:**

   ```bash
   heroku create your-app-name
   ```

2. **Set environment variables:**

   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=your-secret-key
   heroku config:set FRONTEND_URL=https://your-frontend-url.com
   ```

3. **Deploy:**
   ```bash
   git push heroku main
   ```

##### Railway

1. **Connect your GitHub repository**
2. **Set environment variables in Railway dashboard**
3. **Deploy automatically on push**

##### Render

1. **Create a new Web Service**
2. **Connect your GitHub repository**
3. **Set environment variables**
4. **Deploy automatically**

### Frontend Deployment

#### Option 1: Build and Serve

1. **Build the application:**

   ```bash
   cd react-frontend
   npm run build
   ```

2. **Serve with a static server:**
   ```bash
   npm install -g serve
   serve -s build -l 3000
   ```

#### Option 2: Netlify

1. **Connect your GitHub repository to Netlify**
2. **Set build settings:**
   - Build command: `cd react-frontend && npm run build`
   - Publish directory: `react-frontend/build`
3. **Set environment variables:**
   - `REACT_APP_API_URL`: Your backend API URL

#### Option 3: Vercel

1. **Connect your GitHub repository to Vercel**
2. **Set build settings:**
   - Framework Preset: Create React App
   - Root Directory: `react-frontend`
3. **Set environment variables**

## Security Considerations

### Production Checklist

- [ ] Change default JWT secret
- [ ] Use HTTPS in production
- [ ] Set up proper CORS configuration
- [ ] Implement rate limiting
- [ ] Use environment variables for sensitive data
- [ ] Set up proper logging
- [ ] Configure error handling
- [ ] Set up monitoring and alerts
- [ ] Regular security updates

### Security Headers

The application includes security headers via Helmet:

```javascript
app.use(helmet());
```

### Rate Limiting

Configure rate limiting for production:

```javascript
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again later.",
});
```

## Monitoring and Logging

### PM2 Monitoring

```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs

# Restart application
pm2 restart express-auth-backend
```

### Application Logging

The application uses Morgan for HTTP logging:

```javascript
app.use(morgan("combined"));
```

## Database Considerations

### Current Implementation

The current implementation uses in-memory storage. For production:

1. **Choose a database:**

   - PostgreSQL (recommended)
   - MongoDB
   - MySQL
   - SQLite (for small applications)

2. **Update the controllers:**

   ```javascript
   // Replace mock users array with database queries
   const users = await User.findAll();
   ```

3. **Add database connection:**
   ```javascript
   // Example with Sequelize
   const { Sequelize } = require("sequelize");
   const sequelize = new Sequelize(process.env.DATABASE_URL);
   ```

## SSL/HTTPS Setup

### Let's Encrypt (Free)

1. **Install Certbot:**

   ```bash
   sudo apt install certbot python3-certbot-nginx
   ```

2. **Obtain certificate:**

   ```bash
   sudo certbot --nginx -d yourdomain.com
   ```

3. **Auto-renewal:**
   ```bash
   sudo crontab -e
   # Add: 0 12 * * * /usr/bin/certbot renew --quiet
   ```

## Performance Optimization

### Backend

1. **Enable compression:**

   ```javascript
   const compression = require("compression");
   app.use(compression());
   ```

2. **Add caching headers:**

   ```javascript
   app.use(
     express.static("public", {
       maxAge: "1d",
     })
   );
   ```

3. **Use clustering:**

   ```javascript
   const cluster = require("cluster");
   const numCPUs = require("os").cpus().length;

   if (cluster.isMaster) {
     for (let i = 0; i < numCPUs; i++) {
       cluster.fork();
     }
   } else {
     app.listen(port);
   }
   ```

### Frontend

1. **Code splitting:**

   ```javascript
   const Dashboard = React.lazy(() => import("./components/Dashboard"));
   ```

2. **Optimize bundle size:**
   ```bash
   npm run build --analyze
   ```

## Troubleshooting

### Common Issues

1. **Port already in use:**

   ```bash
   # Find process using port
   lsof -i :4000

   # Kill process
   kill -9 <PID>
   ```

2. **CORS errors:**

   - Check FRONTEND_URL in .env
   - Verify CORS configuration

3. **JWT token issues:**

   - Check JWT_SECRET in .env
   - Verify token expiration

4. **Build errors:**
   ```bash
   # Clear cache
   npm run build -- --reset-cache
   ```

### Logs

Check application logs:

```bash
# Backend logs
pm2 logs express-auth-backend

# Frontend logs (if using PM2)
pm2 logs react-frontend
```

## Backup Strategy

1. **Database backups** (when using real database)
2. **Environment configuration backup**
3. **Code repository backup**
4. **SSL certificate backup**

## Updates and Maintenance

1. **Regular dependency updates:**

   ```bash
   npm audit fix
   npm update
   ```

2. **Security patches:**

   ```bash
   npm audit
   ```

3. **Monitor for vulnerabilities:**
   ```bash
   npm audit --audit-level moderate
   ```

## Support

For issues and questions:

1. Check the [README.md](README.md) for basic setup
2. Review the [API.md](API.md) for endpoint documentation
3. Check existing [GitHub Issues](https://github.com/David-H37/auth-template/issues)
4. Create a new issue with detailed information

---

**Happy Deploying! 🚀**
