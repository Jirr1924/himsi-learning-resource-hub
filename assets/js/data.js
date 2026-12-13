// Data HIMSI Learning Hub
// Edit materi, partner, langkah about, dan roadmap dari file ini.

const coursesData = [
    {
        id: 1,
        title: "Dasar Pemrograman",
        category: "sebelum ngoding",
        categoryLabel: "BASIC PROGRAMMING",
        source: "WPU",
        mentor: "Sandhika Galih",
        level: "Pemula",
        students: "",
        videos: "13 Videos",
        price: "Free",
        rating: 4.9,
        reviewsCount: 0,
        image: "./assets/img/courses_data/dasar_pemrogrman.png",
        description: "Sebelum mengetik baris code mari kita pelajari beberapa materi dan pengertiannya programming dulu yuk.",
        syllabus: ["-"],
        linkUrl: "https://www.youtube.com/watch?v=jGyYuQf-GeE&list=PLFIM0718LjIWonBxVAM2NgNuW0YxQverx" 
    },
    {
        id: 2,
        title: "Mengenal Pemrograman",
        category: "sebelum ngoding",
        categoryLabel: "BASIC PROGRAMMING",
        source: "CODEPOLITAN",
        mentor: "Sandhika Galih & Toni Hariyanto",
        level: "Pemula",
        students: "",
        videos: "15 Videos",
        price: "Free",
        rating: 4.8,
        reviewsCount: 0,
        image: "./assets/img/courses_data/mengenal_pemrograman.png",
        description: "Dalam kelas online ini, kamu akan belajar tentang hal-hal dasar yang harus diketahui untuk memulai belajar pemrograman komputer. Kamu akan belajar tentang konsep dasar pemrograman, jenis-jenis bahasa pemrograman, istilah-istilah umum dalam permograman sampai kepada jenis-jenis pekerjaan terkait pemrograman.",
        syllabus: ["-"],
        linkUrl: "https://www.codepolitan.com/dashboard/learn/courses/detail/intro-to-programming"
    },
    {
        id: 3,
        title: "Belajar Menggunakan Terminal atau CMD untuk Development",
        category: "sebelum ngoding",
        categoryLabel: "BASIC PROGRAMMING",
        source: "CODEPOLITAN",
        mentor: "Ahmad Hakim",
        level: "Pemula",
        students: "",
        videos: "10 Videos",
        price: "150K",
        rating: 4.6,
        reviewsCount: 340,
        image: "./assets/img/courses_data/belajar_menggunakan_terminal.png",
        description: "Panduan untuk mempelajari dasar-dasar Menggunakan Terminal atau CMD untuk Development dalam pemrograman web.",
        syllabus: ["-"],
        linkUrl: "https://www.codepolitan.com/dashboard/learn/courses/detail/belajar-menggunakan-terminal-atau-cmd-untuk-development"
    },
    {
        id: 4,
        title: "Fullstack Web Development with Modern JS & Node",
        category: "sebelum ngoding",
        categoryLabel: "BASIC PROGRAMMING",
        source: "CODEPOLITAN",
        mentor: "Ahmad Oriza",
        level: "Pemula",
        students: "",
        videos: "14 Videos",
        price: "Free",
        rating: 4.9,
        reviewsCount: 0,
        image: "./assets/img/courses_data/Belajar_GIT_Dasar.png",
        description: "Kelas Belajar Git Pemula ini dirancang untuk mereka yang baru memulai perjalanan mereka dalam pengembangan perangkat lunak dan ingin memahami cara kerja Git, sistem kontrol versi terdistribusi yang populer. Melalui kelas ini, peserta akan belajar konsep dasar Git, cara menggunakannya untuk melacak perubahan dalam proyek, dan bagaimana berkolaborasi dengan tim menggunakan platform seperti GitHub.",
        syllabus: ["-"],
        linkUrl: "https://www.codepolitan.com/dashboard/learn/courses/detail/belajar-git-pemula"
    },
    {
        id: 5,
        title: "Belajar Git Lanjutan — Bersama Nusendra",
        category: "sebelum ngoding",
        categoryLabel: "BASIC PROGRAMMING",
        source: "CODEPOLITAN",
        mentor: "Nusendra Hanggarawan",
        level: "Pemula",
        students: "",
        videos: "14 Videos",
        price: "Free",
        rating: 4.8,
        reviewsCount: 180,
        image: "./assets/img/courses_data/Git-Lanjutan9827590144710c04.png",
        description: "Pada course ini kita akan berkenalan dengan Git, mengetahui manfaat penggunaan Git dalam mengelola file, proyek dan juga manfaatnya ketika berkolaborasi dengan tim. Selain itu pada course ini juga dibahas tahapan instalasi Git, konfigurasi dasar, membuat repository, menyalin repository, mengambil dan mengirim perubahan dari proyek..",
        syllabus: ["Python Data Structures", "Pandas & NumPy Analysis", "Data Visualization with Matplotlib", "Web Dashboard Integration"],
        linkUrl: "https://www.codepolitan.com/dashboard/learn/courses/detail/belajar-git-dasar"
    },
    {
        id: 6,
        title: "Belajar Web Dasar",
        category: "frontend",
        categoryLabel: "Frontend & Web Development",
        source: "WPU Course",
        mentor: "Sandhika Galih",
        level: "Pemula",
        students: "",
        videos: "100+ Videos",
        price: "342K",
        rating: 4.9,
        reviewsCount: 0,
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
        linkUrl: "https://wpucourse.id/course/belajar-web-dasar"
    },
    {
        id: 7,
        title: "HTML dan CSS Dasar",
        category: "frontend",
        categoryLabel: "Frontend & Web Development",
        source: "CODEPOLITAN",
        mentor: "Galih Pratama",
        level: "Pemula",
        students: "",
        videos: "20 Videos",
        price: "Free",
        rating: 4.8,
        reviewsCount: 2848,
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
        linkUrl: "https://www.codepolitan.com/course/intro/basic-html-dan-css/"
    },
    {
        id: 8,
        title: "Basic Cybersecurity",
        category: "cybersecurity",
        categoryLabel: "Cyber Security",
        source: "JagoanSiber",
        mentor: "Mahrus Qusaeri",
        level: "Pemula",
        students: "0",
        videos: "16 Videos",
        price: "Free",
        rating: 4.5,
        reviewsCount: 0,
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
        linkUrl: "https://www.jagoansiber.com/programs/basic-cybersecurity/"
    },
    {
        id: 9,
        title: "Cyber Security Fundamental",
        category: "cybersecurity",
        categoryLabel: "Cyber Security",
        source: "WPU Course",
        mentor: "Doddy Ferdiansyah",
        level: "Pemula",
        students: "0",
        videos: "142+ Videos",
        price: "Free",
        rating: 4.9,
        reviewsCount: 0,
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
        linkUrl: "https://www.jagoansiber.com/programs/basic-cybersecurity/"
    },
];

