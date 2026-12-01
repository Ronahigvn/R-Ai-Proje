# R-Ai: Yapay Zekâ Destekli Online C# Eğitim Sistemi

**R-Ai**, C# programlama dilini öğrenmek ve pratik yapmak isteyen kullanıcılar için geliştirilmiş, gerçek zamanlı kod analizi ve yapay zekâ destekli geri bildirim sunan web tabanlı bir eğitim platformudur.

## Öne Çıkan Özellikler

* **Çift Modlu Öğrenme Deneyimi:** Yapılandırılmış konu anlatımları ile uygulamalı kodlama alıştırmalarını birleştiren etkileşimli arayüz.
* **Roslyn Tabanlı Statik Kod Analizi (`AnalyzerApi`):** Kullanıcının yazdığı C# kodlarını sunucu tarafında derleyip sözdizimi (syntax) ve mantık hatalarını anlık olarak tespit etme.
* **Yapay Zekâ Destekli Rehberlik (Gemini AI):** Hata mesajlarını sadeleştiren, bağlama duyarlı ipuçları ve iyileştirme önerileri üreten akıllı asistan entegrasyonu.
* **Kullanıcı Yönetimi ve İlerleme Takibi:** Firebase Authentication ve Firestore altyapısı ile güvenli oturum açma ve öğrenme geçmişi kaydı.

## Kullanılan Teknolojiler

* **Frontend:** React.js, Tailwind CSS, JavaScript
* **Backend & Kod Analizi:** C#, ASP.NET Core Web API, Microsoft.CodeAnalysis (Roslyn)
* **Yapay Zekâ:** Google Gemini API
* **Veritabanı & Kimlik Doğrulama:** Firebase Firestore, Firebase Authentication

## Proje Mimarisi

R-Ai-Proje/
├── AnalyzerApi/        # ASP.NET Core Web API & Roslyn kod analiz servisi
├── frontend/           # React.js & Tailwind CSS tabanlı kullanıcı arayüzü
├── package.json        # Kök dizin bağımlılık yapılandırması
└── README.md           # Proje dokümantasyonu
Kurulum ve Çalıştırma
1. Depoyu Klonlayın
Bash
git clone [https://github.com/](https://github.com/)<kullanici-adin>/R-Ai-Proje.git
cd R-Ai-Proje
2. Backend (AnalyzerApi) Kurulumu
Bash
cd AnalyzerApi
dotnet restore
dotnet run
(Gerekli API anahtarlarını ve ortam değişkenlerini appsettings.json veya kullanıcı gizli dizileri üzerinden yapılandırın.)

3. Frontend Kurulumu
Bash
cd ../frontend
npm install
npm start

# R-Ai: AI-Powered Online C# Learning System

**R-Ai** is a web-based educational platform designed for users looking to learn and practice the C# programming language, offering real-time static code analysis and AI-powered feedback.

## Key Features

- **Dual-Mode Learning Experience:** An interactive interface combining structured theoretical lessons with hands-on coding exercises.
- **Roslyn-Based Static Code Analysis (`AnalyzerApi`):** Compiles user-submitted C# code on the server side to detect syntax and semantic errors in real time.
- **AI-Powered Guidance (Gemini AI):** An intelligent assistant integration that simplifies compiler error messages and provides context-aware hints and code improvement suggestions.
- **User Management & Progress Tracking:** Secure authentication and learning history tracking powered by Firebase Authentication and Firestore.

## Tech Stack

- **Frontend:** React.js, Tailwind CSS, JavaScript
- **Backend & Code Analysis:** C#, ASP.NET Core Web API, Microsoft.CodeAnalysis (Roslyn)
- **Artificial Intelligence:** Google Gemini API
- **Database & Authentication:** Firebase Firestore, Firebase Authentication

## Project Architecture

R-Ai-Proje/
├── AnalyzerApi/        # ASP.NET Core Web API & Roslyn code analysis service
├── frontend/           # React.js & Tailwind CSS user interface
├── package.json        # Root directory dependency configuration
└── README.md           # Project documentation

Installation & Setup

1. Clone the Repository
Bash
git clone [https://github.com/](https://github.com/)<your-username>/R-Ai-Proje.git
cd R-Ai-Proje
2. Backend (AnalyzerApi) Setup
Bash
cd AnalyzerApi
dotnet restore
dotnet run
(Configure the required API keys and environment variables in appsettings.json or via user secrets.)
3. Frontend Setup
Bash
cd ../frontend
npm install
npm start
