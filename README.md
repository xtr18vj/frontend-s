# Organization & Team Management UI

A Next.js application with TypeScript, App Router, and Tailwind CSS featuring a Neubrutalist design style with a monochromatic blue theme.

## Features

- 🏢 **Create Organization** - Set up your company workspace
- ✉️ **Invite Team Members** - Send email invitations
- 🛡️ **Assign Roles** - Define Admin, Member, Viewer permissions
- 👥 **Team List** - Manage and monitor your team

## Tech Stack

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Geist Font** as primary typography

## Design System

### Color Palette

| Element | Hex Code | Usage |
|---------|----------|-------|
| Primary Brand | `#1e3a8a` | Sidebar, Headers, Main Labels |
| High-Contrast Text | `#00008b` | Audit Trail Messages |
| Page Background | `#f0f7ff` | Light Blue Wash |
| Card Background | `bg-blue-50` | Soft Blue/White |
| Neubrutalist Shadow | `#bfdbfe` | Thick 2D shadows |
| Dark Mode BG | `#0f172a` | Dark background |
| Dark Mode Text | `#93c5fd` | Light blue text |

### Neubrutalist Style

- Thick borders (4px)
- Heavy box shadows
- Minimal rounded corners (rounded-md)
- High contrast colors
- Bold typography

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
org-team-ui/
├── app/
│   ├── globals.css          # Global styles & Geist font
│   ├── layout.tsx           # Root layout with sidebar
│   ├── page.tsx             # Dashboard/Home
│   ├── organization/
│   │   └── create/
│   │       └── page.tsx     # Create organization screen
│   └── team/
│       ├── page.tsx         # Team list/overview
│       ├── invite/
│       │   └── page.tsx     # Invite members screen
│       └── roles/
│           └── page.tsx     # Assign roles screen
├── components/
│   ├── Sidebar.tsx          # Navigation sidebar
│   ├── ThemeProvider.tsx    # Dark mode provider
│   └── ui/
│       ├── Button.tsx       # Neubrutalist button
│       ├── Card.tsx         # Card components
│       ├── Input.tsx        # Form input
│       ├── Select.tsx       # Dropdown select
│       ├── Avatar.tsx       # User avatar
│       ├── Badge.tsx        # Status badges
│       └── index.ts         # Exports
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript config
└── package.json
```

## Screens

### 1. Dashboard (Home)
- User journey flow diagram
- Quick action cards
- Recent activity audit trail

### 2. Create Organization
- Organization name, industry, team size
- Logo upload
- Progress indicator

### 3. Invite Team Members
- Email tag input
- CSV import option
- Invitation link sharing
- Pending invites tracker

### 4. Assign Roles
- Member list with role dropdowns
- Role permissions guide
- Role distribution stats

### 5. Team List
- Search and filter
- Member cards with status
- Quick actions (edit, delete)
- Stats overview

## Dark Mode

Toggle dark mode using the sidebar button. The app supports:
- Dark background: `#0f172a`
- Light text: `#93c5fd`
- Adjusted shadows and borders

## License

MIT