const partnersData = [
    {
        id: 1,
        type: "youtube",
        badge: "YouTube Expert 1",
        name: "Sandhika Galih",
        channelName: "Web Programming UNPAS",
        description: "Selamat datang di channel WPU\nWPU | We are Programmers, Unite!\nChannel khusus yang membahas mengenai teknologi internet dan pengembangan web / web development, dikelola oleh Sandhika Galih (Pa Dhika).",
        imageUrl: "./assets/img/pak_dhika.jpg",
        fallbackImage: "https://placehold.co/400x400/0d3b28/ffffff?text=Pa+Dhika",
        linkUrl: "https://www.youtube.com/@sandhikagalihWPU/playlists"
    },
    {
        id: 2,
        type: "youtube",
        badge: "YouTube Expert 2",
        name: "Faqihza Mukhlish",
        channelName: "Kelas Terbuka",
        description: "Kelas Terbuka adalah channel belajar programming / pemrograman / ngoding / koding berbahasa indonesia. Channel ini membahas teknik pemrograman secara umum beserta teknologi terkait dan teknik komputasi serta pengolahan data.\nPendekatan yang dilakukan pada kelas terbuka adalah:\nbrief, friendly dan fun.\nDengan demikian, channel ini diharapkan dapat mengisi kekosongan implementasi praktis pada materi pendidikan formal di Indonesia.\nChannel ini dikelola oleh:\nFaqihza Mukhlish, seorang peneliti di bidang Sistem Kontrol. Lulusan Sarjana Teknik Fisika, Magister Instrumentasi dan kontrol, ITB, dan Doktor (Ph.D) di UNSW, Sydney, Australia. Sekarang, beliau aktif menjadi Dosen di Jurusan Teknik Fisika, Institut Teknologi Bandung.",
        imageUrl: "./assets/img/faqihza_mukhlish.jpg",
        fallbackImage: "https://placehold.co/400x400/0d3b28/ffffff?text=Pak+Pukis",
        linkUrl: "https://www.youtube.com/@KelasTerbuka/playlists"
    },
    {
        id: 3,
        type: "youtube",
        badge: "YouTube Expert 3",
        name: "Dea Afrizal",
        channelName: "Dea Afrizal",
        description: "apapun yang berkaitan dengan keseharian gue & teknologi dibagi disini. dea afrizal programming & tech youtube channel 🚀",
        imageUrl: "./assets/img/dea_afrizal.jpg",
        fallbackImage: "https://placehold.co/400x400/0d3b28/ffffff?text=Dea+Afrizal",
        linkUrl: "https://www.youtube.com/@deaafrizal/playlists"
    },
    {
        id: 4,
        type: "youtube",
        badge: "YouTube Expert 4",
        name: "Eko Kurniawan",
        channelName: "Programmer Zaman Now",
        description: "Deskripsi singkat mengenai fokus materi channel YouTube expert ke-4 di sini.\nSelamat datang di channel saya.\nChannel ini sengaja dibuat untuk berbagi vlog dan screencast seputar dunia programmer.\nSemoga channel ini bermanfaat, jangan lupa untuk like, subscribe dan bagikan ke programmer-programmer yang lain agar bermanfaat ilmunya.\nSalam Programmer Zaman Now!",
        imageUrl: "./assets/img/eko_kurniawan.jpg",
        fallbackImage: "https://placehold.co/400x400/0d3b28/ffffff?text=Eko+Kurniawan",
        linkUrl: "https://www.youtube.com"
    },
    {
        id: 5,
        type: "platform",
        badge: "Platform Course 1",
        name: "CODEPOLITAN",
        channelName: "PT. Codepolitan Integrasi Indonesia",
        description: "CODEPOLITAN adalah platform pendidikan teknologi (EdTech) dan media informasi seputar pemrograman berbahasa Indonesia yang berbasis di Bandung. Didirikan pada tahun 2014, platform ini dirancang khusus untuk membantu pemula dan developer meningkatkan keterampilan coding, cybersecurity, hingga kecerdasan buatan (AI) melalui kelas online yang terstruktur.\nMelalui sistem langganan belajar yang terjangkau, CODEPOLITAN menyediakan kurikulum berbasis praktik industri nyata.",
        imageUrl: "./assets/img/codepillitan.jpg",
        fallbackImage: "https://placehold.co/400x400/0d3b28/ffffff?text=CODEPOLITAN",
        linkUrl: "https://www.codepolitan.com/"
    },
    {
        id: 6,
        type: "platform",
        badge: "Platform Course 2",
        name: "WPU Course",
        channelName: "PT WPU Inovasi Digital",
        description: "WPU Course (Web Programming UNPAS Course) adalah platform pendidikan teknologi (EdTech) premium yang berfokus pada pelatihan coding, web development, keamanan siber (cybersecurity), dan teknologi kecerdasan buatan (AI).\nPlatform ini merupakan bentuk evolusi dan program lanjutan resmi dari channel YouTube edukasi pemrograman terbesar di Indonesia, Web Programming UNPAS (WPU).",
        imageUrl: "./assets/img/wpu.jpg",
        fallbackImage: "https://placehold.co/400x400/0d3b28/ffffff?text=WPU+Course",
        linkUrl: "https://wpucourse.id/"
    },
    {
        id: 7,
        type: "platform",
        badge: "Platform Course 3",
        name: "JagoanSiber",
        channelName: "PT. Codepolitan Integrasi Indonesia (CODEPOLITAN).",
        description: "JagoanSiber adalah platform pendidikan intensif dan pusat pelatihan keamanan siber (cybersecurity) di Indonesia yang diinisiasi oleh CODEPOLITAN. Platform ini dirancang khusus untuk mencetak tenaga profesional siap kerja di bidang keamanan digital, bahkan bagi pemula yang tidak memiliki latar belakang IT sama sekali (non-IT).",
        imageUrl: "./assets/img/jagoansiber.jpg",
        fallbackImage: "https://placehold.co/400x400/0d3b28/ffffff?text=JagoanSiber",
        linkUrl: "https://www.edx.org"
    },
    {
        id: 8,
        type: "youtube",
        badge: "YouTube Expert 5",
        name: "Ignasius Ryan",
        channelName: "Ignasius Ryan",
        description: "Deskripsi singkat mengenai fokus materi channel YouTube expert ke-4 di sini.\nSelamat datang di channel saya.\nChannel ini sengaja dibuat untuk berbagi vlog dan screencast seputar dunia programmer.\nSemoga channel ini bermanfaat, jangan lupa untuk like, subscribe dan bagikan ke programmer-programmer yang lain agar bermanfaat ilmunya.\nSalam Programmer Zaman Now!",
        imageUrl: "./assets/img/ignasius_ryan.jpg",
        fallbackImage: "https://placehold.co/400x400/0d3b28/ffffff?text=Eko+Kurniawan",
        linkUrl: "https://www.youtube.com/@ignasiusryan/playlists"
    }
];

