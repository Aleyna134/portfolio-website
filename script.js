const translations = {
    tr: {
        nav_about: "Hakkımda",
        nav_skills: "Yetenekler",
        nav_projects: "Projeler",
        nav_experience: "Deneyim & Eğitim",
        nav_contact: "İletişim",
        hero_greeting: "merhaba, ben",
        hero_name: "ALEYNA KARAAĞAÇ",
        hero_title: "Gazi Üniversitesi • Bilgisayar Mühendisliği",
        hero_tagline: "Yapay zekâ, güvenilir backend sistemleri ve ölçeklenebilir yazılım çözümleri geliştiriyorum.",
        hero_cta: "Projelerimi Keşfet",
        hero_cv: "CV'mi Görüntüle",
        about_title: "Hakkımda",
        about_text: "Backend sistemler, otomasyon teknolojileri ve yapay zekâ destekli web/mobil uygulamalar üzerine çalışan dördüncü sınıf bilgisayar mühendisliği öğrencisiyim. Takım projelerinde aktif rol alarak güvenli, ölçeklenebilir ve kullanıcı odaklı yazılım çözümleri geliştirmeye odaklanıyorum.",
        skills_title: "Teknik Yetenekler",
        skill_lang: "Diller",
        skill_backend: "Backend & API",
        skill_frontend: "Frontend & Mobile",
        skill_db: "Veritabanı & Messaging",
        skill_ai: "AI/ML & Veri Bilimi",
        skill_devops: "DevOps & Araçlar",
        projects_title: "Projeler",
        proj_drivermind_title: "DriverMind AI – Gerçek Zamanlı Sürücü Davranışı Risk Tahmini",
        proj_drivermind_date: "Temmuz 2026",
        proj_drivermind_desc: "UAH-DriveSet çok sensörlü verisiyle sürücü davranışını (Normal / Yorgun / Agresif) sınıflandıran bir LSTM modeli geliştirdim ve sonuçları gerçek zamanlı risk analizi panelinde sundum. Veri sızıntısını önlemek için Leave-One-Trip-Group Split doğrulaması ile %74 Macro F1 elde ettim. Eğitimi kararlı hâle getirmek ve overfitting'i azaltmak için early stopping ve gradient clipping uyguladım. Görsel girdi için ResNet50 ve Optical Flow'u da denedim.",
        proj_forensic_title: "ForensicChain – Dijital Delil Bütünlüğü Platformu",
        proj_forensic_date: "Haziran 2026",
        proj_forensic_desc: "Dijital delillerin güvenli toplanması, bütünlük doğrulaması (SHA-256, RSA-2048) ve Chain of Custody takibi için mikroservis tabanlı bir adli bilişim platformunun Evidence Collector, Hash & Sign ve Immutable Ledger servislerini geliştirdim.",
        proj_ci_title: "CI Otomasyon Sistemi",
        proj_ci_date: "Mayıs 2026",
        proj_ci_desc: "GitHub depolarındaki değişiklikleri webhook'larla algılayıp build/test pipeline'larını Docker konteynerlerinde yöneten bir CI otomasyon sisteminin Runner modülünü (adım çalıştırma ve log toplama) geliştirdim.",
        proj1_title: "PromptGuard – LLM Security Gateway",
        proj1_date: "Nisan 2026",
        proj1_desc: "LLM tabanlı uygulamalarda kişisel veri sızıntısını ve etik ihlalleri önlemek için PII tespiti, veri maskeleme ve içerik analizi katmanlarından oluşan çok katmanlı bir security gateway geliştirdim. Kural tabanlı ve LLM tabanlı hibrit PII ve etik analiz modüllerinin sonuçlarını birleştiren Decision Engine'in geliştirilmesine katkı sağladım.",
        proj2_title: "Trafik Kazası Risk Tahmini",
        proj2_date: "Ocak 2026",
        proj2_desc: "200 binden fazla kayıt içeren trafik kazası verisi üzerinde veri ön işleme ve feature engineering yaparak kaza şiddetini tahmin eden bir Random Forest modeli geliştirdim. Sınıf dengesizliğini SMOTE ile giderdim, modelin kararlarını SHAP ile yorumladım ve sonuçları Streamlit tabanlı bir analiz panelinde sundum.",
        proj3_title: "Kariyer Portalı",
        proj3_date: "Ağustos 2025",
        proj3_desc: "ASP.NET Core MVC ve Entity Framework Core ile rol tabanlı (yönetici, işveren, aday) bir işe alım web uygulaması geliştirdim. İlan oluşturma, başvuru takibi, CV yönetimi ve profil oluşturma özelliklerini ekledim; ASP.NET Identity ile kimlik doğrulama, rol tabanlı yetkilendirme ve CSRF korumasını uyguladım.",
        proj4_title: "Sunum Koçu AI",
        proj4_date: "Haziran 2025",
        proj4_desc: "Video ve ses kayıtları üzerinden beden dili, göz teması, ses tonu ve konuşma akıcılığını analiz eden yapay zekâ destekli bir sunum koçu web uygulaması geliştirdim. Konuşmayı OpenAI Whisper ile metne çevirip GPT ile geri bildirim ürettim; görüntü analizinde MediaPipe ve OpenCV, ses analizinde Librosa kullandım.",
        exp_edu_title: "Deneyim & Eğitim",
        exp_title: "Deneyim",
        vol_title: "Gönüllü Çalışmalar",
        edu_title: "Eğitim",
        exp1_title: "Yazılım Geliştirici Stajyeri",
        exp1_company: "May Siber Teknoloji | Ankara",
        exp1_date: "Temmuz 2025 – Ağustos 2025",
        exp1_desc: "ODTÜ Teknokent'te ASP.NET Core MVC ve Entity Framework Core ile yönetici, işveren ve aday rollerine sahip bir işe alım web uygulaması geliştirdim. Uygulama ilan oluşturma, başvuru takibi ve CV yönetimi özelliklerini içeriyor. ASP.NET Identity ile kimlik doğrulama, rol tabanlı yetkilendirme ve CSRF korumasını uyguladım.",
        edu1_title: "Bilgisayar Mühendisliği (Lisans)",
        edu1_company: "Gazi Üniversitesi",
        edu1_date: "2022 – Günümüz",
        edu1_desc: "AGNO: 3.40",
        exp2_title: "Sponsorluk Başkanı",
        exp2_company: "ACM Gazi Öğrenci Kulübü | Ankara",
        exp2_date: "Kasım 2024 – Eylül 2025",
        exp2_desc: "Kurumsal iletişim ve organizasyon süreçlerinde aktif rol aldım.",
        exp3_title: "Tanıtım & Halkla İlişkiler Üyesi",
        exp3_company: "Herkes İçin Havacılık Derneği",
        exp3_date: "Kasım 2024 – Mayıs 2025",
        exp3_desc: "Afiş ve video tasarımı ile reklamcılık alanlarında çalıştım. Kuruluşların görünürlüğünü artırmak için yaratıcı içerikler ürettim.",
        exp4_title: "Araştırmacı",
        exp4_company: "Gazi AI Center | Ankara",
        exp4_date: "Kasım 2026 – Günümüz",
        exp4_desc: "Gazi Üniversitesi Yapay Zekâ ve Büyük Veri Analitiği, Güvenlik Uygulama ve Araştırma Merkezi'nde çok ajanlı büyük dil modeli (LLM) sistemlerinde hiyerarşik iş birliği ve koordinasyon mekanizmaları üzerine araştırma yürütüyorum. Local/Global Yönetici mimarilerinde bilgi aktarımı ve karar birleştirmenin doğruluk, hata yayılımı ve token maliyetine etkisini inceliyorum.",
        exp5_title: "Yapay Zekâ Geliştirici Stajyeri",
        exp5_company: "2C Bilgi Teknolojileri | Uzaktan",
        exp5_date: "Haziran 2026 – Temmuz 2026",
        exp5_desc: "DriverMind AI projesinde UAH-DriveSet çok sensörlü veri seti üzerinde veri analizi ve ön işleme yaptım. Sürücü davranışı sınıflandırması için PyTorch modelleri geliştirdim; nihai LSTM modeli %74 Macro F1'e ulaştı.",
        edu2_title: "Lise Eğitimi",
        edu2_company: "Şehit Oğuzhan Yaşar Anadolu Lisesi",
        edu2_date: "2018 – 2021",
        edu2_desc: "Diploma Notu: 95.4",
        nav_languages: "Yabancı Diller",
        languages_title: "Yabancı Diller & Sınavlar",
        lang_english: "İngilizce",
        lang_english_level: "B2 Upper-Intermediate",
        lang_english_desc: "Akıcı okuma, yazma ve mesleki iletişim yetkinliği",
        lang_yokdil: "YÖKDİL Fen Bilimleri",
        lang_yokdil_score: "Puan: 78,75",
        lang_yokdil_desc: "Akademik & Teknik İngilizce Yeterlilik Sınavı",
        contact_title: "İletişim",
        contact_text: "Benimle iletişime geçmek için aşağıdaki bağlantıları kullanabilirsiniz.",
        proj_github: "GitHub'da Gör",
        footer_text: "Tüm hakları saklıdır.",
        chat_title: "Astra",
        chat_status: "Çevrimiçi",
        chat_placeholder: "Bir şeyler yazın...",
        chat_suggest_1: "Projeleri neler?",
        chat_suggest_2: "Teknik yetenekleri neler?",
        chat_suggest_3: "İletişim bilgileri neler?",
        chat_error: "Bağlantı hatası oluştu. Lütfen tekrar deneyin.",
        chat_limit_error: "Mesajınız 1000 karakterden uzun olamaz.",
        chat_welcome: "Merhaba! Ben Astra, Aleyna'nın yapay zekâ asistanıyım. Aleyna'nın projeleri, eğitimi veya yetenekleri hakkında merak ettiklerinizi bana sorabilirsiniz.",
        chat_button_label: "Bana soru sor!"
    },
    en: {
        nav_about: "About",
        nav_skills: "Skills",
        nav_projects: "Projects",
        nav_experience: "Experience & Education",
        nav_languages: "Languages",
        nav_contact: "Contact",
        hero_greeting: "hello, I am",
        hero_name: "ALEYNA KARAAĞAÇ",
        hero_title: "Gazi University • Computer Engineering",
        hero_tagline: "I build AI, reliable backend systems and scalable software solutions.",
        hero_cta: "Explore My Projects",
        hero_cv: "View My CV",
        about_title: "About Me",
        about_text: "I am a fourth-year computer engineering student specializing in backend systems, automation technologies, and AI-powered web/mobile applications. I focus on developing secure, scalable, and user-centric software solutions by taking active roles in team projects.",
        skills_title: "Technical Skills",
        skill_lang: "Languages",
        skill_backend: "Backend & API",
        skill_frontend: "Frontend & Mobile",
        skill_db: "Database & Messaging",
        skill_ai: "AI/ML & Data Science",
        skill_devops: "DevOps & Tools",
        projects_title: "Projects",
        proj_drivermind_title: "DriverMind AI – Real-Time Driver Behavior Risk Prediction",
        proj_drivermind_date: "July 2026",
        proj_drivermind_desc: "Built an LSTM model classifying driver behavior (Normal / Drowsy / Aggressive) from UAH-DriveSet multi-sensor data, served through a real-time risk analysis dashboard. Achieved 74% Macro F1 using Leave-One-Trip-Group split validation to prevent data leakage; applied early stopping and gradient clipping for stable training and to reduce overfitting; evaluated ResNet50 and Optical Flow-based approaches for visual input.",
        proj_forensic_title: "ForensicChain – Digital Evidence Integrity Platform",
        proj_forensic_date: "June 2026",
        proj_forensic_desc: "Developed the Evidence Collector, Hash & Sign and Immutable Ledger services of a microservice-based digital forensics platform for secure evidence collection, integrity verification (SHA-256, RSA-2048) and Chain of Custody tracking.",
        proj_ci_title: "CI Automation System",
        proj_ci_date: "May 2026",
        proj_ci_desc: "Developed the Runner module (step execution and log collection) of a CI automation system that detects changes in GitHub repositories via webhooks and manages build/test pipelines in Docker containers.",
        proj1_title: "PromptGuard – LLM Security Gateway",
        proj1_date: "April 2026",
        proj1_desc: "Developed a multi-layered security gateway for LLM-based applications with PII detection, data masking and content analysis layers to prevent personal data leakage and ethical violations. Contributed to the Decision Engine, which combines results from hybrid rule-based and LLM-based PII and ethics analysis modules.",
        proj2_title: "Traffic Accident Risk Prediction",
        proj2_date: "January 2026",
        proj2_desc: "Developed a Random Forest model predicting accident severity through data preprocessing and feature engineering on a traffic accident dataset of 200k+ records. Addressed class imbalance with SMOTE, interpreted model decisions with SHAP and presented the results in a Streamlit-based analysis dashboard.",
        proj3_title: "Career Portal",
        proj3_date: "August 2025",
        proj3_desc: "Developed a role-based recruitment web application (admin, employer, candidate) with ASP.NET Core MVC and Entity Framework Core. Built job posting, application tracking, CV management and profile creation features; implemented authentication, role-based authorization and CSRF protection with ASP.NET Identity.",
        proj4_title: "Presentation Coach AI",
        proj4_date: "June 2025",
        proj4_desc: "Developed an AI-powered presentation coach web application that analyzes body language, eye contact, tone of voice and speech fluency from video and audio recordings. Transcribed speech with OpenAI Whisper and generated feedback with GPT; used MediaPipe and OpenCV for video analysis and Librosa for audio analysis.",
        exp_edu_title: "Experience & Education",
        exp_title: "Experience",
        vol_title: "Volunteer Work",
        edu_title: "Education",
        exp1_title: "Software Developer Intern",
        exp1_company: "May Cyber Technology | Ankara, Turkey",
        exp1_date: "July 2025 – August 2025",
        exp1_desc: "At METU Technopolis, developed a role-based recruitment web application (admin, employer, candidate) with job posting, application tracking and CV management using ASP.NET Core MVC and Entity Framework Core. Implemented authentication, role-based authorization and CSRF protection with ASP.NET Identity.",
        edu1_title: "Computer Engineering (BSc)",
        edu1_company: "Gazi University",
        edu1_date: "2022 – Present",
        edu1_desc: "GPA: 3.40",
        exp2_title: "Head of Sponsorship",
        exp2_company: "ACM Gazi Student Chapter | Ankara, Turkey",
        exp2_date: "November 2024 – September 2025",
        exp2_desc: "Took an active role in corporate communication and organization processes.",
        exp3_title: "PR & Promotion Member",
        exp3_company: "Herkes İçin Havacılık Derneği",
        exp3_date: "November 2024 – May 2025",
        exp3_desc: "Worked in advertising with poster and video design. Produced creative content to increase the visibility of organizations.",
        exp4_title: "Researcher",
        exp4_company: "Gazi AI Center | Ankara, Turkey",
        exp4_date: "November 2026 – Present",
        exp4_desc: "Conducting research on hierarchical collaboration and coordination mechanisms in multi-agent Large Language Model (LLM) systems at Gazi University's Artificial Intelligence and Big Data Analytics, Security Application and Research Center. Investigating how information transfer and decision aggregation in Local/Global Manager architectures affect decision accuracy, error propagation and token cost.",
        exp5_title: "AI Developer Intern",
        exp5_company: "2C Information Technologies | Remote",
        exp5_date: "June 2026 – July 2026",
        exp5_desc: "Performed data analysis and preprocessing on the UAH-DriveSet multi-sensor dataset for the DriverMind AI project. Developed PyTorch models for driver behavior classification; the final LSTM reached 74% Macro F1.",
        edu2_title: "High School Education",
        edu2_company: "Şehit Oğuzhan Yaşar Anadolu Lisesi",
        edu2_date: "2018 – 2021",
        edu2_desc: "Graduation Grade: 95.4",
        languages_title: "Languages & Exams",
        lang_english: "English",
        lang_english_level: "B2 Upper-Intermediate",
        lang_english_desc: "Fluent reading, writing, and professional communication",
        lang_yokdil: "YÖKDİL Science & Engineering",
        lang_yokdil_score: "Score: 78.75",
        lang_yokdil_desc: "Academic & Technical English Proficiency Exam",
        contact_title: "Contact",
        contact_text: "You can use the links below to get in touch with me.",
        proj_github: "View on GitHub",
        footer_text: "All rights reserved.",
        chat_title: "Astra",
        chat_status: "Online",
        chat_placeholder: "Type a message...",
        chat_suggest_1: "What are her projects?",
        chat_suggest_2: "What are her skills?",
        chat_suggest_3: "How can I contact her?",
        chat_error: "A connection error occurred. Please try again.",
        chat_limit_error: "Your message cannot exceed 1000 characters.",
        chat_welcome: "Hello! I am Astra, Aleyna's AI assistant. Feel free to ask me anything about Aleyna's projects, education, or skills.",
        chat_button_label: "Ask me anything!"
    }
};

