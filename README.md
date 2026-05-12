# Monish Handloom

Premium full-stack e-commerce website for an Indian handloom brand.

## Tech Stack

- Frontend: React.js, Vite, Tailwind CSS, Framer Motion
- Backend: Node.js, Express.js
- Database: MongoDB / MongoDB Atlas
- Authentication: JWT, bcrypt
- Admin: Product, order, and user management
- Deployment: AWS Amplify or S3 + CloudFront, EC2, Nginx, PM2

## Folder Structure

```text
monish-handloom/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      seed/
      utils/
      app.js
      server.js
    uploads/
    .env.example
    package.json
  frontend/
    src/
      api/
      components/
      context/
      data/
      pages/
      App.jsx
      main.jsx
      index.css
    .env.example
    package.json
  README.md
  package.json
```

## Local Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Create environment files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. Update `backend/.env` with your MongoDB Atlas URI and JWT secret.

4. Seed sample products and admin user:

```bash
npm run seed --prefix backend
```

Default admin:

- Email: `admin@monishhandloom.com`
- Password: `Admin@12345`

5. Start both apps:

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`

## Production Build

```bash
npm run build --prefix frontend
npm start --prefix backend
```

## API Overview

Auth:

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`

Products:

- `GET /api/products`
- `GET /api/products/featured`
- `GET /api/products/:id`
- `POST /api/products` admin
- `PUT /api/products/:id` admin
- `DELETE /api/products/:id` admin

Categories:

- `GET /api/categories`
- `POST /api/categories` admin

Orders:

- `POST /api/orders`
- `GET /api/orders/my`
- `GET /api/orders` admin
- `PUT /api/orders/:id/status` admin

Users:

- `GET /api/users` admin
- `PUT /api/users/:id/role` admin
- `DELETE /api/users/:id` admin

Uploads:

- `POST /api/uploads/product` admin multipart field `image`

## AWS Deployment

### MongoDB Atlas

1. Create an Atlas cluster.
2. Add an application database user.
3. Add your EC2 public IP to Atlas Network Access.
4. Copy the connection string into `MONGO_URI`.

### Backend on EC2

1. Launch Ubuntu EC2 and open ports `22`, `80`, `443`.
2. Install Node.js, Git, Nginx, PM2:

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git nginx
sudo npm install -g pm2
```

3. Clone the repo and install backend dependencies:

```bash
git clone <your-repo-url>
cd monish-handloom/backend
npm ci
```

4. Create `.env`:

```bash
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://...
JWT_SECRET=<strong-secret>
JWT_EXPIRES_IN=7d
CLIENT_URL=https://your-domain.com
UPLOAD_DIR=uploads
```

5. Start with PM2:

```bash
pm2 start src/server.js --name monish-handloom-api
pm2 save
pm2 startup
```

6. Configure Nginx reverse proxy:

```nginx
server {
  server_name api.your-domain.com;

  location / {
    proxy_pass http://127.0.0.1:5000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```

7. Enable HTTPS with Certbot:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d api.your-domain.com
```

### Frontend on AWS Amplify

1. Connect your GitHub repository in AWS Amplify.
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variable:

```text
VITE_API_URL=https://api.your-domain.com/api
```

### Frontend on S3 + CloudFront

```bash
cd frontend
npm ci
npm run build
aws s3 sync dist/ s3://your-frontend-bucket --delete
```

Create a CloudFront distribution pointing at the S3 bucket and configure SPA fallback to `/index.html`.

## Security Notes

- Passwords are hashed with bcrypt.
- JWTs are signed server-side and verified on protected routes.
- Admin APIs are protected by role-based middleware.
- Helmet, CORS allowlist, Mongo sanitization, rate limiting, validation, and centralized error handling are enabled.
- Use HTTPS in production and store secrets in AWS Systems Manager Parameter Store or Secrets Manager.
