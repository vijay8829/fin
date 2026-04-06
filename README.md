# FinVue - Personal Finance Dashboard

FinVue is a modern, interactive personal finance dashboard built with React, TypeScript, and Tailwind CSS. It allows users to track their income, expenses, and overall financial health with real-time insights and a polished user interface.

## Features

- **Dashboard Overview**: Summary cards for Balance, Income, and Expenses with interactive charts.
- **Transaction Management**: Full CRUD operations for transactions (Admin only), with advanced filtering, sorting, and search.
- **Role-Based Access Control (RBAC)**: Switch between 'Admin' and 'Viewer' roles to see how the UI adapts.
- **Financial Insights**: Automated spending analysis, savings rate calculation, and budget alerts.
- **Settings & Profile**: Customizable user profile and currency preferences.
- **Dark Mode**: Seamless transition between light and dark themes.
- **Data Persistence**: All data is saved to the browser's Local Storage.
- **Export Functionality**: Export your transaction history as a JSON file.

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animations**: Framer Motion (Motion)
- **State Management**: Custom React Hooks & Context-like patterns

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## Project Structure

- `src/components/`: Reusable UI components (Sidebar, Card, Tables, Charts).
- `src/hooks/`: Custom hooks for data management and logic.
- `src/lib/`: Utility functions and formatting helpers.
- `src/types.ts`: TypeScript interfaces and types.
- `src/constants.ts`: Mock data and configuration constants.

## License

MIT
"# fina" 