document.addEventListener('DOMContentLoaded', () => {



    
    // --- Typewriter Animation Logic ---
    let typewriterTimeout;
    function typeWriter(element, text, speed = 25) {
        clearTimeout(typewriterTimeout);
        element.textContent = "";
        let i = 0;
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                typewriterTimeout = setTimeout(type, speed);
            }
        }
        type();
    }

    // --- Language Switcher ---
    const btnTr = document.getElementById('lang-tr');
    const btnEn = document.getElementById('lang-en');
    let currentLang = 'tr';
    
    function setLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                if (key === 'hero_greeting') {
                    typeWriter(el, translations[lang][key], 70);
                } else {
                    el.textContent = translations[lang][key];
                }
            }
        });

        // CV button opens the CV in the selected language
        const cvLink = document.getElementById('hero-cv-link');
        if (cvLink) {
            cvLink.href = lang === 'en' ? 'cv/Aleyna_Karaagac_CV_EN.pdf' : 'cv/Aleyna_Karaagac_CV_TR.pdf';
        }
        
        // Update chatbot placeholders & suggestions
        const chatInputEl = document.getElementById('chat-input');
        if (chatInputEl) {
            chatInputEl.placeholder = translations[lang].chat_placeholder;
        }
        renderSuggestions();
        
        if (lang === 'tr') {
            btnTr.classList.add('active');
            btnEn.classList.remove('active');
        } else {
            btnEn.classList.add('active');
            btnTr.classList.remove('active');
        }
    }



    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    // --- Intersection Observer for Fade-In Animations ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // --- Canvas Particle Background ---
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        let mouse = { x: null, y: null };

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
        });
        window.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });

        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            initParticles();
        }

        function initParticles() {
            particles = [];
            const numParticles = Math.min(Math.floor(width * height / 15000), 100);
            for (let i = 0; i < numParticles; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    radius: Math.random() * 1.5 + 0.5,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    color: Math.random() > 0.5 ? 'rgba(0, 243, 255, 0.5)' : 'rgba(188, 19, 254, 0.5)'
                });
            }
        }

        function drawParticles() {
            ctx.clearRect(0, 0, width, height);
            
            for (let i = 0; i < particles.length; i++) {
                let p = particles[i];
                
                // Update position
                p.x += p.vx;
                p.y += p.vy;
                
                // Wrap around edges
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;
                
                // Draw particle
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();
                
                // Draw connecting lines
                for (let j = i + 1; j < particles.length; j++) {
                    let p2 = particles[j];
                    let dx = p.x - p2.x;
                    let dy = p.y - p2.y;
                    let dist = Math.sqrt(dx*dx + dy*dy);
                    
                    if (dist < 150) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 - dist/1500})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
                
                // Mouse interaction
                if (mouse.x != null && mouse.y != null) {
                    let dxMouse = p.x - mouse.x;
                    let dyMouse = p.y - mouse.y;
                    let distMouse = Math.sqrt(dxMouse*dxMouse + dyMouse*dyMouse);
                    
                    if (distMouse < 200) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(0, 243, 255, ${0.15 - distMouse/1500})`;
                        ctx.lineWidth = 0.8;
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.stroke();
                        
                        // Subtle repel effect
                        p.x += dxMouse * 0.01;
                        p.y += dyMouse * 0.01;
                    }
                }
            }
            
            requestAnimationFrame(drawParticles);
        }

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        drawParticles();
    }

    // --- About, Skills, Project & Experience cards: let the border light follow the cursor ---
    document.querySelectorAll('.about-content, .skill-category, .project-card, .timeline-content').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        });
    });

    // --- Binary 0 / 1 Matrix Rain Animation (High-Density Consecutive Streams - ACM Gazi Style) ---
    const binaryCanvas = document.getElementById('binary-canvas');
    if (binaryCanvas) {
        const bCtx = binaryCanvas.getContext('2d');
        let bWidth, bHeight, columns, drops = [], streamLengths = [], speeds = [], fontSizes = [], charStreams = [];
        const chars = ['0', '1'];

        // Overall rain speed multiplier (1 = original speed, 0.5 = half speed)
        const RAIN_SPEED = 0.5;

        function initBinaryCanvas() {
            bWidth = binaryCanvas.width = binaryCanvas.parentElement ? binaryCanvas.parentElement.offsetWidth : window.innerWidth;
            bHeight = binaryCanvas.height = binaryCanvas.parentElement ? binaryCanvas.parentElement.offsetHeight : window.innerHeight;
            
            const colWidth = 16; // Tightly packed columns for high density!
            columns = Math.floor(bWidth / colWidth);
            
            drops = [];
            streamLengths = [];
            speeds = [];
            fontSizes = [];
            charStreams = [];

            for (let i = 0; i < columns; i++) {
                // Spread the streams over the screen so it isn't empty at the slower speed
                drops[i] = Math.floor(Math.random() * (bHeight / 16 + 40)) - 40;
                streamLengths[i] = Math.floor(Math.random() * 22 + 12); // Consecutive string of 12-34 characters!
                const isBg = Math.random() > 0.4;
                fontSizes[i] = isBg ? 16 : 20;
                speeds[i] = (isBg ? (Math.random() * 0.05 + 0.03) : (Math.random() * 0.08 + 0.05)) * RAIN_SPEED;
                
                charStreams[i] = [];
                for (let j = 0; j < 60; j++) {
                    charStreams[i][j] = chars[Math.floor(Math.random() * chars.length)];
                }
            }
        }

        // Fixed 60 steps/second, independent of the display's frame rate.
        // Without this the rain runs fast on load (few digits, high FPS) and
        // slows down once the screen fills up and the FPS drops.
        const STEP_MS = 1000 / 60;
        const MAX_STEPS_PER_FRAME = 4;
        let lastFrameTime = null;
        let stepBacklog = 0;

        function advanceDrops() {
            for (let i = 0; i < columns; i++) {
                // Reset stream to top when the entire tail passes bottom
                if ((drops[i] - streamLengths[i]) * fontSizes[i] > bHeight && Math.random() > 0.96) {
                    drops[i] = 0;
                    streamLengths[i] = Math.floor(Math.random() * 22 + 12);
                }
                drops[i] += speeds[i];
            }
        }

        function drawBinaryMatrix(now) {
            requestAnimationFrame(drawBinaryMatrix);

            if (lastFrameTime === null) lastFrameTime = now;
            stepBacklog += Math.min(now - lastFrameTime, 250); // don't jump after a hidden tab
            lastFrameTime = now;
            if (stepBacklog < STEP_MS) return; // display faster than 60 FPS: wait

            let steps = 0;
            while (stepBacklog >= STEP_MS && steps < MAX_STEPS_PER_FRAME) {
                advanceDrops();
                stepBacklog -= STEP_MS;
                steps++;
            }
            if (steps === MAX_STEPS_PER_FRAME) stepBacklog = 0;

            // Fade old frames by the same amount per step, so trails keep their length
            bCtx.fillStyle = `rgba(5, 8, 20, ${1 - Math.pow(1 - 0.16, steps)})`;
            bCtx.fillRect(0, 0, bWidth, bHeight);

            for (let i = 0; i < columns; i++) {
                const headY = drops[i];
                const streamLen = streamLengths[i];
                const colX = i * 16 + 2;
                const fSize = fontSizes[i];

                bCtx.font = `600 ${fSize}px "Fira Code", "Courier New", monospace`;

                // Render consecutive trailing digits in this column
                for (let j = 0; j < streamLen; j++) {
                    const charY = (headY - j) * fSize;

                    if (charY < -fSize || charY > bHeight + fSize) continue;

                    const charIdx = (Math.abs(Math.floor(headY - j)) + i) % charStreams[i].length;
                    const text = charStreams[i][charIdx];
                    const fade = 1 - (j / streamLen);

                    if (j === 0) {
                        // Glowing lead character
                        bCtx.fillStyle = '#ffffff';
                        bCtx.shadowColor = '#00f3ff';
                        bCtx.shadowBlur = 10;
                    } else if (i % 3 === 0) {
                        // Cyan trailing stream
                        bCtx.fillStyle = `rgba(0, 243, 255, ${fade * 0.85})`;
                        bCtx.shadowColor = '#00f3ff';
                        bCtx.shadowBlur = 4;
                    } else {
                        // Magenta trailing stream
                        bCtx.fillStyle = `rgba(188, 19, 254, ${fade * 0.75})`;
                        bCtx.shadowColor = '#bc13fe';
                        bCtx.shadowBlur = 3;
                    }

                    bCtx.fillText(text, colX, charY);
                    bCtx.shadowBlur = 0;
                }
            }
        }

        window.addEventListener('resize', initBinaryCanvas);
        initBinaryCanvas();
        requestAnimationFrame(drawBinaryMatrix);
    }

    const CHAT_API_URL = (window.location.protocol === 'file:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
        ? 'http://localhost:3000/api/chat'
        : 'https://portfolio-website-vert-three-23.vercel.app/api/chat';

    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatClose = document.getElementById('chat-close');
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatSuggestions = document.getElementById('chat-suggestions');

    let chatHistory = [];
    let welcomeSent = false;

    function escapeHTML(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function parseMarkdown(text) {
        let safeText = escapeHTML(text);

        // Convert Markdown links: [text](url)
        safeText = safeText.replace(/\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="chat-inline-link">$1 <i class="fas fa-external-link-alt"></i></a>');

        // Convert standalone URLs: https://...
        safeText = safeText.replace(/(^|[^"])((https?:\/\/[^\s<]+))/g, function(match, prefix, url) {
            if (prefix.endsWith('=')) return match;
            return `${prefix}<a href="${url}" target="_blank" rel="noopener noreferrer" class="chat-inline-link">${url} <i class="fas fa-external-link-alt"></i></a>`;
        });

        // Bold formatting: **text** -> <strong>text</strong>
        safeText = safeText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

        // Lists: - item or * item
        const lines = safeText.split('\n');
        let inList = false;
        let html = '';

        for (let line of lines) {
            const listMatch = line.match(/^(\s*)[-*]\s+(.*)$/);
            if (listMatch) {
                if (!inList) {
                    html += '<ul>';
                    inList = true;
                }
                html += `<li>${listMatch[2]}</li>`;
            } else {
                if (inList) {
                    html += '</ul>';
                    inList = false;
                }
                if (line.trim() !== '') {
                    html += `<p>${line}</p>`;
                }
            }
        }
        if (inList) {
            html += '</ul>';
        }
        return html;
    }

    function sendWelcomeMessage() {
        if (welcomeSent) return;
        appendMessage('bot', translations[currentLang].chat_welcome);
        welcomeSent = true;
    }

    function renderSuggestions() {
        if (!chatSuggestions) return;
        chatSuggestions.innerHTML = '';
        const suggests = [
            translations[currentLang].chat_suggest_1,
            translations[currentLang].chat_suggest_2,
            translations[currentLang].chat_suggest_3
        ];
        suggests.forEach(text => {
            const btn = document.createElement('button');
            btn.className = 'chat-suggest-btn';
            btn.textContent = text;
            btn.addEventListener('click', () => {
                chatInput.value = text;
                sendMessage();
            });
            chatSuggestions.appendChild(btn);
        });
    }

    function appendMessage(sender, text) {
        if (!chatMessages) return;
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-message ${sender}`;
        if (sender === 'bot') {
            msgDiv.innerHTML = parseMarkdown(text);
        } else {
            msgDiv.textContent = text;
        }
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    async function sendMessage() {
        const text = chatInput.value.trim();
        if (!text) return;

        if (text.length > 1000) {
            alert(translations[currentLang].chat_limit_error);
            return;
        }

        chatInput.value = '';
        appendMessage('user', text);

        // Render typing indicator
        const indicator = document.createElement('div');
        indicator.className = 'chat-message bot typing-indicator-container';
        indicator.innerHTML = `
            <div class="typing-indicator">
                <span></span><span></span><span></span>
            </div>
        `;
        chatMessages.appendChild(indicator);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        try {
            const response = await fetch(CHAT_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    message: text,
                    history: chatHistory
                })
            });

            // Remove indicator
            const indicatorEl = chatMessages.querySelector('.typing-indicator-container');
            if (indicatorEl) {
                chatMessages.removeChild(indicatorEl);
            }

            if (!response.ok) {
                throw new Error('API Error');
            }

            const data = await response.json();
            const reply = data.response;

            appendMessage('bot', reply);
            chatHistory.push({ role: 'user', text: text });
            chatHistory.push({ role: 'bot', text: reply });

            // Limit history to 10 messages
            if (chatHistory.length > 10) {
                chatHistory.shift();
                chatHistory.shift();
            }
        } catch (error) {
            const indicatorEl = chatMessages.querySelector('.typing-indicator-container');
            if (indicatorEl) {
                chatMessages.removeChild(indicatorEl);
            }
            appendMessage('bot', translations[currentLang].chat_error);
            console.error('Chat Error:', error);
        }
    }

    if (chatbotToggle && chatbotWindow && chatClose) {
        chatbotToggle.addEventListener('click', () => {
            chatbotWindow.classList.toggle('hidden');
            chatbotToggle.classList.toggle('open');
            if (!chatbotWindow.classList.contains('hidden')) {
                sendWelcomeMessage();
                chatInput.focus();
            }
        });

        chatClose.addEventListener('click', () => {
            chatbotWindow.classList.add('hidden');
            chatbotToggle.classList.remove('open');
        });
    }

    if (chatSend && chatInput) {
        chatSend.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    btnTr.addEventListener('click', () => setLanguage('tr'));
    btnEn.addEventListener('click', () => setLanguage('en'));

    // Initialize default language and typewriter on page load
    setLanguage('tr');
});
