# Image Workflow SaaS — Complete Requirements Document

> **Version:** 1.0.0
> **Date:** 2026-03-25
> **Status:** Final — Ready for Implementation
> **Target:** AI Agent / Developer — execute each section sequentially, referencing IDs for traceability.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Architecture](#3-architecture)
4. [User Roles & Permissions](#4-user-roles--permissions)
5. [Database Schema](#5-database-schema)
6. [Module 1: Authentication & Authorization](#6-module-1-authentication--authorization)
7. [Module 2: Multi-Tenancy & Agency Onboarding](#7-module-2-multi-tenancy--agency-onboarding)
8. [Module 3: Plans, Pricing & Limits](#8-module-3-plans-pricing--limits)
9. [Module 4: Payment & Billing](#9-module-4-payment--billing)
10. [Module 5: User & Team Management](#10-module-5-user--team-management)
11. [Module 6: Task Management](#11-module-6-task-management)
12. [Module 7: Image Upload & Storage](#12-module-7-image-upload--storage)
13. [Module 8: Time Tracking](#13-module-8-time-tracking)
14. [Module 9: Productivity & Activity Monitoring](#14-module-9-productivity--activity-monitoring)
15. [Module 10: Analytics & Reporting](#15-module-10-analytics--reporting)
16. [Module 11: Notifications & Communication](#16-module-11-notifications--communication)
17. [Module 12: Super Admin Platform Management](#17-module-12-super-admin-platform-management)
18. [Module 13: Frontend — Shared Components & Layout](#18-module-13-frontend--shared-components--layout)
19. [Module 14: Frontend — Super Admin Panel](#19-module-14-frontend--super-admin-panel)
20. [Module 15: Frontend — Agency Admin Dashboard](#20-module-15-frontend--agency-admin-dashboard)
21. [Module 16: Frontend — Designer Dashboard](#21-module-16-frontend--designer-dashboard)
22. [Module 17: Electron Desktop App](#22-module-17-electron-desktop-app)
23. [Module 18: Security & Hardening](#23-module-18-security--hardening)
24. [Module 19: Testing](#24-module-19-testing)
25. [Module 20: DevOps & Deployment](#25-module-20-devops--deployment)
26. [Implementation Order](#26-implementation-order)
27. [Environment Variables](#27-environment-variables)
28. [API Route Map](#28-api-route-map)
29. [Glossary](#29-glossary)

---

## 1. Project Overview

**Product Name:** ImageFlow (working title)

**Description:** A multi-tenant SaaS platform for agencies that manage image-based design tasks. Agency admins create and assign image tasks to designers. Designers execute tasks with time tracking. The platform provides analytics, productivity monitoring, and an Electron desktop app that integrates with Photoshop.

**Business Model:** Subscription-based SaaS with tiered plans. Supports international payments (Stripe) and Bangladeshi payments (bKash). Managed by a super admin layer.

**Primary Users:**
- **Super Admin** — Platform owner. Manages all agencies, plans, billing, and platform configuration.
- **Agency Admin** — Agency owner. Manages their team, tasks, and subscription.
- **Designer** — Worker. Executes assigned tasks with time tracking and productivity monitoring.

---

## 2. Tech Stack

### Backend
| Component | Technology | Notes |
|-----------|-----------|-------|
| Runtime | Node.js (v20+) | LTS version |
| Framework | Express.js | REST API |
| Database | PostgreSQL (v15+) | Primary data store |
| ORM | Prisma | Schema migrations, type safety |
| Auth | JWT (access + refresh tokens) | jsonwebtoken + bcryptjs |
| Validation | Joi | Request validation |
| File Upload | Multer + Cloudinary | Local dev fallback to disk |
| Email | Nodemailer + SendGrid | Transactional emails |
| WebSocket | Socket.io | Real-time notifications |
| Logging | Winston | Structured JSON logs |
| Testing | Jest + Supertest | Unit + integration |
| Process Manager | PM2 | Production process management |

### Frontend
| Component | Technology | Notes |
|-----------|-----------|-------|
| Framework | React 18+ (Vite) | SPA |
| State | Redux Toolkit + RTK Query | API caching, state management |
| Styling | Tailwind CSS 3+ | Utility-first CSS |
| Routing | React Router v6 | Nested routes, guards |
| Charts | Recharts | Analytics dashboards |
| Forms | React Hook Form + Joi | Validation |
| Icons | Lucide React | Consistent icon set |
| Notifications | React Hot Toast | Toast notifications |
| Theme | CSS variables + Tailwind | Light/dark mode |

### Electron
| Component | Technology | Notes |
|-----------|-----------|-------|
| Framework | Electron 28+ | Desktop app |
| Auto-update | electron-updater | Silent updates |
| IPC | Electron IPC | Main/renderer communication |
| Crash Reporting | Sentry Electron | Error tracking |

### Infrastructure
| Component | Technology | Notes |
|-----------|-----------|-------|
| Containerization | Docker + Docker Compose | All services |
| Reverse Proxy | Nginx | Production |
| CI/CD | GitHub Actions | Automated pipeline |
| Monitoring | Sentry | Error tracking |
| Storage | Cloudinary (prod) / local (dev) | Image storage |

---

## 3. Architecture

### 3.1 Folder Structure — Backend

```
backend/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── src/
│   ├── config/
│   │   ├── index.js              # Environment config loader
│   │   ├── database.js           # Prisma client singleton
│   │   ├── cloudinary.js         # Cloudinary config
│   │   ├── email.js              # Email transport config
│   │   ├── stripe.js             # Stripe config
│   │   └── bkash.js              # bKash config
│   ├── middleware/
│   │   ├── auth.js               # JWT verification
│   │   ├── roles.js              # Role-based access control
│   │   ├── tenancy.js            # Multi-tenant scoping
│   │   ├── rateLimiter.js        # Rate limiting
│   │   ├── validate.js           # Request validation
│   │   ├── upload.js             # File upload handling
│   │   ├── errorHandler.js       # Global error handler
│   │   └── requestLogger.js      # Request logging
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.service.js
│   │   │   ├── auth.routes.js
│   │   │   └── auth.validation.js
│   │   ├── users/
│   │   │   ├── user.controller.js
│   │   │   ├── user.service.js
│   │   │   ├── user.routes.js
│   │   │   └── user.validation.js
│   │   ├── organizations/
│   │   │   ├── org.controller.js
│   │   │   ├── org.service.js
│   │   │   ├── org.routes.js
│   │   │   └── org.validation.js
│   │   ├── tasks/
│   │   │   ├── task.controller.js
│   │   │   ├── task.service.js
│   │   │   ├── task.routes.js
│   │   │   └── task.validation.js
│   │   ├── timeTracking/
│   │   │   ├── time.controller.js
│   │   │   ├── time.service.js
│   │   │   ├── time.routes.js
│   │   │   └── time.validation.js
│   │   ├── payments/
│   │   │   ├── payment.controller.js
│   │   │   ├── payment.service.js
│   │   │   ├── payment.routes.js
│   │   │   ├── stripe.webhook.js
│   │   │   └── bkash.webhook.js
│   │   ├── plans/
│   │   │   ├── plan.controller.js
│   │   │   ├── plan.service.js
│   │   │   ├── plan.routes.js
│   │   │   └── plan.validation.js
│   │   ├── analytics/
│   │   │   ├── analytics.controller.js
│   │   │   ├── analytics.service.js
│   │   │   └── analytics.routes.js
│   │   ├── notifications/
│   │   │   ├── notification.controller.js
│   │   │   ├── notification.service.js
│   │   │   ├── notification.routes.js
│   │   │   └── email.templates.js
│   │   ├── activityMonitor/
│   │   │   ├── activity.controller.js
│   │   │   ├── activity.service.js
│   │   │   └── activity.routes.js
│   │   └── superAdmin/
│   │       ├── superAdmin.controller.js
│   │       ├── superAdmin.service.js
│   │       ├── superAdmin.routes.js
│   │       └── superAdmin.validation.js
│   ├── utils/
│   │   ├── apiResponse.js        # Standardized response format
│   │   ├── apiError.js           # Custom error classes
│   │   ├── constants.js          # App constants, enums
│   │   ├── helpers.js            # Shared helper functions
│   │   └── pagination.js         # Pagination utility
│   ├── jobs/
│   │   ├── subscriptionChecker.js # Cron: check expired subscriptions
│   │   ├── reminderSender.js      # Cron: send renewal reminders
│   │   └── usageResetter.js       # Cron: reset monthly usage counters
│   ├── socket/
│   │   └── index.js              # WebSocket event handlers
│   └── app.js                    # Express app entry point
├── tests/
│   ├── unit/
│   ├── integration/
│   └── helpers/
├── uploads/                      # Local dev uploads
├── logs/                         # Winston log files
├── .env.example
├── Dockerfile
└── package.json
```

### 3.2 Folder Structure — Frontend

```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Table.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── Pagination.jsx
│   │   │   ├── ConfirmDialog.jsx
│   │   │   ├── FileUpload.jsx
│   │   │   ├── SearchInput.jsx
│   │   │   └── ThemeToggle.jsx
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Topbar.jsx
│   │   │   ├── MainLayout.jsx
│   │   │   └── AuthLayout.jsx
│   │   ├── charts/
│   │   │   ├── BarChart.jsx
│   │   │   ├── LineChart.jsx
│   │   │   ├── PieChart.jsx
│   │   │   └── StatCard.jsx
│   │   └── guards/
│   │       ├── AuthGuard.jsx
│   │       ├── RoleGuard.jsx
│   │       └── PlanGuard.jsx
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── ForgotPasswordPage.jsx
│   │   │   ├── ResetPasswordPage.jsx
│   │   │   └── VerifyEmailPage.jsx
│   │   ├── onboarding/
│   │   │   └── OnboardingWizard.jsx
│   │   ├── superAdmin/
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── AgenciesPage.jsx
│   │   │   ├── AgencyDetailPage.jsx
│   │   │   ├── PlansPage.jsx
│   │   │   ├── RevenuePage.jsx
│   │   │   ├── PlatformSettingsPage.jsx
│   │   │   ├── AuditLogPage.jsx
│   │   │   └── AnnouncementsPage.jsx
│   │   ├── admin/
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── TasksPage.jsx
│   │   │   ├── CreateTaskPage.jsx
│   │   │   ├── TaskDetailPage.jsx
│   │   │   ├── TeamPage.jsx
│   │   │   ├── InviteMemberPage.jsx
│   │   │   ├── AnalyticsPage.jsx
│   │   │   ├── SettingsPage.jsx
│   │   │   ├── BillingPage.jsx
│   │   │   └── ProductivityPage.jsx
│   │   ├── designer/
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── MyTasksPage.jsx
│   │   │   ├── TaskDetailPage.jsx
│   │   │   ├── TimeLogPage.jsx
│   │   │   └── ProfilePage.jsx
│   │   └── shared/
│   │       ├── NotFoundPage.jsx
│   │       └── MaintenancePage.jsx
│   ├── store/
│   │   ├── index.js              # Redux store configuration
│   │   ├── api/
│   │   │   └── apiSlice.js       # RTK Query base API
│   │   └── slices/
│   │       ├── authSlice.js
│   │       ├── themeSlice.js
│   │       ├── notificationSlice.js
│   │       └── socketSlice.js
│   ├── features/
│   │   ├── auth/
│   │   │   └── authApi.js        # RTK Query: auth endpoints
│   │   ├── tasks/
│   │   │   └── taskApi.js        # RTK Query: task endpoints
│   │   ├── users/
│   │   │   └── userApi.js        # RTK Query: user endpoints
│   │   ├── timeTracking/
│   │   │   └── timeApi.js        # RTK Query: time endpoints
│   │   ├── analytics/
│   │   │   └── analyticsApi.js   # RTK Query: analytics endpoints
│   │   ├── payments/
│   │   │   └── paymentApi.js     # RTK Query: payment endpoints
│   │   ├── organizations/
│   │   │   └── orgApi.js         # RTK Query: org endpoints
│   │   ├── notifications/
│   │   │   └── notificationApi.js
│   │   └── superAdmin/
│   │       └── superAdminApi.js  # RTK Query: super admin endpoints
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useSocket.js
│   │   ├── useTheme.js
│   │   ├── usePagination.js
│   │   └── useDebounce.js
│   ├── utils/
│   │   ├── constants.js
│   │   ├── helpers.js
│   │   ├── formatters.js
│   │   └── validators.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                 # Tailwind imports + CSS vars
├── tailwind.config.js
├── vite.config.js
├── postcss.config.js
├── .env.example
├── Dockerfile
└── package.json
```

### 3.3 Folder Structure — Electron

```
electron/
├── src/
│   ├── main/
│   │   ├── main.js               # Electron main process
│   │   ├── tray.js               # System tray management
│   │   ├── ipc.js                # IPC handlers
│   │   ├── taskWatcher.js        # Poll API for active task
│   │   ├── imageDownloader.js    # Download task images
│   │   ├── photoshopLauncher.js  # Open image in Photoshop
│   │   ├── activityTracker.js    # Track active window/app
│   │   ├── websiteBlocker.js     # Block configured websites
│   │   ├── idleDetector.js       # Detect user idle time
│   │   ├── screenshotCapture.js  # Periodic screenshots
│   │   ├── offlineQueue.js       # Queue events when offline
│   │   └── autoUpdater.js        # Auto-update handler
│   ├── renderer/
│   │   ├── index.html
│   │   ├── app.jsx               # Mini React UI
│   │   └── styles.css
│   └── preload.js                # Context bridge
├── assets/
│   └── icons/
├── .env.example
├── forge.config.js
├── package.json
└── README.md
```

### 3.4 API Response Format

All API responses MUST follow this structure:

```json
// Success
{
  "success": true,
  "message": "Task created successfully",
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}

// Error
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Email is required" }
  ],
  "stack": "..." // Only in development
}
```

### 3.5 Authentication Header Format

```
Authorization: Bearer <access_token>
X-Refresh-Token: <refresh_token>    // Only on token refresh
```

---

## 4. User Roles & Permissions

### 4.1 Role Hierarchy

```
SUPER_ADMIN (platform level)
  └── AGENCY_ADMIN (tenant level)
        └── DESIGNER (tenant level)
```

### 4.2 Permission Matrix

| Action | SUPER_ADMIN | AGENCY_ADMIN | DESIGNER |
|--------|:-----------:|:------------:|:--------:|
| **Platform** | | | |
| Manage all agencies | YES | NO | NO |
| Manage plans & pricing | YES | NO | NO |
| View platform revenue | YES | NO | NO |
| Platform settings | YES | NO | NO |
| View audit logs (global) | YES | NO | NO |
| Manage announcements | YES | NO | NO |
| Impersonate agency admin | YES | NO | NO |
| Suspend/reactivate agency | YES | NO | NO |
| Manage coupons | YES | NO | NO |
| **Agency** | | | |
| View own agency data | via impersonate | YES | NO |
| Invite/remove designers | NO | YES | NO |
| Create/edit/delete tasks | NO | YES | NO |
| Assign tasks to designers | NO | YES | NO |
| View all agency tasks | NO | YES | NO |
| View agency analytics | NO | YES | NO |
| Manage subscription | NO | YES | NO |
| Configure blocked websites | NO | YES | NO |
| View activity reports | NO | YES | NO |
| View audit logs (agency) | NO | YES | NO |
| Export reports | NO | YES | NO |
| **Designer** | | | |
| View assigned tasks | NO | NO | YES |
| Update task status | NO | NO | YES |
| Start/finish time tracking | NO | NO | YES |
| Add task comments | NO | YES | YES |
| View own time logs | NO | NO | YES |
| Update own profile | NO | YES | YES |
| Accept monitoring consent | NO | NO | YES |

### 4.3 Role Constants

```javascript
// File: src/utils/constants.js
const ROLES = {
  SUPER_ADMIN: 'super_admin',
  AGENCY_ADMIN: 'agency_admin',
  DESIGNER: 'designer'
};

const TASK_STATUS = {
  TODO: 'todo',
  IN_PROGRESS: 'in_progress',
  IN_REVIEW: 'in_review',
  REVISION: 'revision',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

const SUBSCRIPTION_STATUS = {
  TRIALING: 'trialing',
  ACTIVE: 'active',
  PAST_DUE: 'past_due',
  CANCELLED: 'cancelled',
  SUSPENDED: 'suspended'
};

const PAYMENT_GATEWAY = {
  STRIPE: 'stripe',
  BKASH: 'bkash'
};

const TASK_PRIORITY = {
  LOW: 'low',
  NORMAL: 'normal',
  HIGH: 'high',
  CRITICAL: 'critical'
};
```

---

## 5. Database Schema

### 5.1 Complete Prisma Schema

> **INSTRUCTION:** Create file `prisma/schema.prisma` with the following schema. Run `npx prisma migrate dev --name init` after creation.

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ==================== PLATFORM LEVEL ====================

model SuperAdmin {
  id            String   @id @default(uuid())
  email         String   @unique
  password      String
  name          String
  twoFactorSecret String?
  twoFactorEnabled Boolean @default(false)
  isActive      Boolean  @default(true)
  lastLoginAt   DateTime?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  auditLogs     AuditLog[]

  @@map("super_admins")
}

model Plan {
  id              String   @id @default(uuid())
  name            String   @unique
  slug            String   @unique
  description     String?
  priceMonthlyUsd Decimal  @db.Decimal(10, 2)
  priceYearlyUsd  Decimal  @db.Decimal(10, 2)
  priceMonthlyBdt Decimal  @db.Decimal(10, 2)
  priceYearlyBdt  Decimal  @db.Decimal(10, 2)
  maxUsers        Int
  maxTasksPerMonth Int
  maxStorageMb    Int
  features        Json     // { analytics: true, electron: true, activityMonitor: true }
  trialDays       Int      @default(14)
  isActive        Boolean  @default(true)
  sortOrder       Int      @default(0)
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  organizations   Organization[]

  @@map("plans")
}

model Coupon {
  id            String    @id @default(uuid())
  code          String    @unique
  discountType  String    // 'percentage' | 'fixed'
  discountValue Decimal   @db.Decimal(10, 2)
  currency      String?   // null for percentage, 'USD'/'BDT' for fixed
  maxUses       Int?
  currentUses   Int       @default(0)
  validFrom     DateTime  @default(now())
  expiresAt     DateTime?
  isActive      Boolean   @default(true)
  createdAt     DateTime  @default(now())

  subscriptions Subscription[]

  @@map("coupons")
}

model Announcement {
  id        String    @id @default(uuid())
  title     String
  body      String
  type      String    // 'info' | 'warning' | 'critical'
  startsAt  DateTime  @default(now())
  endsAt    DateTime?
  isActive  Boolean   @default(true)
  createdBy String
  createdAt DateTime  @default(now())

  @@map("announcements")
}

model PlatformSetting {
  key       String   @id
  value     String
  updatedBy String?
  updatedAt DateTime @updatedAt

  @@map("platform_settings")
}

// ==================== TENANT LEVEL ====================

model Organization {
  id              String   @id @default(uuid())
  name            String
  slug            String   @unique
  logo            String?
  email           String
  phone           String?
  timezone        String   @default("UTC")
  status          String   @default("active") // active | suspended | cancelled
  planId          String
  onboardingCompleted Boolean @default(false)
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  plan            Plan     @relation(fields: [planId], references: [id])
  users           User[]
  tasks           Task[]
  invitations     Invitation[]
  subscriptions   Subscription[]
  usageRecords    UsageRecord[]
  blockedWebsites BlockedWebsite[]
  auditLogs       AuditLog[]
  notifications   Notification[]

  @@index([status])
  @@index([planId])
  @@map("organizations")
}

model User {
  id              String    @id @default(uuid())
  email           String    @unique
  password        String
  name            String
  avatar          String?
  role            String    // 'agency_admin' | 'designer'
  organizationId  String
  isActive        Boolean   @default(true)
  isEmailVerified Boolean   @default(false)
  emailVerifyToken String?
  passwordResetToken String?
  passwordResetExpires DateTime?
  lastLoginAt     DateTime?
  failedLoginAttempts Int   @default(0)
  lockedUntil     DateTime?
  monitoringConsent Boolean @default(false)
  monitoringConsentAt DateTime?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt

  organization    Organization @relation(fields: [organizationId], references: [id])
  assignedTasks   Task[]       @relation("AssignedTo")
  createdTasks    Task[]       @relation("CreatedBy")
  timeLogs        TimeLog[]
  activityLogs    ActivityLog[]
  screenshots     Screenshot[]
  taskComments    TaskComment[]
  refreshTokens   RefreshToken[]
  notifications   Notification[] @relation("NotificationRecipient")
  auditLogs       AuditLog[]

  @@index([organizationId])
  @@index([role])
  @@index([email])
  @@map("users")
}

model RefreshToken {
  id        String   @id @default(uuid())
  token     String   @unique
  userId    String
  expiresAt DateTime
  isRevoked Boolean  @default(false)
  createdAt DateTime @default(now())

  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([token])
  @@map("refresh_tokens")
}

model Invitation {
  id             String    @id @default(uuid())
  email          String
  role           String    @default("designer")
  organizationId String
  token          String    @unique
  invitedBy      String
  expiresAt      DateTime
  acceptedAt     DateTime?
  createdAt      DateTime  @default(now())

  organization   Organization @relation(fields: [organizationId], references: [id])

  @@index([token])
  @@index([organizationId])
  @@map("invitations")
}

// ==================== TASK MANAGEMENT ====================

model Task {
  id             String    @id @default(uuid())
  title          String
  description    String?
  imageUrl       String?
  imagePublicId  String?   // Cloudinary public ID for deletion
  status         String    @default("todo") // todo | in_progress | in_review | revision | completed | cancelled
  priority       String    @default("normal") // low | normal | high | critical
  dueDate        DateTime?
  assignedToId   String?
  createdById    String
  organizationId String
  version        Int       @default(1)
  completedAt    DateTime?
  createdAt      DateTime  @default(now())
  updatedAt      DateTime  @updatedAt

  assignedTo     User?        @relation("AssignedTo", fields: [assignedToId], references: [id])
  createdBy      User         @relation("CreatedBy", fields: [createdById], references: [id])
  organization   Organization @relation(fields: [organizationId], references: [id])
  timeLogs       TimeLog[]
  comments       TaskComment[]
  revisions      TaskRevision[]
  activityLogs   ActivityLog[]

  @@index([organizationId])
  @@index([assignedToId])
  @@index([status])
  @@index([priority])
  @@index([createdById])
  @@index([organizationId, status])
  @@index([assignedToId, status])
  @@map("tasks")
}

model TaskComment {
  id        String   @id @default(uuid())
  content   String
  taskId    String
  userId    String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  task      Task     @relation(fields: [taskId], references: [id], onDelete: Cascade)
  user      User     @relation(fields: [userId], references: [id])

  @@index([taskId])
  @@map("task_comments")
}

model TaskRevision {
  id          String   @id @default(uuid())
  taskId      String
  version     Int
  imageUrl    String
  imagePublicId String?
  note        String?
  uploadedBy  String
  createdAt   DateTime @default(now())

  task        Task     @relation(fields: [taskId], references: [id], onDelete: Cascade)

  @@index([taskId])
  @@map("task_revisions")
}

// ==================== TIME TRACKING ====================

model TimeLog {
  id          String    @id @default(uuid())
  userId      String
  taskId      String
  startTime   DateTime  @default(now())
  endTime     DateTime?
  durationMin Int?      // Calculated on end: round((endTime - startTime) / 60000)
  isActive    Boolean   @default(true)
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  user        User      @relation(fields: [userId], references: [id])
  task        Task      @relation(fields: [taskId], references: [id])

  @@index([userId, isActive])
  @@index([taskId])
  @@index([userId, taskId])
  @@map("time_logs")
}

// ==================== ACTIVITY MONITORING ====================

model ActivityLog {
  id           String   @id @default(uuid())
  userId       String
  organizationId String
  taskId       String?
  appName      String
  windowTitle  String?
  durationSec  Int
  isProductive Boolean  @default(true)
  recordedAt   DateTime @default(now())

  user         User         @relation(fields: [userId], references: [id])
  task         Task?        @relation(fields: [taskId], references: [id])

  @@index([userId, recordedAt])
  @@index([organizationId, recordedAt])
  @@map("activity_logs")
}

model Screenshot {
  id           String   @id @default(uuid())
  userId       String
  organizationId String
  taskId       String?
  imagePath    String
  capturedAt   DateTime @default(now())

  user         User     @relation(fields: [userId], references: [id])

  @@index([userId, capturedAt])
  @@map("screenshots")
}

model BlockedWebsite {
  id             String   @id @default(uuid())
  organizationId String
  url            String
  isActive       Boolean  @default(true)
  createdBy      String
  createdAt      DateTime @default(now())

  organization   Organization @relation(fields: [organizationId], references: [id])

  @@unique([organizationId, url])
  @@map("blocked_websites")
}

model BlockedAttempt {
  id           String   @id @default(uuid())
  userId       String
  organizationId String
  urlAttempted String
  blockedAt    DateTime @default(now())

  @@index([userId, blockedAt])
  @@index([organizationId, blockedAt])
  @@map("blocked_attempts")
}

// ==================== BILLING & PAYMENTS ====================

model Subscription {
  id                   String    @id @default(uuid())
  organizationId       String
  planId               String
  gateway              String    // 'stripe' | 'bkash'
  gatewaySubscriptionId String?  // Stripe subscription ID
  currency             String    // 'USD' | 'BDT'
  amount               Decimal   @db.Decimal(10, 2)
  billingCycle         String    // 'monthly' | 'yearly'
  status               String    @default("trialing") // trialing | active | past_due | cancelled | suspended
  trialEndsAt          DateTime?
  currentPeriodStart   DateTime
  currentPeriodEnd     DateTime
  cancelledAt          DateTime?
  couponId             String?
  autoRenew            Boolean   @default(true)
  createdAt            DateTime  @default(now())
  updatedAt            DateTime  @updatedAt

  organization         Organization @relation(fields: [organizationId], references: [id])
  coupon               Coupon?      @relation(fields: [couponId], references: [id])
  payments             Payment[]

  @@index([organizationId])
  @@index([status])
  @@index([currentPeriodEnd])
  @@map("subscriptions")
}

model Payment {
  id                   String    @id @default(uuid())
  subscriptionId       String
  organizationId       String
  gateway              String    // 'stripe' | 'bkash'
  gatewayTransactionId String?
  amount               Decimal   @db.Decimal(10, 2)
  currency             String    // 'USD' | 'BDT'
  status               String    // 'pending' | 'success' | 'failed' | 'refunded'
  paidAt               DateTime?
  failureReason        String?
  metadata             Json?
  createdAt            DateTime  @default(now())

  subscription         Subscription @relation(fields: [subscriptionId], references: [id])
  refunds              Refund[]

  @@index([organizationId])
  @@index([subscriptionId])
  @@index([gateway, status])
  @@map("payments")
}

model Refund {
  id              String    @id @default(uuid())
  paymentId       String
  amount          Decimal   @db.Decimal(10, 2)
  reason          String?
  gatewayRefundId String?
  status          String    // 'pending' | 'processed' | 'failed'
  processedAt     DateTime?
  createdAt       DateTime  @default(now())

  payment         Payment   @relation(fields: [paymentId], references: [id])

  @@index([paymentId])
  @@map("refunds")
}

model PaymentMethod {
  id                 String   @id @default(uuid())
  organizationId     String
  gateway            String   // 'stripe' | 'bkash'
  gatewayCustomerId  String?  // Stripe customer ID
  identifier         String   // Last 4 digits or bKash phone number
  isDefault          Boolean  @default(false)
  metadata           Json?
  createdAt          DateTime @default(now())

  @@index([organizationId])
  @@map("payment_methods")
}

model RenewalReminder {
  id             String    @id @default(uuid())
  organizationId String
  subscriptionId String
  remindAt       DateTime
  sentAt         DateTime?
  status         String    @default("pending") // pending | sent | skipped
  createdAt      DateTime  @default(now())

  @@index([status, remindAt])
  @@map("renewal_reminders")
}

// ==================== USAGE & LIMITS ====================

model UsageRecord {
  id             String   @id @default(uuid())
  organizationId String
  metric         String   // 'users' | 'tasks_this_month' | 'storage_mb'
  currentValue   Int      @default(0)
  limitValue     Int
  periodStart    DateTime
  periodEnd      DateTime
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt

  organization   Organization @relation(fields: [organizationId], references: [id])

  @@unique([organizationId, metric, periodStart])
  @@index([organizationId])
  @@map("usage_records")
}

// ==================== NOTIFICATIONS ====================

model Notification {
  id             String    @id @default(uuid())
  recipientId    String
  organizationId String?
  type           String    // 'task_assigned' | 'task_commented' | 'payment_success' | 'payment_failed' | 'subscription_expiring' | 'limit_warning'
  title          String
  message        String
  data           Json?     // { taskId: '...', paymentId: '...' }
  isRead         Boolean   @default(false)
  readAt         DateTime?
  createdAt      DateTime  @default(now())

  recipient      User         @relation("NotificationRecipient", fields: [recipientId], references: [id])
  organization   Organization? @relation(fields: [organizationId], references: [id])

  @@index([recipientId, isRead])
  @@index([organizationId])
  @@map("notifications")
}

// ==================== AUDIT ====================

model AuditLog {
  id             String   @id @default(uuid())
  actorType      String   // 'super_admin' | 'agency_admin' | 'designer' | 'system'
  actorId        String?
  organizationId String?
  action         String   // 'user.created' | 'task.assigned' | 'subscription.cancelled' | etc.
  targetType     String?  // 'user' | 'task' | 'organization' | etc.
  targetId       String?
  metadata       Json?
  ipAddress      String?
  userAgent      String?
  createdAt      DateTime @default(now())

  superAdmin     SuperAdmin?   @relation(fields: [actorId], references: [id])
  user           User?         @relation(fields: [actorId], references: [id], map: "audit_logs_user_fkey")
  organization   Organization? @relation(fields: [organizationId], references: [id])

  @@index([actorType, actorId])
  @@index([organizationId, createdAt])
  @@index([action])
  @@index([createdAt])
  @@map("audit_logs")
}
```

---

## 6. Module 1: Authentication & Authorization

### REQ-AUTH-001: User Registration (Agency Admin)

**Endpoint:** `POST /api/v1/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@agency.com",
  "password": "SecureP@ss123",
  "organizationName": "Creative Agency",
  "timezone": "Asia/Dhaka"
}
```

**Business Logic:**
1. Validate all fields (name: 2-100 chars, email: valid format, password: min 8 chars + 1 uppercase + 1 number + 1 special char).
2. Check email uniqueness across all users.
3. Hash password with bcryptjs (salt rounds: 12).
4. Create organization with status `active`, generate unique slug from org name.
5. Create user with role `agency_admin`, `isEmailVerified: false`.
6. Find the free plan (or default plan) and assign it to the organization.
7. Create initial usage records for the organization based on plan limits.
8. Generate email verification token (crypto.randomBytes(32), hex).
9. Send verification email with link: `{FRONTEND_URL}/verify-email?token={token}`.
10. Return success message (do NOT return tokens — user must verify email first).

**Response (201):**
```json
{
  "success": true,
  "message": "Registration successful. Please verify your email."
}
```

**Errors:**
- 409: Email already registered.
- 422: Validation errors.

---

### REQ-AUTH-002: Email Verification

**Endpoint:** `POST /api/v1/auth/verify-email`

**Request Body:**
```json
{
  "token": "abc123hex..."
}
```

**Business Logic:**
1. Find user by `emailVerifyToken`.
2. If not found → 400 "Invalid or expired verification token".
3. Set `isEmailVerified: true`, clear `emailVerifyToken`.
4. Return access + refresh tokens so user is logged in automatically.

---

### REQ-AUTH-003: User Login

**Endpoint:** `POST /api/v1/auth/login`

**Request Body:**
```json
{
  "email": "john@agency.com",
  "password": "SecureP@ss123"
}
```

**Business Logic:**
1. Find user by email. If not found → 401 "Invalid credentials" (do not reveal whether email exists).
2. Check `lockedUntil` — if locked and not expired → 423 "Account locked. Try again after {time}".
3. Compare password with bcrypt. If mismatch:
   a. Increment `failedLoginAttempts`.
   b. If `failedLoginAttempts >= 5` → set `lockedUntil` to now + 30 minutes.
   c. Return 401 "Invalid credentials".
4. If password matches:
   a. Reset `failedLoginAttempts` to 0, clear `lockedUntil`.
   b. Check `isEmailVerified` — if false → 403 "Please verify your email first".
   c. Check `isActive` — if false → 403 "Account deactivated. Contact your admin".
   d. Check organization status — if suspended → 403 "Your organization has been suspended".
5. Generate access token (JWT, 15 min expiry) with payload: `{ userId, role, organizationId }`.
6. Generate refresh token (crypto random, 7 day expiry), store in `refresh_tokens` table.
7. Update `lastLoginAt`.
8. Create audit log entry: `user.login`.
9. Return tokens + user data (excluding password).

**Access Token Payload:**
```json
{
  "userId": "uuid",
  "role": "agency_admin",
  "organizationId": "uuid",
  "iat": 1234567890,
  "exp": 1234568790
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@agency.com",
      "role": "agency_admin",
      "avatar": null,
      "organization": {
        "id": "uuid",
        "name": "Creative Agency",
        "slug": "creative-agency"
      }
    },
    "accessToken": "eyJhbGciOi...",
    "refreshToken": "a1b2c3d4..."
  }
}
```

---

### REQ-AUTH-004: Super Admin Login

**Endpoint:** `POST /api/v1/auth/super-admin/login`

**Request Body:**
```json
{
  "email": "admin@imageflow.com",
  "password": "SuperSecure123!",
  "twoFactorCode": "123456"
}
```

**Business Logic:**
1. Find super admin by email.
2. Validate password.
3. If 2FA enabled, validate TOTP code.
4. Generate access token with payload: `{ superAdminId, role: 'super_admin' }`.
5. Generate refresh token.
6. Token expiry: access = 15 min, refresh = 24 hours (shorter for super admin).
7. Create audit log.

---

### REQ-AUTH-005: Token Refresh

**Endpoint:** `POST /api/v1/auth/refresh`

**Request Body:**
```json
{
  "refreshToken": "a1b2c3d4..."
}
```

**Business Logic:**
1. Find refresh token in database.
2. Check `isRevoked` — if true → 401 "Token revoked".
3. Check `expiresAt` — if expired → 401 "Token expired".
4. Revoke the old refresh token (rotation).
5. Generate new access token + new refresh token.
6. Store new refresh token.
7. Return both tokens.

---

### REQ-AUTH-006: Logout

**Endpoint:** `POST /api/v1/auth/logout`

**Headers:** `Authorization: Bearer <token>`

**Business Logic:**
1. Revoke the refresh token associated with this session.
2. Return success.

---

### REQ-AUTH-007: Forgot Password

**Endpoint:** `POST /api/v1/auth/forgot-password`

**Request Body:**
```json
{
  "email": "john@agency.com"
}
```

**Business Logic:**
1. Find user by email.
2. If not found → still return 200 (do not reveal email existence).
3. Generate `passwordResetToken` (crypto.randomBytes(32), hex).
4. Set `passwordResetExpires` to now + 1 hour.
5. Send reset email with link: `{FRONTEND_URL}/reset-password?token={token}`.
6. Return 200.

---

### REQ-AUTH-008: Reset Password

**Endpoint:** `POST /api/v1/auth/reset-password`

**Request Body:**
```json
{
  "token": "abc123hex...",
  "newPassword": "NewSecureP@ss456"
}
```

**Business Logic:**
1. Find user by `passwordResetToken` where `passwordResetExpires > now`.
2. If not found → 400 "Invalid or expired reset token".
3. Hash new password.
4. Update password, clear reset token and expiry.
5. Revoke ALL refresh tokens for this user (force re-login everywhere).
6. Return success.

---

### REQ-AUTH-009: Auth Middleware

**File:** `src/middleware/auth.js`

**Logic:**
1. Extract token from `Authorization: Bearer <token>` header.
2. If missing → 401 "Access token required".
3. Verify JWT. If invalid/expired → 401 "Invalid or expired token".
4. Fetch user from database by `userId` from payload.
5. If user not found, inactive, or org suspended → 401.
6. Attach `req.user = { id, role, organizationId }` to request.
7. Call `next()`.

---

### REQ-AUTH-010: Role Middleware

**File:** `src/middleware/roles.js`

```javascript
// Usage: router.get('/tasks', auth, authorize('agency_admin', 'designer'), controller)
const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ success: false, message: 'Insufficient permissions' });
  }
  next();
};
```

---

### REQ-AUTH-011: Tenant Scoping Middleware

**File:** `src/middleware/tenancy.js`

**Logic:**
1. For all non-super-admin requests, automatically scope database queries to `req.user.organizationId`.
2. Attach `req.organizationId` to every request.
3. All service layer queries MUST include `organizationId` in WHERE clauses.
4. This prevents cross-tenant data access.

---

### REQ-AUTH-012: Rate Limiting

**File:** `src/middleware/rateLimiter.js`

**Rules:**
| Endpoint Group | Window | Max Requests |
|----------------|--------|-------------|
| Auth endpoints (login, register) | 15 min | 10 |
| Password reset | 1 hour | 3 |
| API (authenticated) | 1 min | 100 |
| File upload | 1 min | 10 |

Use `express-rate-limit` with `rate-limit-redis` for production (or in-memory for MVP).

---

## 7. Module 2: Multi-Tenancy & Agency Onboarding

### REQ-ORG-001: Onboarding Flow

After email verification, redirect user to onboarding wizard. This is a frontend multi-step form backed by API calls.

**Step 1 — Organization Setup (already done at registration):**
- Organization name and timezone are captured at registration.

**Step 2 — Choose Plan:**
- Fetch available plans: `GET /api/v1/plans`
- Display plan cards with features and pricing.
- User selects a plan.
- If free plan → activate immediately.
- If paid plan → proceed to payment step.

**Step 3 — Payment (if paid plan):**
- Select payment method: Stripe or bKash.
- Stripe: redirect to Stripe Checkout or use Stripe Elements inline.
- bKash: redirect to bKash Checkout URL.
- On success → create subscription, activate plan.

**Step 4 — Invite Team:**
- Show invite form: email + role (designer).
- `POST /api/v1/invitations` for each invite.
- Skip option available.

**Step 5 — Complete:**
- Mark `onboardingCompleted: true` on organization.
- Redirect to admin dashboard.

---

### REQ-ORG-002: Organization Profile

**Endpoint:** `GET /api/v1/organizations/me`

Returns current user's organization details including plan, usage, and settings.

**Endpoint:** `PATCH /api/v1/organizations/me`

**Updatable fields:** `name`, `logo`, `timezone`, `phone`.

**Authorization:** `agency_admin` only.

---

## 8. Module 3: Plans, Pricing & Limits

### REQ-PLAN-001: List Plans (Public)

**Endpoint:** `GET /api/v1/plans`

**Response:** Array of active plans sorted by `sortOrder`. Include pricing in both USD and BDT.

No authentication required (used on pricing page and onboarding).

---

### REQ-PLAN-002: Plan Management (Super Admin)

**Endpoints:**
- `POST /api/v1/super-admin/plans` — Create plan
- `GET /api/v1/super-admin/plans` — List all plans (including inactive)
- `GET /api/v1/super-admin/plans/:id` — Get plan details with subscriber count
- `PATCH /api/v1/super-admin/plans/:id` — Update plan
- `DELETE /api/v1/super-admin/plans/:id` — Soft deactivate (set `isActive: false`)

**Validation:**
- Cannot delete a plan that has active subscribers. Must migrate them first.
- Price changes only affect new subscribers (existing keep their rate until renewal).

---

### REQ-PLAN-003: Usage Tracking & Enforcement

**Service:** `src/modules/plans/usage.service.js`

**Tracked Metrics:**
| Metric | How Counted | Enforced At |
|--------|-------------|-------------|
| `users` | Count of active users in org | User invitation/creation |
| `tasks_this_month` | Tasks created in current billing period | Task creation |
| `storage_mb` | Sum of uploaded file sizes | Image upload |

**Enforcement Logic:**
1. Before creating a user: check `users` count < plan `maxUsers`. If exceeded → 403 "User limit reached. Upgrade your plan."
2. Before creating a task: check `tasks_this_month` < plan `maxTasksPerMonth`. If exceeded → 403 "Monthly task limit reached."
3. Before uploading: check `storage_mb` + new file size < plan `maxStorageMb`. If exceeded → 403 "Storage limit reached."

**Usage Warning Notifications:**
- At 80% of any limit → send in-app notification to agency admin.
- At 100% → block the action + notify.

---

### REQ-PLAN-004: Coupon Management (Super Admin)

**Endpoints:**
- `POST /api/v1/super-admin/coupons` — Create coupon
- `GET /api/v1/super-admin/coupons` — List coupons
- `PATCH /api/v1/super-admin/coupons/:id` — Update coupon
- `DELETE /api/v1/super-admin/coupons/:id` — Deactivate coupon

**Apply Coupon:**
- `POST /api/v1/payments/apply-coupon` — Validate and apply coupon code during checkout.
- Check: `isActive`, `expiresAt > now`, `currentUses < maxUses`.
- Return discounted price.

---

## 9. Module 4: Payment & Billing

### REQ-PAY-001: Stripe Integration

**Checkout Flow:**
1. Agency admin selects plan and billing cycle.
2. Frontend calls `POST /api/v1/payments/stripe/create-checkout`.
3. Backend creates Stripe Checkout Session with:
   - Price based on plan + billing cycle.
   - Coupon if applied.
   - `success_url` and `cancel_url`.
   - Metadata: `{ organizationId, planId }`.
4. Return Stripe Checkout URL.
5. Frontend redirects to Stripe.
6. On success → Stripe fires webhook.

**Webhook Handler:** `POST /api/v1/webhooks/stripe`

**Events to Handle:**
| Event | Action |
|-------|--------|
| `checkout.session.completed` | Create subscription, activate plan, update usage limits |
| `invoice.payment_succeeded` | Update payment record, extend subscription period |
| `invoice.payment_failed` | Set subscription to `past_due`, notify admin, start grace period (7 days) |
| `customer.subscription.deleted` | Set subscription to `cancelled`, downgrade to free plan |
| `charge.refunded` | Create refund record, notify admin |

**Webhook Security:** Verify Stripe signature using `stripe.webhooks.constructEvent()`.

---

### REQ-PAY-002: bKash Integration

**Checkout Flow:**
1. Agency admin selects plan and chooses bKash.
2. Frontend calls `POST /api/v1/payments/bkash/create-payment`.
3. Backend calls bKash Checkout API:
   - Grant token: `POST /tokenized/checkout/token/grant`
   - Create payment: `POST /tokenized/checkout/create`
   - Returns `bkashURL`.
4. Frontend redirects to bKash payment page.
5. User completes payment on bKash.
6. bKash redirects to callback URL.
7. Backend executes payment: `POST /tokenized/checkout/execute`
8. On success → create subscription, activate plan.

**bKash Callback Handler:** `GET /api/v1/webhooks/bkash/callback`

**Recurring Payment (bKash):**
- bKash does NOT support auto-recurring natively.
- Strategy: **Manual renewal with reminders.**
  1. 7 days before expiry → send email + in-app notification: "Your subscription expires on {date}. Please renew."
  2. 3 days before → second reminder.
  3. 1 day before → final reminder.
  4. On expiry → set status to `past_due`, give 7-day grace period.
  5. After grace period → downgrade to free plan.

**Cron Job:** `subscriptionChecker.js` — runs daily at midnight, checks for expiring bKash subscriptions and sends reminders.

---

### REQ-PAY-003: Subscription Management

**Endpoints:**
- `GET /api/v1/subscriptions/current` — Get current subscription (agency admin).
- `POST /api/v1/subscriptions/upgrade` — Upgrade plan.
- `POST /api/v1/subscriptions/downgrade` — Downgrade plan (effective at period end).
- `POST /api/v1/subscriptions/cancel` — Cancel subscription (effective at period end).
- `POST /api/v1/subscriptions/reactivate` — Reactivate cancelled subscription (before period end).

**Upgrade Logic:**
1. Calculate prorated amount for remaining period.
2. Charge difference via original payment gateway.
3. Update plan limits immediately.
4. Update usage records.

**Downgrade Logic:**
1. Schedule downgrade for end of current period.
2. At period end, check if current usage exceeds new plan limits.
3. If storage exceeds → do NOT downgrade, notify admin to reduce storage.
4. If users exceed → downgrade, but flag excess users for admin to deactivate.

---

### REQ-PAY-004: Invoice & Billing History

**Endpoints:**
- `GET /api/v1/payments/history` — List payments for current org (paginated).
- `GET /api/v1/payments/:id/invoice` — Get invoice details.

**Invoice Data:**
```json
{
  "invoiceNumber": "INV-2026-00042",
  "organizationName": "Creative Agency",
  "planName": "Pro",
  "amount": 49.00,
  "currency": "USD",
  "billingCycle": "monthly",
  "paidAt": "2026-03-25T10:30:00Z",
  "gateway": "stripe",
  "status": "success"
}
```

---

## 10. Module 5: User & Team Management

### REQ-USER-001: Invite Designer

**Endpoint:** `POST /api/v1/invitations`

**Authorization:** `agency_admin`

**Request Body:**
```json
{
  "email": "designer@email.com",
  "role": "designer"
}
```

**Business Logic:**
1. Check user limit against plan. If exceeded → 403.
2. Check email not already in organization.
3. Check no pending invitation for this email.
4. Generate invitation token (crypto.randomBytes(32), hex).
5. Set expiry: 7 days.
6. Store invitation.
7. Send invitation email with link: `{FRONTEND_URL}/accept-invite?token={token}`.
8. Return success.

---

### REQ-USER-002: Accept Invitation

**Endpoint:** `POST /api/v1/invitations/accept`

**Request Body:**
```json
{
  "token": "invitation_token_hex",
  "name": "Jane Designer",
  "password": "SecureP@ss123"
}
```

**Business Logic:**
1. Find invitation by token where `expiresAt > now` and `acceptedAt IS NULL`.
2. If not found → 400 "Invalid or expired invitation".
3. Re-check user limit (could have changed since invite was sent).
4. Create user with `role: designer`, `organizationId` from invitation, `isEmailVerified: true`.
5. Set `acceptedAt` on invitation.
6. Increment org usage `users` count.
7. Generate tokens, return user data + tokens.

---

### REQ-USER-003: List Team Members

**Endpoint:** `GET /api/v1/users`

**Authorization:** `agency_admin`

**Query Params:** `?page=1&limit=20&role=designer&search=jane&isActive=true`

**Response:** Paginated list of users in the organization.

---

### REQ-USER-004: Deactivate/Reactivate User

**Endpoint:** `PATCH /api/v1/users/:id/status`

**Authorization:** `agency_admin`

**Request Body:**
```json
{
  "isActive": false
}
```

**Business Logic:**
1. Cannot deactivate yourself.
2. If deactivating:
   a. Set `isActive: false`.
   b. Revoke all refresh tokens for this user.
   c. Unassign from any `todo` or `in_progress` tasks (set `assignedToId: null`, status back to `todo`).
   d. Stop any active time tracking (set `endTime: now`, `isActive: false`).
   e. Decrement org usage `users` count.
3. If reactivating:
   a. Check user limit. If exceeded → 403.
   b. Set `isActive: true`.
   c. Increment usage count.

---

### REQ-USER-005: Update Profile

**Endpoint:** `PATCH /api/v1/users/profile`

**Authorization:** Any authenticated user.

**Updatable fields:** `name`, `avatar` (file upload), `password` (requires `currentPassword`).

---

### REQ-USER-006: Monitoring Consent

**Endpoint:** `POST /api/v1/users/monitoring-consent`

**Authorization:** `designer`

**Business Logic:**
1. Set `monitoringConsent: true`, `monitoringConsentAt: now`.
2. This must be accepted before the Electron app starts tracking.
3. Consent is required only once but can be viewed anytime.

---

## 11. Module 6: Task Management

### REQ-TASK-001: Create Task

**Endpoint:** `POST /api/v1/tasks`

**Authorization:** `agency_admin`

**Request:** `multipart/form-data`
```
title: "Product Photo Retouching"         (required, 3-200 chars)
description: "Remove background and..."    (optional, max 2000 chars)
image: <file>                              (optional, max 25MB, jpg/png/psd/tiff)
imageUrl: "https://..."                    (optional, alternative to file upload)
assignedToId: "user-uuid"                  (optional)
priority: "high"                           (optional, default: "normal")
dueDate: "2026-04-01T00:00:00Z"           (optional)
```

**Business Logic:**
1. Check monthly task limit. If exceeded → 403.
2. If `image` file provided:
   a. Validate file type (MIME check, not just extension): `image/jpeg`, `image/png`, `image/tiff`, `application/x-photoshop`.
   b. Validate file size ≤ 25MB.
   c. Check storage limit. If exceeded → 403.
   d. Upload to Cloudinary (or local in dev). Store URL and public ID.
   e. Update storage usage.
3. If `imageUrl` provided: store directly (validate URL format).
4. If `assignedToId` provided:
   a. Verify user exists, is active, belongs to same org, has role `designer`.
   b. Send notification to designer: "You've been assigned a new task: {title}".
5. Create task with status `todo`.
6. Increment `tasks_this_month` usage.
7. Create audit log: `task.created`.
8. Emit WebSocket event: `task:created` to org room.

---

### REQ-TASK-002: List Tasks

**Endpoint:** `GET /api/v1/tasks`

**Authorization:** `agency_admin` (all org tasks), `designer` (only assigned tasks)

**Query Params:**
```
?page=1
&limit=20
&status=todo,in_progress
&priority=high,critical
&assignedToId=user-uuid
&search=retouching
&sortBy=createdAt
&sortOrder=desc
&dueDateFrom=2026-03-01
&dueDateTo=2026-04-01
```

**Business Logic:**
- If role is `designer`: automatically filter by `assignedToId = req.user.id`.
- Always scope by `organizationId`.
- Support multiple status/priority values (comma-separated → array).
- Include `assignedTo` user name and avatar in response.
- Include active time log info (is timer running?).

---

### REQ-TASK-003: Get Task Detail

**Endpoint:** `GET /api/v1/tasks/:id`

**Authorization:** `agency_admin` or assigned `designer`.

**Response includes:** Task data + comments + time logs summary + revision history.

---

### REQ-TASK-004: Update Task

**Endpoint:** `PATCH /api/v1/tasks/:id`

**Authorization:** `agency_admin` (all fields), `designer` (status only)

**Admin updatable fields:** `title`, `description`, `image` (new upload), `assignedToId`, `priority`, `dueDate`, `status`.

**Designer updatable fields:** `status` only.

**Status Transition Rules:**

| Current Status | Allowed Next (Admin) | Allowed Next (Designer) |
|----------------|---------------------|------------------------|
| `todo` | `in_progress`, `cancelled` | `in_progress` |
| `in_progress` | `in_review`, `cancelled` | `in_review` |
| `in_review` | `completed`, `revision` | — |
| `revision` | `cancelled` | `in_progress` |
| `completed` | `revision` | — |
| `cancelled` | `todo` | — |

**On status change to `in_progress`:**
- Verify no other active time log for this designer (REQ-TIME-001 handles this).

**On status change to `completed`:**
- Set `completedAt: now`.
- Stop any active time log for this task.

**On status change to `revision`:**
- Clear `completedAt`.
- Notify designer: "Task revision requested: {title}".

**On reassignment:**
- If task had an active time log with previous designer → stop it.
- Notify new designer.
- Notify old designer: "Task unassigned: {title}".

---

### REQ-TASK-005: Delete Task

**Endpoint:** `DELETE /api/v1/tasks/:id`

**Authorization:** `agency_admin`

**Business Logic:**
1. Soft delete: set `status: cancelled` (keep data for audit).
2. Stop any active time tracking.
3. If image exists on Cloudinary → delete it, free storage usage.
4. Decrement `tasks_this_month` if created in current period.
5. Audit log: `task.deleted`.

---

### REQ-TASK-006: Bulk Task Operations

**Endpoint:** `POST /api/v1/tasks/bulk`

**Authorization:** `agency_admin`

**Request Body:**
```json
{
  "taskIds": ["uuid1", "uuid2", "uuid3"],
  "action": "assign",
  "data": {
    "assignedToId": "designer-uuid"
  }
}
```

**Supported actions:** `assign`, `updateStatus`, `updatePriority`, `delete`.

**Business Logic:** Apply the same validation as single operations, but in a transaction. Return results per task (success/failure).

---

### REQ-TASK-007: Task Comments

**Endpoint:** `POST /api/v1/tasks/:id/comments`

**Authorization:** `agency_admin`, `designer` (if assigned)

**Request Body:**
```json
{
  "content": "Please adjust the color balance on the left side."
}
```

**Business Logic:**
1. Validate content (1-2000 chars).
2. Create comment.
3. Notify the other party (if admin comments → notify designer, if designer → notify admin).
4. Emit WebSocket event: `task:commented`.

**List Comments:** `GET /api/v1/tasks/:id/comments?page=1&limit=50`

---

### REQ-TASK-008: Task Revisions

**Endpoint:** `POST /api/v1/tasks/:id/revisions`

**Authorization:** `agency_admin`

**Request:** `multipart/form-data` — new image upload + optional note.

**Business Logic:**
1. Upload new image.
2. Create revision record with incremented version number.
3. Update task's `imageUrl` to new image.
4. Increment task `version`.
5. Notify designer.

**List Revisions:** `GET /api/v1/tasks/:id/revisions` — returns all versions for comparison.

---

## 12. Module 7: Image Upload & Storage

### REQ-IMG-001: Upload Configuration

**Cloudinary Setup (Production):**
```javascript
// src/config/cloudinary.js
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});
```

**Local Storage (Development):**
- Store in `uploads/` directory.
- Serve via Express static: `app.use('/uploads', express.static('uploads'))`.

---

### REQ-IMG-002: Upload Middleware

**File:** `src/middleware/upload.js`

```javascript
// Multer config
const upload = multer({
  storage: multer.memoryStorage(), // Buffer for Cloudinary
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/tiff', 'application/x-photoshop', 'image/vnd.adobe.photoshop'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new ApiError(422, 'Invalid file type. Allowed: JPG, PNG, TIFF, PSD'));
    }
  }
});
```

---

### REQ-IMG-003: Upload Service

**File:** `src/modules/tasks/upload.service.js`

**Logic:**
1. Receive file buffer from multer.
2. Check org storage quota.
3. Upload to Cloudinary with:
   - Folder: `imageflow/{organizationId}/tasks/`
   - Transformation: generate thumbnail (200x200) for preview.
   - Resource type: `auto` (handles PSD).
4. Return `{ url, publicId, thumbnailUrl, sizeBytes }`.
5. Update org `storage_mb` usage record.

---

### REQ-IMG-004: Image Preview

**Frontend:** Display thumbnail in task list, full image on task detail.

**For PSD files:** Cloudinary generates a JPG preview automatically. Store the preview URL separately for frontend display.

---

### REQ-IMG-005: Image Download (for Electron)

**Endpoint:** `GET /api/v1/tasks/:id/download-image`

**Authorization:** Assigned `designer` only.

**Business Logic:**
1. Get task image URL.
2. If Cloudinary: generate a signed, time-limited download URL (1 hour expiry).
3. Return URL. Electron app downloads from this URL.

---

## 13. Module 8: Time Tracking

### REQ-TIME-001: Start Task Timer

**Endpoint:** `POST /api/v1/time-tracking/start`

**Authorization:** `designer`

**Request Body:**
```json
{
  "taskId": "task-uuid"
}
```

**Business Logic:**
1. Verify task exists, belongs to designer's org, and is assigned to this designer.
2. Verify task status is `todo` or `in_progress` or `revision`.
3. Check for existing active time log for this user (ANY task): `WHERE userId = ? AND isActive = true`.
   - If found → 409 "You already have an active task. Stop it before starting a new one."
4. Create time log: `startTime: now, isActive: true`.
5. If task status is `todo` → update to `in_progress`.
6. Emit WebSocket: `timeTracking:started`.
7. Return the time log record.

---

### REQ-TIME-002: Stop Task Timer

**Endpoint:** `POST /api/v1/time-tracking/stop`

**Authorization:** `designer`

**Request Body:**
```json
{
  "taskId": "task-uuid"
}
```

**Business Logic:**
1. Find active time log for this user and task.
2. If not found → 404 "No active timer for this task".
3. Set `endTime: now`, `isActive: false`.
4. Calculate `durationMin`: `Math.round((endTime - startTime) / 60000)`.
5. If `durationMin < 1` → set to 1 (minimum 1 minute).
6. Emit WebSocket: `timeTracking:stopped`.
7. Return the completed time log.

---

### REQ-TIME-003: Get Active Timer

**Endpoint:** `GET /api/v1/time-tracking/active`

**Authorization:** `designer`

**Business Logic:**
1. Find active time log for this user.
2. If found → return it with `elapsedMinutes: Math.round((now - startTime) / 60000)`.
3. If not found → return `null`.

---

### REQ-TIME-004: Time Log History

**Endpoint:** `GET /api/v1/time-tracking/logs`

**Authorization:** `designer` (own logs), `agency_admin` (all org logs)

**Query Params:** `?userId=uuid&taskId=uuid&dateFrom=2026-03-01&dateTo=2026-03-31&page=1&limit=20`

---

### REQ-TIME-005: Auto-Stop Stale Timers

**Cron Job:** Runs every hour.

**Logic:**
1. Find all time logs where `isActive = true` AND `startTime < now - 12 hours`.
2. Auto-stop them: `endTime = startTime + 12 hours`, `durationMin = 720`.
3. Notify designer: "Your timer for task {title} was auto-stopped after 12 hours of inactivity."
4. This prevents forgotten timers from accumulating infinite time.

---

## 14. Module 9: Productivity & Activity Monitoring

### REQ-ACT-001: Activity Log Ingestion

**Endpoint:** `POST /api/v1/activity/logs`

**Authorization:** `designer` (from Electron app)

**Request Body:**
```json
{
  "entries": [
    {
      "taskId": "task-uuid",
      "appName": "Adobe Photoshop",
      "windowTitle": "product-photo.psd",
      "durationSec": 300,
      "isProductive": true,
      "recordedAt": "2026-03-25T10:30:00Z"
    }
  ]
}
```

**Business Logic:**
1. Validate entries (max 100 per request).
2. Classify productivity: match `appName` against productive apps list (Photoshop, Illustrator, Figma, etc.).
3. Bulk insert activity logs.

---

### REQ-ACT-002: Screenshot Upload

**Endpoint:** `POST /api/v1/activity/screenshots`

**Authorization:** `designer`

**Request:** `multipart/form-data` — screenshot image + taskId.

**Business Logic:**
1. Compress image (max 500KB).
2. Upload to Cloudinary folder: `imageflow/{orgId}/screenshots/{userId}/`.
3. Store record.
4. Screenshots auto-delete after 30 days (cron job).

---

### REQ-ACT-003: Blocked Website Configuration

**Endpoint:** `POST /api/v1/organizations/blocked-websites`

**Authorization:** `agency_admin`

**Request Body:**
```json
{
  "url": "youtube.com"
}
```

**List:** `GET /api/v1/organizations/blocked-websites`

**Delete:** `DELETE /api/v1/organizations/blocked-websites/:id`

**Fetch for Electron:** `GET /api/v1/organizations/blocked-websites/active` — returns just the URL array for the Electron app to consume.

---

### REQ-ACT-004: Log Blocked Attempt

**Endpoint:** `POST /api/v1/activity/blocked-attempts`

**Authorization:** `designer`

**Request Body:**
```json
{
  "urlAttempted": "youtube.com",
  "blockedAt": "2026-03-25T10:45:00Z"
}
```

---

### REQ-ACT-005: Activity Report

**Endpoint:** `GET /api/v1/activity/report`

**Authorization:** `agency_admin`

**Query Params:** `?userId=uuid&dateFrom=2026-03-01&dateTo=2026-03-31`

**Response:**
```json
{
  "success": true,
  "data": {
    "userId": "uuid",
    "userName": "Jane Designer",
    "period": { "from": "2026-03-01", "to": "2026-03-31" },
    "totalActiveTime": 9600,
    "productiveTime": 8200,
    "unproductiveTime": 1400,
    "focusScore": 85.4,
    "topApps": [
      { "name": "Adobe Photoshop", "durationMin": 5400, "percentage": 65.8 },
      { "name": "Google Chrome", "durationMin": 1800, "percentage": 22.0 }
    ],
    "blockedAttempts": 12,
    "idleTime": 480
  }
}
```

---

## 15. Module 10: Analytics & Reporting

### REQ-ANALYTICS-001: Agency Dashboard Stats

**Endpoint:** `GET /api/v1/analytics/dashboard`

**Authorization:** `agency_admin`

**Response:**
```json
{
  "success": true,
  "data": {
    "overview": {
      "totalTasks": 245,
      "completedTasks": 180,
      "inProgressTasks": 32,
      "overdueTasksCount": 5,
      "activeDesigners": 8,
      "avgCompletionTimeMin": 145
    },
    "thisWeek": {
      "tasksCreated": 24,
      "tasksCompleted": 18,
      "totalWorkTimeMin": 4800
    },
    "usage": {
      "usersUsed": 8,
      "usersLimit": 25,
      "tasksUsed": 180,
      "tasksLimit": -1,
      "storageMbUsed": 2400,
      "storageMbLimit": 51200
    }
  }
}
```

---

### REQ-ANALYTICS-002: Tasks Per User

**Endpoint:** `GET /api/v1/analytics/tasks-per-user`

**Authorization:** `agency_admin`

**Query Params:** `?dateFrom=2026-03-01&dateTo=2026-03-31`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "userId": "uuid",
      "userName": "Jane Designer",
      "totalAssigned": 45,
      "completed": 38,
      "inProgress": 4,
      "overdue": 1,
      "completionRate": 84.4,
      "avgTimeMin": 132
    }
  ]
}
```

---

### REQ-ANALYTICS-003: Time Distribution

**Endpoint:** `GET /api/v1/analytics/time-distribution`

**Authorization:** `agency_admin`

**Query Params:** `?dateFrom=2026-03-01&dateTo=2026-03-31&groupBy=day`

**Response:** Array of `{ date, totalWorkMin, tasksCompleted }` for chart rendering.

---

### REQ-ANALYTICS-004: Designer Personal Stats

**Endpoint:** `GET /api/v1/analytics/my-stats`

**Authorization:** `designer`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalTasks": 45,
    "completedTasks": 38,
    "avgTimeMin": 132,
    "totalWorkTimeToday": 340,
    "totalWorkTimeThisWeek": 1800,
    "currentStreak": 5,
    "tasksByStatus": {
      "todo": 3,
      "in_progress": 2,
      "in_review": 1,
      "revision": 1,
      "completed": 38
    }
  }
}
```

---

### REQ-ANALYTICS-005: Export Report

**Endpoint:** `GET /api/v1/analytics/export`

**Authorization:** `agency_admin`

**Query Params:** `?type=tasks&format=csv&dateFrom=2026-03-01&dateTo=2026-03-31`

**Supported types:** `tasks`, `time_logs`, `activity`.

**Supported formats:** `csv`.

**Business Logic:**
1. Query data based on type and date range.
2. Generate CSV with appropriate headers.
3. Return as file download: `Content-Disposition: attachment; filename="tasks-export-2026-03.csv"`.

---

## 16. Module 11: Notifications & Communication

### REQ-NOTIF-001: In-App Notifications

**Notification Types:**
| Type | Trigger | Recipient |
|------|---------|-----------|
| `task_assigned` | Task assigned to designer | Designer |
| `task_unassigned` | Task unassigned | Designer |
| `task_commented` | New comment on task | Other party |
| `task_status_changed` | Status changed | Admin (if designer changed) |
| `task_revision` | Revision requested | Designer |
| `task_overdue` | Due date passed | Admin + designer |
| `payment_success` | Payment received | Admin |
| `payment_failed` | Payment failed | Admin |
| `subscription_expiring` | Subscription near expiry | Admin |
| `limit_warning` | At 80% of usage limit | Admin |
| `limit_reached` | At 100% of usage limit | Admin |
| `user_invited` | Invitation sent | Invitee (email only) |
| `timer_auto_stopped` | Timer auto-stopped | Designer |
| `org_suspended` | Organization suspended | Admin |

---

### REQ-NOTIF-002: Notification Endpoints

- `GET /api/v1/notifications?page=1&limit=20&isRead=false` — List notifications.
- `PATCH /api/v1/notifications/:id/read` — Mark as read.
- `POST /api/v1/notifications/read-all` — Mark all as read.
- `GET /api/v1/notifications/unread-count` — Return count for badge.

---

### REQ-NOTIF-003: Real-Time via WebSocket

**Socket.io Rooms:**
- `org:{organizationId}` — All org events.
- `user:{userId}` — User-specific events.

**Events emitted:**
| Event | Payload | Room |
|-------|---------|------|
| `notification:new` | Notification object | `user:{userId}` |
| `task:created` | Task object | `org:{orgId}` |
| `task:updated` | Task object | `org:{orgId}` |
| `task:commented` | Comment + taskId | `user:{recipientId}` |
| `timeTracking:started` | TimeLog + userId | `org:{orgId}` |
| `timeTracking:stopped` | TimeLog + userId | `org:{orgId}` |

**Connection Auth:** Pass access token as query param or auth header during WebSocket handshake. Verify JWT in middleware.

---

### REQ-NOTIF-004: Email Notifications

**Email Templates (Handlebars or plain HTML):**

| Template | Subject | When |
|----------|---------|------|
| `welcome` | "Welcome to ImageFlow" | Registration |
| `verify-email` | "Verify your email" | Registration |
| `password-reset` | "Reset your password" | Forgot password |
| `invitation` | "You've been invited to {orgName}" | Team invite |
| `task-assigned` | "New task assigned: {title}" | Task assignment |
| `task-revision` | "Revision requested: {title}" | Revision |
| `payment-success` | "Payment received — {planName}" | Payment success |
| `payment-failed` | "Payment failed — action required" | Payment failure |
| `subscription-expiring` | "Your subscription expires in {days} days" | bKash renewal reminder |
| `account-suspended` | "Your account has been suspended" | Super admin action |

**Email Service:**
```javascript
// src/config/email.js
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,       // smtp.sendgrid.net
  port: process.env.SMTP_PORT,       // 587
  auth: {
    user: process.env.SMTP_USER,     // apikey
    pass: process.env.SMTP_PASS      // SendGrid API key
  }
});
```

---

## 17. Module 12: Super Admin Platform Management

### REQ-SA-001: Platform Dashboard

**Endpoint:** `GET /api/v1/super-admin/dashboard`

**Response:**
```json
{
  "success": true,
  "data": {
    "kpis": {
      "totalAgencies": 142,
      "activeAgencies": 128,
      "totalUsers": 890,
      "totalTasks": 24500,
      "mrr": { "usd": 4200.00, "bdt": 185000.00 },
      "arr": { "usd": 50400.00, "bdt": 2220000.00 },
      "churnRate": 3.2
    },
    "recentSignups": [ ... ],
    "recentPayments": [ ... ],
    "failedPayments": [ ... ]
  }
}
```

---

### REQ-SA-002: Agency Management

**Endpoints:**
- `GET /api/v1/super-admin/agencies?page=1&limit=20&status=active&search=creative&planId=uuid` — List agencies.
- `GET /api/v1/super-admin/agencies/:id` — Agency detail (users, tasks, billing, usage).
- `PATCH /api/v1/super-admin/agencies/:id/suspend` — Suspend agency.
- `PATCH /api/v1/super-admin/agencies/:id/reactivate` — Reactivate agency.
- `DELETE /api/v1/super-admin/agencies/:id` — Soft delete (set status `cancelled`, retain data for 90 days).
- `POST /api/v1/super-admin/agencies/:id/override-limits` — Override plan limits for specific agency.

**Suspend Logic:**
1. Set org status to `suspended`.
2. Revoke all user tokens in org.
3. All users get 403 on next request.
4. Send email to agency admin.
5. Audit log: `organization.suspended`.

---

### REQ-SA-003: Impersonation

**Endpoint:** `POST /api/v1/super-admin/impersonate/:agencyAdminId`

**Business Logic:**
1. Generate an impersonation access token with:
   - Original super admin ID.
   - Target user's `userId`, `role`, `organizationId`.
   - Flag: `isImpersonating: true`.
   - Short expiry: 1 hour.
2. Return the token. Frontend switches to agency admin view.
3. All actions during impersonation are logged with `actorType: 'super_admin'`.

**End Impersonation:** `POST /api/v1/super-admin/end-impersonation` — returns super admin token.

---

### REQ-SA-004: Revenue & Payments

**Endpoints:**
- `GET /api/v1/super-admin/revenue?period=monthly&year=2026` — Revenue breakdown by month/gateway.
- `GET /api/v1/super-admin/payments?page=1&status=failed&gateway=bkash` — All payments across agencies.
- `POST /api/v1/super-admin/refunds` — Process refund.

---

### REQ-SA-005: Audit Logs

**Endpoint:** `GET /api/v1/super-admin/audit-logs`

**Query Params:** `?page=1&limit=50&actorType=agency_admin&action=task.created&dateFrom=2026-03-01&organizationId=uuid`

**Retention:** Keep audit logs for 1 year. Cron job deletes older entries monthly.

---

### REQ-SA-006: Platform Settings

**Endpoint:** `GET /api/v1/super-admin/settings` — Get all settings.

**Endpoint:** `PATCH /api/v1/super-admin/settings` — Update settings.

**Settings Keys:**
```json
{
  "platform_name": "ImageFlow",
  "support_email": "support@imageflow.com",
  "maintenance_mode": "false",
  "maintenance_message": "",
  "max_upload_size_mb": "25",
  "allowed_file_types": "jpg,png,tiff,psd",
  "default_trial_days": "14",
  "grace_period_days": "7",
  "auto_stop_timer_hours": "12",
  "screenshot_retention_days": "30"
}
```

**Maintenance Mode:** When enabled, all non-super-admin requests return 503 with the maintenance message.

---

### REQ-SA-007: Announcements

**Endpoints:**
- `POST /api/v1/super-admin/announcements` — Create announcement.
- `GET /api/v1/super-admin/announcements` — List all.
- `PATCH /api/v1/super-admin/announcements/:id` — Update.
- `DELETE /api/v1/super-admin/announcements/:id` — Delete.

**Public Endpoint:** `GET /api/v1/announcements/active` — Returns active announcements for frontend banner.

---

### REQ-SA-008: Signup Trends

**Endpoint:** `GET /api/v1/super-admin/analytics/signups?period=daily&dateFrom=2026-01-01&dateTo=2026-03-31`

**Response:** Array of `{ date, signups, activations, churned }` for chart rendering.

---

## 18. Module 13: Frontend — Shared Components & Layout

### REQ-UI-001: Design System

**Theme Variables (CSS Custom Properties in `index.css`):**
```css
:root {
  /* Light mode */
  --color-bg-primary: #ffffff;
  --color-bg-secondary: #f8fafc;
  --color-bg-tertiary: #f1f5f9;
  --color-text-primary: #0f172a;
  --color-text-secondary: #475569;
  --color-text-muted: #94a3b8;
  --color-border: #e2e8f0;
  --color-accent: #3b82f6;
  --color-accent-hover: #2563eb;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-error: #ef4444;
  --color-info: #06b6d4;
  --sidebar-width: 260px;
  --topbar-height: 64px;
}

[data-theme="dark"] {
  --color-bg-primary: #0f172a;
  --color-bg-secondary: #1e293b;
  --color-bg-tertiary: #334155;
  --color-text-primary: #f8fafc;
  --color-text-secondary: #cbd5e1;
  --color-text-muted: #64748b;
  --color-border: #334155;
  --color-accent: #60a5fa;
  --color-accent-hover: #3b82f6;
}
```

---

### REQ-UI-002: Layout Structure

**MainLayout (authenticated pages):**
```
┌──────────────────────────────────────────────┐
│ Topbar (logo, search, notifications, avatar) │
├────────────┬─────────────────────────────────┤
│            │                                 │
│  Sidebar   │       Main Content Area         │
│            │                                 │
│  - Nav     │       (page component)          │
│  - Links   │                                 │
│            │                                 │
│            │                                 │
│            │                                 │
└────────────┴─────────────────────────────────┘
```

**Sidebar Navigation by Role:**

**Super Admin:**
- Dashboard
- Agencies
- Plans & Pricing
- Revenue
- Payments
- Audit Logs
- Announcements
- Settings

**Agency Admin:**
- Dashboard
- Tasks
- Team
- Analytics
- Productivity
- Billing
- Settings

**Designer:**
- Dashboard
- My Tasks
- Time Logs
- Profile

---

### REQ-UI-003: Common Components

Each component must:
- Accept a `className` prop for style overrides.
- Support `disabled` state where applicable.
- Use Tailwind classes exclusively (no inline styles).
- Be accessible (ARIA attributes, keyboard navigation).

**Component Specifications:**

| Component | Props | Notes |
|-----------|-------|-------|
| `Button` | `variant` (primary/secondary/danger/ghost), `size` (sm/md/lg), `loading`, `icon`, `disabled` | Loading state shows spinner |
| `Input` | `label`, `error`, `type`, `icon`, `placeholder` | Error shown in red below input |
| `Modal` | `isOpen`, `onClose`, `title`, `size` (sm/md/lg/xl) | Click outside or ESC to close |
| `Table` | `columns`, `data`, `sortable`, `onSort`, `loading` | Empty state when no data |
| `Card` | `title`, `subtitle`, `actions`, `padding` | Used for dashboard widgets |
| `Badge` | `variant` (success/warning/error/info/neutral), `size` | Used for status display |
| `Loader` | `size`, `fullPage` | Spinner or skeleton |
| `EmptyState` | `icon`, `title`, `description`, `action` | Shown when lists are empty |
| `Pagination` | `page`, `totalPages`, `onPageChange` | Standard page navigation |
| `ConfirmDialog` | `title`, `message`, `onConfirm`, `onCancel`, `variant` | Dangerous actions need confirmation |
| `FileUpload` | `accept`, `maxSize`, `onUpload`, `preview` | Drag & drop zone + click |
| `SearchInput` | `value`, `onChange`, `placeholder`, `debounceMs` | Debounced search (300ms) |
| `ThemeToggle` | — | Toggles light/dark, persists to localStorage |
| `StatCard` | `title`, `value`, `change`, `changeType` (up/down), `icon` | Used on dashboards |

---

### REQ-UI-004: Routing Structure

```javascript
// App.jsx routing structure
<Routes>
  {/* Public */}
  <Route path="/login" element={<LoginPage />} />
  <Route path="/register" element={<RegisterPage />} />
  <Route path="/forgot-password" element={<ForgotPasswordPage />} />
  <Route path="/reset-password" element={<ResetPasswordPage />} />
  <Route path="/verify-email" element={<VerifyEmailPage />} />
  <Route path="/accept-invite" element={<AcceptInvitePage />} />

  {/* Onboarding */}
  <Route element={<AuthGuard />}>
    <Route path="/onboarding" element={<OnboardingWizard />} />
  </Route>

  {/* Super Admin */}
  <Route element={<AuthGuard />}>
    <Route element={<RoleGuard roles={['super_admin']} />}>
      <Route path="/sa" element={<MainLayout role="super_admin" />}>
        <Route index element={<SA_DashboardPage />} />
        <Route path="agencies" element={<SA_AgenciesPage />} />
        <Route path="agencies/:id" element={<SA_AgencyDetailPage />} />
        <Route path="plans" element={<SA_PlansPage />} />
        <Route path="revenue" element={<SA_RevenuePage />} />
        <Route path="audit-logs" element={<SA_AuditLogPage />} />
        <Route path="announcements" element={<SA_AnnouncementsPage />} />
        <Route path="settings" element={<SA_PlatformSettingsPage />} />
      </Route>
    </Route>
  </Route>

  {/* Agency Admin */}
  <Route element={<AuthGuard />}>
    <Route element={<RoleGuard roles={['agency_admin']} />}>
      <Route path="/admin" element={<MainLayout role="agency_admin" />}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="tasks/new" element={<CreateTaskPage />} />
        <Route path="tasks/:id" element={<TaskDetailPage />} />
        <Route path="team" element={<TeamPage />} />
        <Route path="team/invite" element={<InviteMemberPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="productivity" element={<ProductivityPage />} />
        <Route path="billing" element={<BillingPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Route>
  </Route>

  {/* Designer */}
  <Route element={<AuthGuard />}>
    <Route element={<RoleGuard roles={['designer']} />}>
      <Route path="/designer" element={<MainLayout role="designer" />}>
        <Route index element={<DesignerDashboardPage />} />
        <Route path="tasks" element={<MyTasksPage />} />
        <Route path="tasks/:id" element={<DesignerTaskDetailPage />} />
        <Route path="time-logs" element={<TimeLogPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
    </Route>
  </Route>

  <Route path="*" element={<NotFoundPage />} />
</Routes>
```

---

### REQ-UI-005: Redux Store Setup

```javascript
// store/index.js
import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from './api/apiSlice';
import authReducer from './slices/authSlice';
import themeReducer from './slices/themeSlice';
import notificationReducer from './slices/notificationSlice';

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authReducer,
    theme: themeReducer,
    notifications: notificationReducer,
  },
  middleware: (getDefault) => getDefault().concat(apiSlice.middleware),
});
```

```javascript
// store/api/apiSlice.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL + '/api/v1',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.accessToken;
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return headers;
  },
});

// Wrapper that handles 401 → refresh token → retry
const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  if (result?.error?.status === 401) {
    const refreshResult = await baseQuery(
      { url: '/auth/refresh', method: 'POST', body: { refreshToken: api.getState().auth.refreshToken } },
      api, extraOptions
    );
    if (refreshResult?.data) {
      api.dispatch(setCredentials(refreshResult.data));
      result = await baseQuery(args, api, extraOptions);
    } else {
      api.dispatch(logout());
    }
  }
  return result;
};

export const apiSlice = createApi({
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Tasks', 'Users', 'Notifications', 'TimeLogs', 'Analytics', 'Plans', 'Agencies', 'Payments'],
  endpoints: () => ({}),
});
```

---

## 19. Module 14: Frontend — Super Admin Panel

### REQ-SA-UI-001: Super Admin Dashboard Page

**Layout:**
```
┌─────────────────────────────────────────────────┐
│ Row 1: KPI Cards (4 columns)                    │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────┐│
│ │Total     │ │Active    │ │MRR       │ │Churn ││
│ │Agencies  │ │Users     │ │$4,200    │ │3.2%  ││
│ │142       │ │890       │ │৳185,000  │ │      ││
│ └──────────┘ └──────────┘ └──────────┘ └──────┘│
├─────────────────────────────────────────────────┤
│ Row 2: Charts (2 columns)                       │
│ ┌───────────────────┐ ┌───────────────────────┐ │
│ │ Signup Trends     │ │ Revenue by Gateway    │ │
│ │ (Line Chart)      │ │ (Bar Chart)           │ │
│ └───────────────────┘ └───────────────────────┘ │
├─────────────────────────────────────────────────┤
│ Row 3: Tables (2 columns)                       │
│ ┌───────────────────┐ ┌───────────────────────┐ │
│ │ Recent Signups    │ │ Failed Payments       │ │
│ │ (Table, 5 rows)   │ │ (Table, 5 rows)       │ │
│ └───────────────────┘ └───────────────────────┘ │
└─────────────────────────────────────────────────┘
```

### REQ-SA-UI-002: Agencies Page

**Features:**
- Search bar + status filter dropdown + plan filter dropdown.
- Table: Name, Plan, Status, Users, Tasks, Created, Actions.
- Actions dropdown: View, Suspend, Reactivate, Impersonate, Delete.
- Click row → Agency detail page.

### REQ-SA-UI-003: Agency Detail Page

**Tabs:** Overview | Users | Tasks | Billing | Usage | Audit Log

### REQ-SA-UI-004: Plans Management Page

- Plan cards showing current plans with subscriber count.
- Create/Edit plan modal with all fields.
- Toggle plan active/inactive.

### REQ-SA-UI-005: Revenue Page

- Date range picker.
- Revenue summary cards (total, Stripe, bKash, refunds).
- Revenue trend chart (line).
- Gateway split chart (pie).
- Payment transactions table with filters.

---

## 20. Module 15: Frontend — Agency Admin Dashboard

### REQ-ADMIN-UI-001: Admin Dashboard Page

**Layout:**
```
┌─────────────────────────────────────────────────┐
│ Row 1: KPI Cards                                │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────┐│
│ │Total     │ │Completed │ │In Progress│ │Overdue│
│ │Tasks     │ │This Week │ │Now       │ │Tasks ││
│ │245       │ │18        │ │12        │ │5     ││
│ └──────────┘ └──────────┘ └──────────┘ └──────┘│
├─────────────────────────────────────────────────┤
│ Row 2: Charts                                   │
│ ┌───────────────────┐ ┌───────────────────────┐ │
│ │ Tasks by Status   │ │ Time Distribution     │ │
│ │ (Pie Chart)       │ │ (Bar Chart - weekly)  │ │
│ └───────────────────┘ └───────────────────────┘ │
├─────────────────────────────────────────────────┤
│ Row 3: Recent Tasks + Top Performers            │
│ ┌───────────────────┐ ┌───────────────────────┐ │
│ │ Recent Tasks      │ │ Designer Leaderboard  │ │
│ │ (Table, 5 rows)   │ │ (Ranked list)         │ │
│ └───────────────────┘ └───────────────────────┘ │
├─────────────────────────────────────────────────┤
│ Row 4: Usage Meter                              │
│ ┌─────────────────────────────────────────────┐ │
│ │ Users: 8/25  |  Tasks: 180/∞  |  Storage: 2.4/50 GB │
│ └─────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

### REQ-ADMIN-UI-002: Tasks Page

**Features:**
- "Create Task" button (top right).
- Filter bar: Status, Priority, Assignee, Due Date range, Search.
- View toggle: Table view / Kanban board view.
- Table columns: Title, Image (thumbnail), Assignee (avatar + name), Status (badge), Priority (badge), Due Date, Timer Status, Actions.
- Kanban columns: Todo | In Progress | In Review | Revision | Completed.
- Click task → Task detail page.

### REQ-ADMIN-UI-003: Create Task Page

**Form Fields:**
- Title (text input, required)
- Description (textarea)
- Image upload (drag & drop zone with preview)
- OR Image URL (text input, toggle between upload/URL)
- Assign to (dropdown of active designers)
- Priority (dropdown: Low/Normal/High/Critical)
- Due date (date picker)
- Submit button: "Create Task"

### REQ-ADMIN-UI-004: Task Detail Page

**Layout:**
```
┌──────────────────────────────────────────────────┐
│ Header: Title + Status Badge + Priority Badge    │
│ Actions: Edit | Reassign | Delete                │
├───────────────────────┬──────────────────────────┤
│ Left (60%)            │ Right (40%)              │
│                       │                          │
│ Image Preview         │ Details Card             │
│ (click to expand)     │ - Assignee               │
│                       │ - Status                 │
│ Description           │ - Priority               │
│                       │ - Due Date               │
│ Revision History      │ - Created At             │
│ (version list)        │ - Version                │
│                       │                          │
│                       │ Time Tracking Card       │
│                       │ - Total time logged      │
│                       │ - Time log entries        │
│                       │                          │
├───────────────────────┴──────────────────────────┤
│ Comments Section                                 │
│ ┌──────────────────────────────────────────────┐ │
│ │ Comment thread (chronological)               │ │
│ │ ...                                          │ │
│ │ [Text input] [Send]                          │ │
│ └──────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────┘
```

### REQ-ADMIN-UI-005: Team Page

- Invite button.
- Table: Avatar, Name, Email, Role, Status (active/inactive badge), Tasks Assigned, Last Active, Actions.
- Actions: Deactivate / Reactivate.

### REQ-ADMIN-UI-006: Analytics Page

- Date range picker (default: last 30 days).
- Tasks per user bar chart.
- Average time per task trend line chart.
- Completion rate by designer.
- Export CSV button.

### REQ-ADMIN-UI-007: Productivity Page

- Designer selector dropdown.
- Date range picker.
- Focus score gauge.
- App usage breakdown pie chart.
- Activity timeline.
- Blocked attempts count.
- Blocked websites management (add/remove URLs).

### REQ-ADMIN-UI-008: Billing Page

- Current plan card with usage meters.
- Upgrade/downgrade buttons → plan selection modal.
- Payment method display.
- Invoice history table.
- Cancel subscription button (with confirmation).

### REQ-ADMIN-UI-009: Settings Page

- Organization name, logo upload, timezone.
- Monitoring settings (enable screenshots, screenshot interval).
- Save button.

---

## 21. Module 16: Frontend — Designer Dashboard

### REQ-DESIGNER-UI-001: Designer Dashboard Page

**Layout:**
```
┌─────────────────────────────────────────────────┐
│ Row 1: Personal Stats Cards                     │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────┐│
│ │My Tasks  │ │Completed │ │Today's   │ │Avg   ││
│ │12        │ │38        │ │Time: 5h  │ │Time  ││
│ │          │ │          │ │40m       │ │2h 12m││
│ └──────────┘ └──────────┘ └──────────┘ └──────┘│
├─────────────────────────────────────────────────┤
│ Row 2: Active Task (if timer running)           │
│ ┌─────────────────────────────────────────────┐ │
│ │ ⏱ Currently Working On: "Product Photo"     │ │
│ │ Timer: 01:23:45  [Stop Button]              │ │
│ └─────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────┤
│ Row 3: Pending Tasks (table, max 10)            │
│ Title | Priority | Due Date | Actions           │
│ [Start] button on each row                      │
└─────────────────────────────────────────────────┘
```

### REQ-DESIGNER-UI-002: My Tasks Page

- Filter bar: Status, Priority, Search.
- Table: Title, Image (thumbnail), Status, Priority, Due Date, Time Spent, Actions.
- Actions per status:
  - `todo`: Start (starts timer + changes status).
  - `in_progress`: Stop (stops timer), Submit for Review.
  - `revision`: Start (restart work).

### REQ-DESIGNER-UI-003: Task Detail Page (Designer View)

- Image preview (full size, click to download).
- Task details (read-only except status).
- Timer section:
  - If no active timer: "Start Task" button.
  - If timer active on THIS task: running timer display + "Stop" button.
  - If timer active on ANOTHER task: "Stop current task first" message.
- Instruction text: "Download image and open in Photoshop" (shown when task is in_progress).
- Comments section.

### REQ-DESIGNER-UI-004: Start Task UX Flow

When designer clicks "Start Task":
1. Call `POST /api/v1/time-tracking/start` → start timer.
2. Call `GET /api/v1/tasks/:id/download-image` → get signed download URL.
3. Trigger browser download of the image.
4. Show toast: "Task started! Image downloaded. Open it in Photoshop."
5. Update UI: show running timer, change button to "Stop Task".
6. If API returns 409 (another task active): show modal "You have an active task. Stop it first?" with "Stop & Start New" button.

### REQ-DESIGNER-UI-005: Time Logs Page

- Date range picker.
- Table: Task Title, Start Time, End Time, Duration.
- Summary: Total time today, this week, this month.

### REQ-DESIGNER-UI-006: Profile Page

- Edit name, avatar.
- Change password (current + new).
- Monitoring consent status.

---

## 22. Module 17: Electron Desktop App

### REQ-ELECTRON-001: App Setup

**Authentication:**
1. On first launch → show login form (email + password).
2. Store tokens securely using `safeStorage` (Electron encrypted storage).
3. Auto-refresh access token.
4. On token expiry + refresh failure → show login form again.

---

### REQ-ELECTRON-002: System Tray

**Tray Icon States:**
- Grey icon: Not tracking.
- Green icon: Tracking active.
- Red icon: Error/disconnected.

**Tray Menu:**
- Status: "Tracking: Task Name" or "Not tracking"
- Dashboard (opens web app in browser)
- Quit

**Behavior:**
- Closing window → minimize to tray (don't quit).
- Tray tooltip shows current status.

---

### REQ-ELECTRON-003: Task Watcher

**Polling Interval:** Every 30 seconds.

**Logic:**
1. Call `GET /api/v1/time-tracking/active`.
2. If active task found:
   a. Update tray to green.
   b. If task changed since last check:
      - Download task image using `GET /api/v1/tasks/:id/download-image`.
      - Save to configured download folder (default: `~/ImageFlow/`).
      - Open image in Photoshop:
        ```javascript
        // macOS
        exec(`open -a "Adobe Photoshop" "${filePath}"`);
        // Windows
        exec(`start "" "C:\\Program Files\\Adobe\\Adobe Photoshop\\Photoshop.exe" "${filePath}"`);
        ```
      - Show system notification: "Task started: {title}. Image opened in Photoshop."
3. If no active task:
   a. Update tray to grey.

---

### REQ-ELECTRON-004: Activity Tracking

**Active Window Tracking:**
- Use `active-win` npm package.
- Poll every 10 seconds.
- Record: app name, window title, duration.
- Classify as productive/unproductive based on configurable app list.
- Batch send to API every 60 seconds: `POST /api/v1/activity/logs`.

**Idle Detection:**
- Use `electron.powerMonitor.getSystemIdleTime()`.
- If idle > 5 minutes → pause activity tracking, mark time as idle.
- If idle > 30 minutes → show notification: "Are you still working?"

---

### REQ-ELECTRON-005: Website Blocking

**Implementation:**
1. On login, fetch blocked websites: `GET /api/v1/organizations/blocked-websites/active`.
2. Re-fetch every 5 minutes (admin may update list).
3. Blocking method: Modify system hosts file.
   ```
   # ImageFlow Blocked Sites — DO NOT EDIT MANUALLY
   127.0.0.1 youtube.com
   127.0.0.1 www.youtube.com
   127.0.0.1 facebook.com
   127.0.0.1 www.facebook.com
   # End ImageFlow Block
   ```
4. Only apply blocks when a task timer is active.
5. Remove blocks when timer stops or app quits.
6. Log blocked attempts: if user tries to visit → `POST /api/v1/activity/blocked-attempts`.
7. **Requires elevated permissions** — show permission prompt on first use.
8. Graceful fallback: if hosts file cannot be modified (no permissions), log warning and continue without blocking.

---

### REQ-ELECTRON-006: Screenshot Capture

**Trigger:** If agency has screenshots enabled.

**Logic:**
1. Check if screenshotting is enabled: included in auth response or separate config endpoint.
2. Capture screenshot every 10 minutes during active tracking.
3. Use `electron.desktopCapturer` or `screenshot-desktop` package.
4. Compress to JPEG (quality: 50, max 500KB).
5. Upload: `POST /api/v1/activity/screenshots`.
6. Show subtle indicator in tray that screenshots are active.

---

### REQ-ELECTRON-007: Offline Queue

**Logic:**
1. If API calls fail (network error), queue them locally using `electron-store`.
2. Queued events: activity logs, blocked attempts, screenshots.
3. On reconnection, drain the queue in order.
4. Max queue size: 1000 events. Drop oldest if exceeded.

---

### REQ-ELECTRON-008: Auto-Update

**Implementation:**
- Use `electron-updater` with GitHub Releases or custom update server.
- Check for updates on launch and every 6 hours.
- Download update silently.
- Show notification: "Update available. Restart to apply."
- Apply on next restart.

---

### REQ-ELECTRON-009: Cannot Close During Active Task

**Logic:**
1. If timer is active and user tries to quit:
   - Show dialog: "You have an active task. Quitting will pause your timer. Continue?"
   - Options: "Stop Task & Quit" | "Cancel".
   - If "Stop Task & Quit" → call stop API, then quit.
2. If timer is NOT active → quit normally.

---

## 23. Module 18: Security & Hardening

### REQ-SEC-001: Password Requirements

- Minimum 8 characters.
- At least 1 uppercase letter.
- At least 1 lowercase letter.
- At least 1 number.
- At least 1 special character (!@#$%^&*).
- Bcrypt hash with 12 salt rounds.

### REQ-SEC-002: JWT Configuration

| Token | Expiry | Storage |
|-------|--------|---------|
| Access Token | 15 minutes | Frontend: Redux store (memory) |
| Refresh Token | 7 days (user), 24 hours (super admin) | Frontend: httpOnly cookie or secure storage |

### REQ-SEC-003: Request Security

- **Helmet.js:** Set security headers.
- **CORS:** Whitelist frontend origin only.
- **Content Security Policy:** Restrict script sources.
- **Request size limit:** 50MB (for image uploads), 1MB (for JSON).
- **SQL Injection:** Prisma ORM handles parameterization.
- **XSS:** Sanitize user inputs (task title, description, comments) using `xss` or `DOMPurify`.

### REQ-SEC-004: File Upload Security

- Validate MIME type server-side (not just extension).
- Rename files to UUID on upload (prevent path traversal).
- Do NOT serve uploaded files from the application directory.
- Cloudinary handles virus scanning in production.
- Max file size: configurable via platform settings (default 25MB).

### REQ-SEC-005: Account Lockout

- 5 failed login attempts → lock for 30 minutes.
- Show generic "Invalid credentials" (don't reveal if email exists).
- Log failed attempts for security monitoring.

### REQ-SEC-006: Webhook Security

- Stripe: verify signature with `stripe.webhooks.constructEvent()`.
- bKash: verify using shared secret / IP whitelist.
- Return 200 quickly, process asynchronously if needed.

### REQ-SEC-007: Super Admin 2FA

- TOTP-based (Google Authenticator / Authy).
- Use `speakeasy` or `otpauth` npm package.
- Setup flow: generate secret → show QR code → verify code → enable.
- Required for all super admin accounts.

### REQ-SEC-008: Data Isolation

- Every database query for tenant data MUST include `organizationId` in WHERE clause.
- The tenancy middleware enforces this automatically.
- No API endpoint should ever return data from another organization.
- Test this explicitly in integration tests.

### REQ-SEC-009: Environment Validation

On application startup, validate all required environment variables exist:
```javascript
const required = [
  'DATABASE_URL', 'JWT_SECRET', 'JWT_REFRESH_SECRET',
  'FRONTEND_URL', 'CLOUDINARY_CLOUD_NAME',
  'SMTP_HOST', 'SMTP_USER', 'SMTP_PASS'
];
required.forEach(key => {
  if (!process.env[key]) {
    console.error(`Missing required env var: ${key}`);
    process.exit(1);
  }
});
```

---

## 24. Module 19: Testing

### REQ-TEST-001: Test Structure

```
tests/
├── unit/
│   ├── services/
│   │   ├── auth.service.test.js
│   │   ├── task.service.test.js
│   │   ├── time.service.test.js
│   │   ├── payment.service.test.js
│   │   └── usage.service.test.js
│   └── utils/
│       ├── helpers.test.js
│       └── pagination.test.js
├── integration/
│   ├── auth.test.js
│   ├── tasks.test.js
│   ├── timeTracking.test.js
│   ├── users.test.js
│   ├── payments.test.js
│   ├── analytics.test.js
│   ├── superAdmin.test.js
│   └── tenancy.test.js
└── helpers/
    ├── setup.js          # Test database setup/teardown
    ├── factories.js      # Test data factories
    └── auth.helper.js    # Generate test tokens
```

### REQ-TEST-002: Auth Tests

```
describe('Auth API')
  POST /auth/register
    ✓ should register new agency admin and org
    ✓ should reject duplicate email
    ✓ should reject weak password
    ✓ should reject invalid email format
    ✓ should send verification email

  POST /auth/verify-email
    ✓ should verify email and return tokens
    ✓ should reject invalid token

  POST /auth/login
    ✓ should login with valid credentials
    ✓ should reject unverified email
    ✓ should reject invalid password
    ✓ should lock account after 5 failed attempts
    ✓ should reject login for suspended org
    ✓ should reject login for deactivated user

  POST /auth/refresh
    ✓ should return new tokens
    ✓ should reject revoked refresh token
    ✓ should reject expired refresh token
    ✓ should revoke old refresh token (rotation)

  POST /auth/forgot-password
    ✓ should send reset email
    ✓ should return 200 even for non-existent email

  POST /auth/reset-password
    ✓ should reset password with valid token
    ✓ should reject expired token
    ✓ should revoke all refresh tokens after reset
```

### REQ-TEST-003: Task Tests

```
describe('Task API')
  POST /tasks
    ✓ should create task (admin)
    ✓ should reject creation by designer
    ✓ should upload image to Cloudinary
    ✓ should reject invalid file type
    ✓ should enforce monthly task limit
    ✓ should enforce storage limit
    ✓ should notify assigned designer
    ✓ should validate required fields

  GET /tasks
    ✓ should return all org tasks for admin
    ✓ should return only assigned tasks for designer
    ✓ should filter by status
    ✓ should filter by priority
    ✓ should paginate results
    ✓ should search by title
    ✓ should NOT return tasks from other orgs

  PATCH /tasks/:id
    ✓ should update task (admin)
    ✓ should only allow status update (designer)
    ✓ should enforce status transitions
    ✓ should stop timer on completion
    ✓ should notify on reassignment

  DELETE /tasks/:id
    ✓ should soft-delete (set cancelled)
    ✓ should stop active timer
    ✓ should reject deletion by designer
```

### REQ-TEST-004: Time Tracking Tests

```
describe('Time Tracking API')
  POST /time-tracking/start
    ✓ should start timer for assigned task
    ✓ should reject if another timer is active
    ✓ should reject for unassigned task
    ✓ should update task status to in_progress
    ✓ should reject for completed task

  POST /time-tracking/stop
    ✓ should stop timer and calculate duration
    ✓ should set minimum duration to 1 minute
    ✓ should reject if no active timer

  GET /time-tracking/active
    ✓ should return active timer
    ✓ should return null if no active timer
```

### REQ-TEST-005: Tenancy Isolation Tests

```
describe('Multi-Tenancy Isolation')
  ✓ agency A cannot see agency B tasks
  ✓ agency A cannot see agency B users
  ✓ agency A cannot access agency B task by ID
  ✓ designer cannot access task from another org
  ✓ all list endpoints scope to organization
```

### REQ-TEST-006: Test Database

- Use a separate test database: `DATABASE_URL_TEST`.
- Before each test suite: run migrations, seed test data.
- After each test: truncate all tables (not drop — faster).
- Use factories for test data generation.

---

## 25. Module 20: DevOps & Deployment

### REQ-DEPLOY-001: Docker Configuration

**Backend Dockerfile:**
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY prisma ./prisma
RUN npx prisma generate
COPY src ./src
EXPOSE 5000
CMD ["node", "src/app.js"]
```

**Frontend Dockerfile:**
```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

**docker-compose.yml:**
```yaml
version: '3.8'
services:
  db:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: imageflow
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - pgdata:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build: ./backend
    environment:
      DATABASE_URL: postgresql://${DB_USER}:${DB_PASSWORD}@db:5432/imageflow
      JWT_SECRET: ${JWT_SECRET}
      JWT_REFRESH_SECRET: ${JWT_REFRESH_SECRET}
      FRONTEND_URL: ${FRONTEND_URL}
      NODE_ENV: production
    ports:
      - "5000:5000"
    depends_on:
      - db

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  pgdata:
```

### REQ-DEPLOY-002: Health Check

**Endpoint:** `GET /api/v1/health`
```json
{ "status": "ok", "timestamp": "2026-03-25T10:00:00Z" }
```

**Endpoint:** `GET /api/v1/health/deep`
```json
{
  "status": "ok",
  "database": "connected",
  "cloudinary": "reachable",
  "uptime": 86400
}
```

### REQ-DEPLOY-003: Logging

**Winston Configuration:**
- Console transport (development): colorized, simple format.
- File transport (production): JSON format, daily rotation.
  - `logs/error.log` — errors only.
  - `logs/combined.log` — all levels.
- Log levels: error, warn, info, http, debug.
- Include request ID in all log entries for tracing.

### REQ-DEPLOY-004: Hosting Recommendations

| Component | Free/Cheap Option | Production Option |
|-----------|------------------|-------------------|
| Backend | Railway / Render | AWS ECS / DigitalOcean App Platform |
| Frontend | Vercel / Netlify | Vercel / CloudFront |
| Database | Supabase (free tier) / Railway | AWS RDS / Supabase Pro |
| Image Storage | Cloudinary (free 25GB) | Cloudinary / AWS S3 |
| Email | SendGrid (100/day free) | SendGrid / AWS SES |
| Monitoring | Sentry (free tier) | Sentry / Datadog |
| Domain | Namecheap (~$10/yr) | Namecheap / Cloudflare |

### REQ-DEPLOY-005: CI/CD Pipeline (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:15-alpine
        env:
          POSTGRES_DB: imageflow_test
          POSTGRES_USER: test
          POSTGRES_PASSWORD: test
        ports: ['5432:5432']
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: cd backend && npm ci
      - run: cd backend && npx prisma migrate deploy
        env: { DATABASE_URL: 'postgresql://test:test@localhost:5432/imageflow_test' }
      - run: cd backend && npm test
        env: { DATABASE_URL: 'postgresql://test:test@localhost:5432/imageflow_test', JWT_SECRET: 'test-secret', JWT_REFRESH_SECRET: 'test-refresh' }

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      # Deploy to chosen provider (Railway/Render/AWS)

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: cd frontend && npm ci && npm run build
      # Deploy to Vercel/Netlify
```

---

## 26. Implementation Order

> **INSTRUCTION:** Follow this exact order. Each phase depends on the previous one. Complete all items in a phase before moving to the next.

### Phase 1: Foundation
1. Initialize backend project (Express, Prisma, folder structure).
2. Setup environment config and validation.
3. Create Prisma schema and run initial migration.
4. Setup global error handler, API response utilities, logging.
5. Initialize frontend project (Vite + React + Tailwind + Redux).
6. Create common UI components (Button, Input, Modal, Table, etc.).
7. Setup Redux store, API slice with re-auth logic.

### Phase 2: Authentication
8. Implement registration + email verification.
9. Implement login + JWT + refresh tokens.
10. Implement forgot/reset password.
11. Implement auth middleware + role middleware + tenancy middleware.
12. Implement rate limiting.
13. Build frontend auth pages (Login, Register, Forgot Password, Verify Email).
14. Build AuthGuard and RoleGuard components.

### Phase 3: Multi-Tenancy & Onboarding
15. Implement organization CRUD.
16. Implement invitation system (invite, accept).
17. Implement onboarding wizard API support.
18. Build frontend onboarding wizard.

### Phase 4: Plans & Usage
19. Implement plan CRUD (super admin).
20. Implement usage tracking service.
21. Implement usage enforcement middleware.

### Phase 5: Task Management
22. Implement task CRUD with validation.
23. Implement image upload (Cloudinary + local fallback).
24. Implement task comments.
25. Implement task revisions.
26. Implement bulk operations.
27. Build frontend task pages (list, create, detail).

### Phase 6: Time Tracking
28. Implement start/stop timer APIs.
29. Implement auto-stop cron job.
30. Build frontend timer components.
31. Implement "Start Task" UX flow (timer + download + instruction).

### Phase 7: Notifications
32. Setup WebSocket (Socket.io).
33. Implement notification service.
34. Implement email templates and sending.
35. Build frontend notification components (bell icon, dropdown, toast).

### Phase 8: Analytics
36. Implement analytics query endpoints.
37. Implement export (CSV).
38. Build frontend analytics pages with charts.

### Phase 9: Payments
39. Implement Stripe checkout + webhook handler.
40. Implement bKash checkout + callback handler.
41. Implement subscription management (upgrade/downgrade/cancel).
42. Implement renewal reminder cron job.
43. Build frontend billing pages.

### Phase 10: Super Admin
44. Implement super admin auth (separate login + 2FA).
45. Implement agency management APIs.
46. Implement impersonation.
47. Implement platform settings, announcements.
48. Implement revenue dashboard APIs.
49. Build frontend super admin panel (all pages).

### Phase 11: Productivity Monitoring
50. Implement activity log ingestion API.
51. Implement screenshot upload API.
52. Implement blocked websites CRUD.
53. Implement activity report API.
54. Build frontend productivity page.

### Phase 12: Electron App
55. Setup Electron project with Forge.
56. Implement login flow + secure token storage.
57. Implement task watcher + image downloader.
58. Implement Photoshop launcher.
59. Implement activity tracker.
60. Implement website blocker.
61. Implement screenshot capture.
62. Implement offline queue.
63. Implement auto-updater.
64. Implement system tray.

### Phase 13: Layout & Theme
65. Build MainLayout with sidebar.
66. Implement light/dark mode.
67. Wire all pages into routing structure.

### Phase 14: Testing
68. Write auth integration tests.
69. Write task integration tests.
70. Write time tracking tests.
71. Write tenancy isolation tests.
72. Write unit tests for services.

### Phase 15: Deployment
73. Create Dockerfiles and docker-compose.
74. Setup health check endpoints.
75. Configure CI/CD pipeline.
76. Deploy to hosting.

---

## 27. Environment Variables

### Backend `.env.example`

```env
# Server
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:5173

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/imageflow

# JWT
JWT_SECRET=your-secret-key-min-32-chars
JWT_REFRESH_SECRET=your-refresh-secret-key-min-32-chars
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Email (SendGrid)
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
EMAIL_FROM=noreply@imageflow.com

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PUBLISHABLE_KEY=pk_test_...

# bKash
BKASH_APP_KEY=your-app-key
BKASH_APP_SECRET=your-app-secret
BKASH_USERNAME=your-username
BKASH_PASSWORD=your-password
BKASH_BASE_URL=https://tokenized.sandbox.bka.sh/v1.2.0-beta

# Super Admin (initial seed)
SUPER_ADMIN_EMAIL=admin@imageflow.com
SUPER_ADMIN_PASSWORD=SuperSecure123!

# Sentry
SENTRY_DSN=https://your-sentry-dsn
```

### Frontend `.env.example`

```env
VITE_API_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:5000
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
VITE_APP_NAME=ImageFlow
```

### Electron `.env.example`

```env
API_URL=http://localhost:5000/api/v1
DOWNLOAD_PATH=~/ImageFlow
SCREENSHOT_INTERVAL=600000
ACTIVITY_POLL_INTERVAL=10000
TASK_POLL_INTERVAL=30000
```

---

## 28. API Route Map

### Public Routes (No Auth)
```
POST   /api/v1/auth/register
POST   /api/v1/auth/verify-email
POST   /api/v1/auth/login
POST   /api/v1/auth/super-admin/login
POST   /api/v1/auth/refresh
POST   /api/v1/auth/forgot-password
POST   /api/v1/auth/reset-password
POST   /api/v1/invitations/accept
GET    /api/v1/plans
GET    /api/v1/announcements/active
GET    /api/v1/health
GET    /api/v1/health/deep
POST   /api/v1/webhooks/stripe
GET    /api/v1/webhooks/bkash/callback
```

### Authenticated Routes — Any Role
```
POST   /api/v1/auth/logout
GET    /api/v1/notifications
PATCH  /api/v1/notifications/:id/read
POST   /api/v1/notifications/read-all
GET    /api/v1/notifications/unread-count
PATCH  /api/v1/users/profile
```

### Agency Admin Routes
```
GET    /api/v1/organizations/me
PATCH  /api/v1/organizations/me

POST   /api/v1/invitations
GET    /api/v1/users
PATCH  /api/v1/users/:id/status

POST   /api/v1/tasks
GET    /api/v1/tasks
GET    /api/v1/tasks/:id
PATCH  /api/v1/tasks/:id
DELETE /api/v1/tasks/:id
POST   /api/v1/tasks/bulk
POST   /api/v1/tasks/:id/comments
GET    /api/v1/tasks/:id/comments
POST   /api/v1/tasks/:id/revisions
GET    /api/v1/tasks/:id/revisions

GET    /api/v1/time-tracking/logs

GET    /api/v1/analytics/dashboard
GET    /api/v1/analytics/tasks-per-user
GET    /api/v1/analytics/time-distribution
GET    /api/v1/analytics/export

GET    /api/v1/activity/report
POST   /api/v1/organizations/blocked-websites
GET    /api/v1/organizations/blocked-websites
DELETE /api/v1/organizations/blocked-websites/:id

GET    /api/v1/subscriptions/current
POST   /api/v1/subscriptions/upgrade
POST   /api/v1/subscriptions/downgrade
POST   /api/v1/subscriptions/cancel
POST   /api/v1/subscriptions/reactivate
POST   /api/v1/payments/stripe/create-checkout
POST   /api/v1/payments/bkash/create-payment
POST   /api/v1/payments/apply-coupon
GET    /api/v1/payments/history
GET    /api/v1/payments/:id/invoice
```

### Designer Routes
```
GET    /api/v1/tasks
GET    /api/v1/tasks/:id
PATCH  /api/v1/tasks/:id              (status only)
POST   /api/v1/tasks/:id/comments
GET    /api/v1/tasks/:id/comments
GET    /api/v1/tasks/:id/download-image

POST   /api/v1/time-tracking/start
POST   /api/v1/time-tracking/stop
GET    /api/v1/time-tracking/active
GET    /api/v1/time-tracking/logs

GET    /api/v1/analytics/my-stats

POST   /api/v1/activity/logs
POST   /api/v1/activity/screenshots
POST   /api/v1/activity/blocked-attempts
GET    /api/v1/organizations/blocked-websites/active

POST   /api/v1/users/monitoring-consent
```

### Super Admin Routes
```
GET    /api/v1/super-admin/dashboard
GET    /api/v1/super-admin/agencies
GET    /api/v1/super-admin/agencies/:id
PATCH  /api/v1/super-admin/agencies/:id/suspend
PATCH  /api/v1/super-admin/agencies/:id/reactivate
DELETE /api/v1/super-admin/agencies/:id
POST   /api/v1/super-admin/agencies/:id/override-limits

POST   /api/v1/super-admin/impersonate/:userId
POST   /api/v1/super-admin/end-impersonation

POST   /api/v1/super-admin/plans
GET    /api/v1/super-admin/plans
GET    /api/v1/super-admin/plans/:id
PATCH  /api/v1/super-admin/plans/:id
DELETE /api/v1/super-admin/plans/:id

POST   /api/v1/super-admin/coupons
GET    /api/v1/super-admin/coupons
PATCH  /api/v1/super-admin/coupons/:id
DELETE /api/v1/super-admin/coupons/:id

GET    /api/v1/super-admin/revenue
GET    /api/v1/super-admin/payments
POST   /api/v1/super-admin/refunds

GET    /api/v1/super-admin/audit-logs
GET    /api/v1/super-admin/analytics/signups

GET    /api/v1/super-admin/settings
PATCH  /api/v1/super-admin/settings

POST   /api/v1/super-admin/announcements
GET    /api/v1/super-admin/announcements
PATCH  /api/v1/super-admin/announcements/:id
DELETE /api/v1/super-admin/announcements/:id
```

---

## 29. Glossary

| Term | Definition |
|------|-----------|
| **Organization** | An agency/company that subscribes to the platform. Each is an isolated tenant. |
| **Tenant** | Synonym for organization. Data is isolated between tenants. |
| **Agency Admin** | The owner/manager of an organization who creates tasks and manages designers. |
| **Designer** | A team member who executes image tasks with time tracking. |
| **Super Admin** | Platform operator who manages all agencies, plans, and platform config. |
| **Time Log** | A record of start/end time for a designer working on a specific task. |
| **Active Timer** | A time log where `isActive = true` and `endTime IS NULL`. Only one per user. |
| **Focus Score** | Percentage of tracked time spent in productive applications. |
| **Impersonation** | Super admin logging in as an agency admin to debug or assist. |
| **Grace Period** | Days after payment failure before access is restricted (default: 7 days). |
| **MRR** | Monthly Recurring Revenue — total of all active monthly subscription amounts. |
| **ARR** | Annual Recurring Revenue — MRR * 12. |

---

> **END OF DOCUMENT**
>
> This document contains all requirements needed to build the ImageFlow SaaS platform.
> Each requirement has a unique ID (REQ-XXX-NNN) for traceability.
> Follow the implementation order in Section 26 strictly.
> All API endpoints, request/response formats, and business logic are specified.
> No external decisions are needed — proceed with implementation.
