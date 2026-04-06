# Finance Dashboard UI

A beautiful and dynamic web application for tracking finances. Built with React.js, Vite, and styled with Tailwind CSS, this project provides a modern dashboard interface featuring animated charts, balance tracking, and responsive layouts.

## Features
- **Dashboard Overview**: Quick glance at total balance, recent transactions, and financial statistics.
- **Interactive Charts**: Visualizations using Recharts.
- **Smooth Animations**: Powered by Framer Motion.
- **Modern UI**: Icons from Lucide React and utility-first styling with Tailwind CSS.
- **Responsive Design**: Works on desktops, tablets, and phones.

## Tech Stack
- [React (v19)](https://react.dev)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router DOM](https://reactrouter.com/)
- [Recharts](https://recharts.org/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)

## Detailed Setup Instructions

Follow these instructions to get the application running on your local machine.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine. You can verify it by running `node -v` in your terminal.

### 1. Installation
Clone the repository (or extract the folder) and open a terminal inside the project directory:

```bash
cd assignment
```

Install the required dependencies using npm:

```bash
npm install
```

### 2. Available Scripts

In the project directory, you can run the following commands:

#### Start the Development Server
This is the primary command you will use to run the app during development. It starts the Vite development server with Hot Module Replacement (HMR).

```bash
npm run dev
```

After running this command, open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

#### Build for Production
When you are ready to deploy the app, use this command. It optimizes the build for the best performance and outputs the files to the `dist` folder.

```bash
npm run build
```

#### Preview the Production Build
To check how the production build looks and behaves locally before actually deploying it, you can serve the `/dist` directory locally. First run `npm run build`, then:

```bash
npm run preview
```

#### Lint the Code
To catch errors and enforce coding standards, you can run the ESLint test.

```bash
npm run lint
```

## Folder Structure

A brief overview of where to find things:
- `src/components/` - Reusable UI elements and sections (e.g., `ChartSection.jsx`, etc.).
- `src/pages/` - Main page views like Dashboard or Register.
- `src/context/` - State management context files (e.g., `AuthContext.jsx`).
- `public/` - Static assets.
