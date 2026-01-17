# Yellowstone Health Clinic (黃石健康診所) - Official Website

This is the official PWA-ready website for **Yellowstone Health Clinic (黃石健康診所)**, a high-end rehabilitation and physical therapy center located in Banqiao, New Taipei City.

## 🏥 Project Overview

The website serves as the digital front door for the clinic, which is currently in the preparation phase (Grand Opening Late 2025). It features a premium, trustworthy design ("Warm Amber" & "Professional Teal") and provides essential information about services, the medical team, and appointment procedures.

### Key Features
*   **High-End Visual Identity**: Custom-generated assets (Hero, Logo, Spirit Background) reflecting the "Yellowstone" brand spirit.
*   **Progressive Web App (PWA)**: Fully configured with `next-pwa` for installability and offline support.
*   **Responsive Design**: Mobile-first approach using Tailwind CSS.
*   **Real-World Data**: Accurate address and service information based on actual clinic planning (Physical Therapy, Speech Therapy, etc.).
*   **Recruitment Focus**: Currently features a "Team Assembling" section to align with the clinic's pre-opening status.

## 🛠 Tech Stack

*   **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **PWA**: [next-pwa](https://github.com/shadowwalker/next-pwa)
*   **Language**: TypeScript

## 🚀 Getting Started

### Prerequisites

*   Node.js 18+
*   npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/YOUR_USERNAME/yellowstone-clinic.git
    cd yellowstone-clinic
    ```

2.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  Run the development server:
    ```bash
    npm run dev -- --webpack
    ```
    *(Note: We use `--webpack` flag for specific compatibility with next-pwa in this setup)*

4.  Open [http://localhost:3000](http://localhost:3000) with your browser.

## 📂 Project Structure

*   `/app`: Next.js App Router pages and layouts.
*   `/public`: Static assets including PWA icons and generated images.
*   `/scripts`: Automation scripts (e.g., `setup-assets.mjs` for downloading updated assets).

## 🎨 Design System

*   **Primary Color (Teal)**: `#0F766E` (Professionalism, Trust)
*   **Secondary Color (Amber)**: `#F59E0B` (Warmth, Energy, Yellowstone Spirit)

## 📄 License

This project is proprietary software for Yellowstone Health Clinic.
