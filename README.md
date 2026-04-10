# SkyFarm 🌾

**India's #1 Smart Farming App** — Empowereing farmers with AI-driven pest detection, precision spraying drones, and real-time crop monitoring.

![SkyFarm Logo](public/images/skyfarm-logo-transparent.png)

## 🚀 Features

-   **AI Pest Detection**: Instantly identify pests like Pink Bollworm using advanced computer vision.
-   **Smart Drone Spraying**: Precision application of pesticides only where needed, reducing waste and protecting health.
-   **Animal Intrusion Alerts**: Real-time detection and deterrent system for goats, wild boar, and cattle.
-   **NDVI Health Mapping**: Live aerial monitoring of field health zones (A, B, C, D).
-   **30-Day Pest Insights**: Predictive analytics for upcoming pest risks and scheduled preventions.
-   **Multi-language Support**: Fully localized in English (EN), Hindi (हि), and Marathi (म).

## 🛠️ Tech Stack

-   **Frontend**: React + Vite + TypeScript
-   **Styling**: Vanilla CSS with modern HSL palettes
-   **Backend**: Firebase (Auth & Hosting)
-   **Icons**: Realistic 3D generated agricultural assets

## 📦 Getting Started

### Prerequisites

-   Node.js (v18+)
-   pnpm

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/elaakshi1206/SKYFARM.git
    cd SKYFARM
    ```

2.  Install dependencies:
    ```bash
    pnpm install
    ```

3.  Configure Environment Variables:
    Create a `.env` file in `artifacts/skyfarm` with your keys:
    ```env
    VITE_FIREBASE_API_KEY=your_key
    VITE_WEATHERAPI_KEY=your_key
    VITE_NEWSAPI_KEY=your_key
    ```

4.  Run Development Server:
    ```bash
    pnpm dev
    ```

## 🌐 Deployment

The project is configured for **Firebase Hosting**. To deploy:

```bash
pnpm build
firebase deploy
```

## 📄 License

MIT License
