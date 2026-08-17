# ATHLETEX — Full-Stack Sports Networking & Talent Discovery Platform

> **"Connect. Compete. Get Discovered."**

AthleteX is a modern full-stack web platform built for football (soccer) talent discovery and professional sports networking. The platform connects football players, UEFA-certified coaches, elite scouts, and professional clubs in one centralized digital ecosystem.

---

## 🚀 Key Highlights & Architectural Features

- **Zero-Setup Database Flexibility**: Seamlessly operates on **MongoDB Atlas** (via `MONGODB_URI` environment variable) or automatically spins up an embedded in-memory MongoDB instance for instant zero-configuration local college demonstrations.
- **1-Click Instant Demo Login Bar**: Effortlessly switch between `Player` (Marcus Silva), `Coach` (Roberto Mancini), `Scout` (Jean-Paul Dupont), `Club` (Metro City FC), and `Administrator` without typing credentials.
- **Multi-Tier Role Architecture**: Customized dashboards, action permissions, and workflows for Players, Coaches, Scouts, Teams, and Platform Admins.
- **Interactive Player Portfolio 2.0**: Recharts tactical radar attributes (Passing, Dribbling, Pace, Stamina, Defending, Vision), match logs, and dynamic **AthleteX Performance Score** calculation.
- **Scouting Marketplace & Trial Applications**: Real-time opportunity listings (Club Trials, Academy Recruitment, Scouting Days, Scholarships) with 2-way application tracking and candidate evaluation panels.
- **Social Football Feed**: Rich post composer with category tagging (`Training`, `Match`, `Achievement`, `Opportunity`), comments, instant likes, and community moderation.
- **Direct Messaging & Notifications Center**: Real-time WebSocket (Socket.io) messaging gateway backed by persistent MongoDB storage and unread badge alerts.
- **Admin Control Suite**: Full administrative oversight for blue badge verification, user moderation/blocking, flagged reports resolution, and platform telemetry.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS & Modern Sports-Tech Design System
- **Routing**: React Router v6 with Role-Based Protected Guards
- **Data Visualization**: Recharts (Radar Attributes, Performance Metrics)
- **Icons**: Lucide React
- **API Client**: Axios with JWT Bearer Interceptors
- **Real-Time Client**: Socket.io Client

### Backend
- **Runtime**: Node.js & Express.js
- **Database**: MongoDB with Mongoose ODM
- **Real-Time Gateway**: Socket.io Server
- **Security**: JWT (JSON Web Tokens), bcryptjs password hashing, CORS, input sanitization
- **File & Media Handling**: Structured attachments & embed support

---

## 🔑 Pre-Seeded Demo Credentials

| Role | Demo Email | Password | Pre-Configured Persona |
|---|---|---|---|
| **Player** | `player@athletex.demo` | `Demo@123` | Marcus Silva (Attacking Midfielder, London) |
| **Coach** | `coach@athletex.demo` | `Demo@123` | Roberto Mancini (UEFA Pro Head Coach) |
| **Scout** | `scout@athletex.demo` | `Demo@123` | Jean-Paul Dupont (European Scout) |
| **Team / Club** | `team@athletex.demo` | `Demo@123` | Metro City FC (National League Club) |
| **Administrator**| `admin@athletex.demo` | `Admin@123` | AthleteX Platform Compliance Admin |

*(These accounts and realistic football dataset are automatically populated on first start or via `npm run seed`).*

---

## ⚙️ Quick Start & Installation

### Prerequisites
- Node.js (v18+ recommended)
- npm (v9+)

### 1. Start Backend Server
```bash
cd server
npm install
npm run dev
```
*Backend starts on `http://localhost:5000` with auto-seeded demo data.*

### 2. Start Frontend Client
```bash
cd client
npm install
npm run dev
```
*Frontend opens at `http://localhost:5173`.*

---

## 📡 REST API Reference Overview

### Authentication (`/api/auth`)
- `POST /api/auth/register` — Register new user and initialize role profile
- `POST /api/auth/login` — Login and receive JWT token
- `GET /api/auth/me` — Fetch current user and role profile
- `PUT /api/auth/password` — Update account password
- `PUT /api/auth/settings` — Update privacy and notification preferences

### Talent Discovery & Profiles (`/api/users` & `/api/profiles`)
- `GET /api/users` — Search and filter users by role, position, foot, age, score
- `GET /api/users/:id` — Get full public user profile
- `PUT /api/profiles/player` — Update player attributes, skills, and match stats
- `PUT /api/profiles/stats` — Update match statistics and recalculate AthleteX Score

### Social Feed (`/api/posts`)
- `GET /api/posts` — Get posts by category with pagination
- `POST /api/posts` — Create new post with category and media attachments
- `POST /api/posts/:id/like` — Toggle like on post
- `POST /api/posts/:id/comments` — Add tactical comment to post

### Opportunities & Trials (`/api/opportunities` & `/api/applications`)
- `GET /api/opportunities` — List active scouting opportunities and trials
- `POST /api/opportunities` — Publish new opportunity (Coach/Scout/Team/Admin)
- `POST /api/opportunities/:id/save` — Bookmark opportunity
- `POST /api/applications` — Submit trial application with statement and video reel
- `GET /api/applications/my` — Track applicant status
- `GET /api/applications/received` — Review candidates for published opportunities
- `PUT /api/applications/:id/status` — Update candidate status (`Under Review`, `Shortlisted`, `Accepted`, `Rejected`)

### Direct Messaging & Notifications (`/api/messages` & `/api/notifications`)
- `GET /api/messages/conversations` — Active chat threads with unread counts
- `GET /api/messages/:userId` — Fetch conversation history with peer
- `POST /api/messages` — Send direct message with real-time socket delivery
- `GET /api/notifications` — Fetch user activity notifications
- `PUT /api/notifications/read-all` — Mark all notifications read

### Administration (`/api/admin`)
- `GET /api/admin/stats` — Platform metrics and telemetry KPIs
- `GET /api/admin/users` — User management and moderation table
- `PUT /api/admin/users/:id/verify` — Toggle blue verified checkmark badge
- `PUT /api/admin/users/:id/block` — Suspend / restore user account
- `DELETE /api/admin/users/:id` — Permanently delete user and records
- `GET /api/reports` & `PUT /api/reports/:id` — Review and resolve moderation flags

---

## 🎓 College Project & Portfolio Demonstration Guide

1. **Open Landing Page** (`/`): Present the modern sports-tech design, live animated counters, 4-step process, and hero pitch visual.
2. **Instant 1-Click Evaluation**: Click **"Player Demo"** on the top bar to immediately log in as Marcus Silva.
3. **Player Dashboard & Radar**: Explore the interactive tactical radar chart, season stats, profile completion bar, and recommended trials.
4. **Talent Discovery**: Navigate to **Discover**, filter by "Midfielder", foot "Both", or minimum score "85+", and observe dynamic results.
5. **Apply for Trials**: Open **Opportunities**, select "Elite U21 First Team Pathway Trials", and submit an application with highlight reel link.
6. **Switch to Coach/Club**: Use the 1-click bar to switch to Coach Roberto Mancini or Team Metro City FC, open **Applications**, and shortlist Marcus Silva.
7. **Real-Time Messaging**: Message between accounts in **Messages** and observe immediate socket updates.
8. **Admin Moderation**: Switch to **Admin Demo** to review platform telemetry, issue blue verified checkmarks, and resolve reports.