const aboutStepsData = [
    {
        step: "01",
        title: "Wadah Kolaborasi & Inovasi Mahasiswa",
        description: "HMPS Sistem Informasi hadir sebagai rumah bagi seluruh mahasiswa SI untuk mengeksplorasi potensi, bertukar gagasan, dan membangun jejaring. Kami menyatukan keunggulan akademik dan kreativitas dalam kultur organisasi yang inklusif, kolaboratif, serta adaptif terhadap kemajuan teknologi.",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
        caption: "HMPS SI: Rumah Kolaborasi & Pengembangan Potensi Mahasiswa"
    },
    {
        step: "02",
        title: "Mentoring Kebersamaan & Skill Enhancement",
        description: "Melalui semangat kebersamaan lintas angkatan dan dukungan alumni, HMPS SI menyelenggarakan program bimbingan sebaya, workshop hands-on, serta kelas keterampilan teknis agar setiap mahasiswa dapat berkembang secara profesional dan siap bersaing di industri IT.",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
        caption: "Mentoring Kebersamaan & Workshop Hands-on HMPS SI"
    },
    {
        step: "03",
        title: "Karya Nyata & Kontribusi Dampak Positif",
        description: "Lebih dari sekadar organisasi kemahasiswaan, HMPS SI mendorong setiap anggota untuk melahirkan karya nyata, proyek solusi digital, dan aksi sosial berbasis IT yang memberikan dampak positif bagi lingkungan kampus maupun masyarakat luas.",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
        caption: "Showcase Karya, Inovasi & Portofolio Mahasiswa SI"
    }
];

