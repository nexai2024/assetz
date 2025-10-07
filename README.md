# Asset Management Dashboard - Next.js

A modern Internet Asset Management application built with Next.js 15, TypeScript, and Prisma.

## 🚀 Features

- **Multi-tenant SaaS Architecture**
- **Asset Monitoring & Health Checks**
- **Credential Management**
- **Real-time Dashboard**
- **Business Intelligence**
- **TypeScript Support**
- **Responsive Design**

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/asset_management"

# JWT Secret
JWT_SECRET="your-super-secret-jwt-key-here"

# Next.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-here"

# Environment
NODE_ENV="development"
```

### 3. Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Push database schema
npm run db:push

# (Optional) Seed the database
npm run db:seed
```

### 4. Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/      # Dashboard pages
│   └── api/              # API routes
├── components/            # React components
├── contexts/             # React contexts
├── services/             # API services
├── types/                # TypeScript types
└── lib/                  # Utilities
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push database schema
- `npm run db:studio` - Open Prisma Studio
- `npm run db:generate` - Generate Prisma client

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📚 API Endpoints

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout
- `GET /api/assets` - Get all assets
- `POST /api/assets` - Create asset
- `GET /api/credentials` - Get all credentials
- `POST /api/credentials` - Create credential
- `GET /api/health` - Health check

## 🔒 Authentication

The application uses JWT-based authentication with httpOnly cookies for security.

## 🎨 Styling

- **Tailwind CSS** for utility-first styling
- **Framer Motion** for animations
- **React Icons** for iconography

## 📊 Database

- **Prisma ORM** for database operations
- **PostgreSQL** as the primary database
- **Multi-tenant architecture** with tenant isolation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.