# TechToday

TechToday is a modern, responsive single-page technology news portal built with React, TypeScript, and Tailwind CSS. It is designed to deliver the latest news in Artificial Intelligence, Startups, Gadgets, and Policy with a clean, uncluttered user interface.

## Features

- **Hero Lead Story:** A prominent hero section for the most significant daily story, supporting both high-quality images and embedded video coverage.
- **Trending Sidebar:** A quick-glance list of the top fast-moving stories alongside a weekly digest newsletter subscription box.
- **Latest Articles Grid:** A clean and organized grid for secondary news content, featuring clear categorization and timestamps.
- **Embedded Video Section:** Contextually matched, directly playable YouTube video embeds within a dedicated horizontal media strip.
- **Dark Mode Support:** Built-in light/dark theme toggle for optimal reading experiences in any environment.
- **Fully Responsive:** Beautifully adapts to mobile, tablet, and desktop screens.

## Tech Stack

- **Frontend Framework:** [React 19](https://react.dev/) (via [Vite](https://vitejs.dev/))
- **Language:** TypeScript
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository and navigate to the project directory.
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and visit the local URL provided in the terminal (usually `http://localhost:3000` or `http://localhost:5173`).

### Building for Production

To create a production-ready build, run:

```bash
npm run build
```

The compiled assets will be placed in the `dist` directory.

## Project Structure

- `src/components/`: Contains all modular React UI components (`Header`, `Hero`, `NewsGrid`, `Trending`, `VideoSection`, `Footer`).
- `src/data.ts`: Contains the mock article and video data populating the frontend.
- `src/types.ts`: Defines the TypeScript interfaces for articles, videos, and categories.
- `src/App.tsx`: The main application layout assembling all the sections.
- `src/index.css`: Global CSS and Tailwind directives.