const roadmapsData = {
    backend: {
        titleLine1: "Backend Developer",
        titleLine2: "Roadmap",
        year: "2026",
        compact: true,
        steps: [
            { num: "01", label: "Dasar Internet & Web", sub: "HTTP, DNS, Domain, Hosting, HTML/CSS/JS, Git & GitHub, Cara Request API", icon: "fa-solid fa-globe" },
            { num: "02", label: "Bahasa & Package Manager", sub: "Fokus 1 dulu: JS (Node.js) / PHP • Opsi lain: Python, Java, Go, Rust", icon: "fa-solid fa-code" },
            { num: "03", label: "Framework Backend", sub: "Express.js (MERN), Laravel • Opsi lain: Spring Boot, Django/Flask, Gin", icon: "fa-solid fa-layer-group" },
            { num: "04", label: "Database & Optimasi", sub: "SQL (MySQL, PostgreSQL, ACID, ORM) • NoSQL (MongoDB, Redis) • Indexing & Scaling", icon: "fa-solid fa-database" },
            { num: "05", label: "Desain API & Real-Time", sub: "RESTful API, JSON API, GraphQL, gRPC • Auth (JWT, OAuth) • WebSockets & SSE", icon: "fa-solid fa-brackets-curly" },
            { num: "06", label: "Security & Testing", sub: "Cegah SQL Injection & CSRF, OWASP, CORS, HTTPS, Hashing • Unit & Integration Test", icon: "fa-solid fa-lock" },
            { num: "07", label: "Deployment, Server & CI/CD", sub: "VPS/Hostinger, Vercel, Render/Railway, AWS/GCP • Nginx/Apache • Otomasi CI/CD", icon: "fa-solid fa-cloud-arrow-up" },
            { num: "08", label: "Portofolio & Arsitektur Lanjut", sub: "To-Do API, Booking/E-Commerce, AI/LLM • Docker, K8s, RabbitMQ/Kafka, Microservices", icon: "fa-solid fa-cubes" }
        ]
    },
    frontend: {
        titleLine1: "Frontend Developer",
        titleLine2: "Roadmap",
        year: "2026",
        steps: [
            { num: "01", label: "HTML5 & Semantic Web", icon: "fa-brands fa-html5" },
            { num: "02", label: "CSS3 & Tailwind CSS", icon: "fa-brands fa-css3-alt" },
            { num: "03", label: "Modern JavaScript (ES6+)", icon: "fa-brands fa-js" },
            { num: "04", label: "React.js / Next.js", icon: "fa-brands fa-react" },
            { num: "05", label: "State & API Integration", icon: "fa-solid fa-arrows-rotate" },
            { num: "06", label: "Git & GitHub", icon: "fa-solid fa-code-branch" },
            { num: "07", label: "Build & Deployment", icon: "fa-solid fa-cloud-arrow-up" }
        ]
    },
    uiux: {
        titleLine1: "UI / UX Design",
        titleLine2: "Roadmap",
        year: "2026",
        steps: [
            { num: "01", label: "Design Thinking & UX Research", icon: "fa-solid fa-compass-drafting" },
            { num: "02", label: "User Flow & Wireframing", icon: "fa-solid fa-sitemap" },
            { num: "03", label: "Typography & Color Theory", icon: "fa-solid fa-palette" },
            { num: "04", label: "Figma & Auto Layout", icon: "fa-brands fa-figma" },
            { num: "05", label: "Design System & Components", icon: "fa-solid fa-layer-group" },
            { num: "06", label: "Interactive Prototyping", icon: "fa-solid fa-wand-magic-sparkles" },
            { num: "07", label: "Usability Testing & Handoff", icon: "fa-solid fa-laptop-code" }
        ]
    },
    cybersecurity: {
        titleLine1: "Cyber Security",
        titleLine2: "Roadmap",
        year: "2026",
        steps: [
            { num: "01", label: "Networking & TCP/IP", icon: "fa-solid fa-network-wired" },
            { num: "02", label: "Linux & Command Line", icon: "fa-brands fa-linux" },
            { num: "03", label: "Security Fundamentals", icon: "fa-solid fa-shield-halved" },
            { num: "04", label: "Web App Security (OWASP)", icon: "fa-solid fa-bug" },
            { num: "05", label: "Cryptography & Hashing", icon: "fa-solid fa-key" },
            { num: "06", label: "Penetration Testing", icon: "fa-solid fa-user-secret" },
            { num: "07", label: "Incident Response & Defense", icon: "fa-solid fa-radar" }
        ]
    }
};
