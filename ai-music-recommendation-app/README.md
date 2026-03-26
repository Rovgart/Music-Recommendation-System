# 🎵 Mood-Based Music Recommendation App

### **Engineering Thesis Project**
A high-performance, cross-platform mobile application built with **React Native** and **Expo**. The core engine utilizes **AI-driven Vector Search** to provide personalized music recommendations based on semantic analysis of user emotional input.

---

## 🚀 Key Features

* **Mood-to-Music Mapping:** Users can describe their current emotional state to discover matching tracks.
* **Semantic Vector Search:** Integrates **Firebase Vector Search** and **Google Cloud Functions** to perform high-accuracy similarity matching between user input and music metadata.
* **Vector Embeddings:** Uses advanced embedding models to translate text-based moods into mathematical vectors for real-time discovery.
* **Cross-Platform Architecture:** Single TypeScript codebase running seamlessly on **iOS** and **Android**.
* **Scalable Backend:** Serverless architecture ensuring low latency and high availability.

---

## 🛠 Tech Stack

* **Frontend:** React Native (Expo), TypeScript, Expo Router.
* **Backend:** Firebase (Firestore, Cloud Functions).
* **AI/ML:** Vector Search Extension, Embeddings API.
* **State Management:** React Hooks & Zustand.
* **Styling:** NativeWind / Tailwind CSS.

---

## 🏗 Architecture Decision: Firebase JS SDK

To ensure maximum stability and seamless cross-platform compatibility, this project utilizes the **Firebase JS SDK**. This approach was chosen as a strategic architectural decision to:
1.  Maintain a **unified codebase** across iOS and Android.
2.  Avoid native build overhead and potential library conflicts (e.g., CocoaPods issues).
3.  Ensure consistent performance for real-time vector search queries without native dependency constraints.

---

## ⚙️ Setup & Installation

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/Daniel/ai-music-recommendation-app.git](https://github.com/Daniel/ai-music-recommendation-app.git)
    cd ai-music-recommendation-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Firebase:**
    * Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/).
    * Enable **Firestore** and the **Vector Search** extension.
    * Create a `.env` file in the root directory based on `.env.example`.

4.  **Native Prebuild (Optional):**
    ```bash
    npx expo prebuild
    ```

5.  **Start the app:**
    ```bash
    npx expo start
    ```

---

## 🔒 Security & Best Practices

* **Environment Variables:** All API keys and Firebase configurations are managed via environment variables.
* **Provider Agnostic:** The recommendation engine is designed to be provider-agnostic, allowing for future integrations with Spotify, SoundCloud, or YouTube Music APIs.

---

### **Author**
**Daniel** – *Computer Science Engineer (B.Eng.)*
Specializing in Internet and Mobile Technologies | Full-stack Developer.