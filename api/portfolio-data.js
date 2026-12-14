const portfolioContext = `
ABOUT ALEYNA KARAAĞAÇ:
Aleyna Karaağaç was born on March 25, 2003 (25 Mart 2003). She is a 4th-year Computer Engineering student at Gazi University (Ankara, Türkiye), expected to graduate in June 2027. She focuses on AI/ML and backend development: she researches multi-agent LLM systems at Gazi AI Center and builds end-to-end systems ranging from LSTM-based prediction models (74% Macro F1) to microservice backends with FastAPI, PostgreSQL and Docker. She values secure, scalable and user-centric software solutions.

CAREER GOAL:
She is looking for an AI/ML Engineer or backend developer internship or junior role.

EDUCATION:
- Computer Engineering (BSc), Gazi University (2022 - Present, expected graduation: June 2027) | GPA: 3.40 / 4.00
- High School, Şehit Oğuzhan Yaşar Anadolu Lisesi (2018 - 2021) | Graduation Grade: 95.4 / 100

FOREIGN LANGUAGES & EXAM SCORES:
- English: B2 Upper-Intermediate Level (Fluent reading, writing, and professional communication)
- YÖKDİL Exam (Science & Engineering / Fen Bilimleri): Score 78.75 / 100 (August 2026)

TECHNICAL SKILLS:
- Programming Languages: Python, Java, C, C#, JavaScript, HTML/CSS
- Backend & API: FastAPI, ASP.NET Core MVC, RESTful API, gRPC, JWT, SQLAlchemy, Entity Framework Core, ASP.NET Identity
- Frontend & Mobile: React.js, Bootstrap, Android (Java/XML)
- Databases & Messaging: PostgreSQL, MSSQL, SQLite, Redis, RabbitMQ
- AI/ML & Data Science: PyTorch, Scikit-learn, Pandas, NumPy, OpenAI Whisper & GPT API, Google Gemini API, Microsoft Presidio, MediaPipe, OpenCV, SHAP, LSTM, CNN, ResNet50, Optical Flow, Streamlit, Altair
- DevOps & Tools: Docker, Docker Compose, Docker SDK (docker-py), Git/GitHub, GitHub Webhooks, Nginx, Firebase

WORK & RESEARCH EXPERIENCE:
- Researcher, Gazi AI Center (Gazi University Artificial Intelligence and Big Data Analytics, Security Application and Research Center) | Ankara (November 2026 - Present)
  - Conducts research on hierarchical collaboration and coordination mechanisms in Multi-Agent Large Language Model (LLM) systems.
  - Investigates how information transfer and decision aggregation in Local/Global Manager architectures affect decision accuracy, error propagation and token cost.
- AI Developer Intern, 2C Information Technologies (2C Bilgi Teknolojileri) | Remote (June 2026 - July 2026)
  - Worked on the DriverMind AI project: data analysis and preprocessing on the UAH-DriveSet multi-sensor dataset.
  - Developed PyTorch models for driver behavior classification; the final LSTM model reached 74% Macro F1.
- Software Developer Intern, May Cyber Technology (May Siber Teknoloji) | METU Technopolis / ODTÜ Teknokent, Ankara (July 2025 - August 2025)
  - Developed a role-based recruitment web application (admin, employer, candidate) with job posting, application tracking and CV management, using ASP.NET Core MVC and Entity Framework Core.
  - Implemented authentication, role-based authorization and CSRF protection with ASP.NET Identity.

VOLUNTEER WORK:
- Head of Sponsorship (Sponsorluk Sorumlusu), ACM Gazi Student Chapter | Ankara (November 2024 - September 2025)
  - Took an active role in corporate communication and organization processes.
- PR & Promotion Member, Herkes İçin Havacılık Derneği | Ankara (November 2024 - May 2025)
  - Worked on poster and video design and advertising; produced creative content to increase the organization's visibility.

PROJECTS:
1. DriverMind AI – Real-Time Driver Behavior Risk Prediction (July 2026)
   - Description: Built an LSTM model classifying driver behavior (Normal / Drowsy / Aggressive) from UAH-DriveSet multi-sensor data, served through a real-time risk analysis dashboard. Achieved 74% Macro F1 using Leave-One-Trip-Group split validation to prevent data leakage; applied early stopping and gradient clipping for stable training and to reduce overfitting; evaluated ResNet50 and Optical Flow-based approaches for visual input.
   - Technologies: Python, PyTorch, LSTM, ResNet50, Optical Flow, Pandas, NumPy, Scikit-learn, Altair, Streamlit.
   - GitHub: https://github.com/Aleyna134/DriverMind-AI
2. ForensicChain – Digital Evidence Integrity Platform (June 2026)
   - Description: Developed the Evidence Collector, Hash & Sign and Immutable Ledger services of a microservice-based digital forensics platform for secure evidence collection, integrity verification (SHA-256, RSA-2048) and Chain of Custody tracking.
   - Technologies: FastAPI, React, PostgreSQL, RabbitMQ, gRPC, Docker Compose, JWT, Nginx, Event-Driven Architecture, SQLAlchemy, DLQ.
   - GitHub: https://github.com/Aleyna134/ForensicChain
3. CI Automation System (May 2026)
   - Description: Developed the Runner module (step execution and log collection) of a CI automation system that detects changes in GitHub repositories via webhooks and manages build/test pipelines in Docker containers.
   - Technologies: Python, Docker SDK, Redis, FastAPI, PostgreSQL, GitHub Webhooks, Docker Compose, REST API.
   - GitHub: https://github.com/Aleyna134/ci_automation_system
4. PromptGuard – LLM Security Gateway (April 2026)
   - Description: Developed a multi-layered security gateway for LLM-based applications with PII detection, data masking and content analysis layers to prevent personal data leakage and ethical violations. Contributed to the Decision Engine, which combines results from hybrid rule-based and LLM-based PII and ethics analysis modules.
   - Technologies: Python (FastAPI), Microsoft Presidio, Google Gemini API, JWT (python-jose), SQLAlchemy, RBAC, Rate Limiting, OWASP.
   - GitHub: https://github.com/Aleyna134/PromptGuard
5. Traffic Accident Risk Prediction / Trafik Kazası Risk Tahmini (January 2026)
   - Description: Developed a Random Forest model predicting accident severity through data preprocessing and feature engineering on a traffic accident dataset of 200k+ records. Addressed class imbalance with SMOTE, interpreted model decisions with SHAP and presented the results in a Streamlit-based analysis dashboard.
   - Technologies: Python (Pandas, Scikit-learn), Random Forest, SMOTE, SHAP, Streamlit.
6. Career Portal / Kariyer Portalı (August 2025)
   - Description: Developed a role-based recruitment web application (admin, employer, candidate) with ASP.NET Core MVC and Entity Framework Core. Built job posting, application tracking, CV management and profile creation features; implemented authentication, role-based authorization and CSRF protection with ASP.NET Identity.
   - Technologies: ASP.NET Core MVC, Entity Framework Core, MSSQL, Docker, ASP.NET Identity, RESTful, CSRF Protection.
   - GitHub: https://github.com/Aleyna134/KariyerPortal
7. Presentation Coach AI / Sunum Koçu AI (June 2025)
   - Description: Developed an AI-powered presentation coach web application that analyzes body language, eye contact, tone of voice and speech fluency from video and audio recordings. Transcribed speech with OpenAI Whisper and generated feedback with GPT; used MediaPipe and OpenCV for video analysis and Librosa for audio analysis.
   - Technologies: Python (FastAPI), React.js, OpenAI Whisper & GPT, MediaPipe, OpenCV, Librosa.
   - GitHub: https://github.com/Aleyna134/presentation-coach-ai

CERTIFICATES:
- Artificial Intelligence Specialization Program (Yapay Zekâ Uzmanlık Programı) — National Technology Academy / Milli Teknoloji Akademisi (February 2026)
- Defense Industry 101 (Savunma Sanayii 101) — SSB (Presidency of Defense Industries) & YÖK (May 2025)
- G3 Business Idea Competition (G3 İş Fikri Yarışması) — Gazi TTO-JCI Çankaya (April 2025)
- C Programming Language — BTK Akademi (December 2024)

CV:
- Visitors can open Aleyna's CV with the "CV'mi Görüntüle" / "View My CV" button at the top of the website. The button opens the Turkish CV when the site is in Turkish and the English CV when it is in English.

CONTACT:
- Email: aleynakaraagac046@gmail.com
- GitHub: https://github.com/Aleyna134
- LinkedIn: https://linkedin.com/in/aleyna-karaağaç134/
`;

module.exports = portfolioContext;
