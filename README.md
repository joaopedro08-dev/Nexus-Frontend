# 🚀 Nexus Web Interface

The **Nexus Web Interface** is a modern, fast, and highly interactive web application.  
It allows users to chat with an advanced artificial intelligence by sending text and images through a sleek, responsive, and real-time chat experience.

---

## ✨ Highlights

- **Fluid Chat Experience** – Smooth entry animations and state transitions powered by Framer Motion  
- **Multimodal Mode** – Integrated image upload and camera capture for AI image analysis  
- **Markdown Support** – Full Markdown rendering with syntax highlighting and GFM support  
- **Responsive Design** – Optimized for Desktop, Tablet, and Mobile, with safe-area-inset support  
- **Native Dark Mode** – Full light and dark theme support via `next-themes`  
- **Real-Time Feedback** – Connectivity alerts (offline mode) and polished loading states  

---

## 🛠️ Tech Stack

- **Next.js 16+** – React framework with App Router  
- **Tailwind CSS** – Utility-first styling for a consistent UI  
- **Framer Motion** – Animation engine for micro-interactions and layouts  
- **Lucide React** – Lightweight and modern icon library  
- **Sonner** – Toast and notification management  
- **Vercel Speed Insights** – Real-time performance monitoring  

---

## 📦 Running the Project

### 1. Clone the repository

```bash
git clone https://github.com/your-username/message-frontend.git
cd message-frontend
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
NEXT_PUBLIC_PRODUCTION_API=https://nexus-backend-production-6757.up.railway.app/graphql
NEXT_PUBLIC_LOCALHOST_API=http://localhost:4000/graphql
```

### 4. Start the development server

```bash
pnpm run dev
```

The app will be available at:

```
http://localhost:3000
```

---

## 📐 Project Structure

```
src/
├── app/            # Routes and main layout (Next.js App Router)
├── components/
│   ├── app/        # Layout components (Header, Main)
│   ├── chat/       # Chat-specific components (Input, Message, Camera)
│   └── ui/         # Shacn/UI components (Buttons, Cards, Spinners)
├── services/       # API calls and GraphQL integration
└── lib/            # Utilities and shared configuration
```
