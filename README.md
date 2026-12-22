# CampusCore - Education OS

CampusCore is a modular college ERP application designed
to unify academic administration, faculty operations,
and student services within a single platform.

This repository contains the CampusCore frontend.

## Development Status

**Version:** 1.0.0 (Development)

The frontend foundation and shared application shell
are implemented. Academic modules, authentication,
role-based routing, and backend integration are pending.

This application is not yet production-ready.

## Implemented Features

- React and TypeScript application foundation
- Responsive desktop, tablet, and mobile layout
- Collapsible desktop sidebar
- Mobile navigation drawer
- Light, Dark, and System appearance modes
- Persistent theme preferences
- Automatic system appearance synchronization
- Early theme initialization
- Centralized branding configuration
- Reusable developer footer
- Shared UI components
- Environment configuration validation
- Custom application favicon

## Planned Application Modules

### Admin

- Academic structure management
- Student and faculty management
- Class allocation and enrollment
- Attendance reports
- Timetable management
- Examination and result management
- Academic requests
- Announcements and account management

### Faculty

- Assigned classes
- Attendance management
- Timetable
- Assignments and grading
- Study materials
- Examination marks
- Academic requests and notifications

### Student

- Academic dashboard
- Attendance and timetable
- Assignments and study materials
- Examinations and results
- Academic requests
- Personal study planner
- File management and notifications

## Technology Stack

| Category | Technology |
| --- | --- |
| Framework | React |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui and Radix UI |
| Icons | Lucide React |
| Typography | Inter Variable |
| Routing | React Router |
| Server State | TanStack Query |
| HTTP Client | Axios |
| Forms | React Hook Form |
| Validation | Zod |
| Tables | TanStack Table |
| Charts | Recharts |
| Notifications | Sonner |
| Date Utilities | date-fns |
| Code Quality | Oxlint and Prettier |

Some installed libraries are reserved for upcoming
development phases and are not yet integrated.

## Project Structure

```text
src/
  api/
  assets/
  components/
    common/
    ui/
    forms/
    tables/
    charts/
  config/
  features/
  hooks/
  layouts/
  lib/
  pages/
    admin/
    faculty/
    student/
    auth/
    common/
    errors/
  providers/
  routes/
  types/
  utils/
```

Feature directories are prepared for future implementation.

## Getting Started

### Prerequisites

- Node.js 24 recommended
- npm
- Git

### Installation

```bash
git clone https://github.com/sezanmathakiya/campuscore-frontend.git
cd campuscore-frontend
npm ci
```

### Environment Configuration

Create a local `.env` file using `.env.example`.

PowerShell:

```powershell
Copy-Item .env.example .env
```

Environment variables:

| Variable | Default |
| --- | --- |
| VITE_APP_NAME | CampusCore |
| VITE_APP_VERSION | 1.0.0 |
| VITE_API_BASE_URL | http://127.0.0.1:3001/api |
| VITE_API_TIMEOUT | 15000 |

Vite environment variables are exposed to the browser.
Never store passwords, database credentials, JWT signing
secrets, or private API keys in frontend variables.

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Code Quality

```bash
npm run lint -- --deny-warnings
```

## Verification

The current application shell has passed production
build and strict lint verification.

Manual browser verification covers:

- Desktop and mobile navigation
- Mobile drawer dismissal
- Theme preference persistence
- Desktop sidebar collapse and expansion
- Tablet responsiveness at 820px
- Automatic system theme synchronization
- Mobile overflow checks at 320px and 390px
- Browser console error checks

Comprehensive accessibility, automated browser testing,
navigation scroll reset, and backend integration testing
remain pending.

## Backend Repository

[CampusCore Backend](https://github.com/sezanmathakiya/campuscore-backend)

The backend provides the REST API and database layer.
Frontend API integration is planned for subsequent phases.

## Developer

Designed & Developed by **Sezan Mathakiya**

- GitHub: https://github.com/sezanmathakiya
- Email: sezanmathakiya70@gmail.com

## License

This project is licensed under the MIT License.
See the LICENSE file for details.