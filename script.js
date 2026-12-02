/* script.js — menu, ganti bahasa (ID/EN), popup login, detail proyek, penanda menu aktif */
(function () {
    var $ = function (s) { return document.querySelector(s); };
    var $$ = function (s) { return document.querySelectorAll(s); };

    var translations = {
        id: {
            'nav.home': 'Beranda',
            'nav.about': 'Tentang',
            'nav.education': 'Pendidikan',
            'nav.services': 'Layanan',
            'nav.skills': 'Keahlian',
            'nav.portfolio': 'Proyek',
            'nav.certificates': 'Sertifikat',
            'nav.contact': 'Kontak',
            'nav.login': 'Masuk',

            'home.greeting': 'Halo, saya Arzyki Marvel',
            'home.role': 'Siswa RPL di SMK Krian 1',
            'home.desc': 'Saya siswa jurusan <strong>Rekayasa Perangkat Lunak (RPL)</strong> di SMK Krian 1 yang tertarik pada pengembangan web dan pemrograman. Saya senang mempelajari teknologi baru dan membuat proyek digital yang bermanfaat.',
            'home.btnContact': 'Hubungi Saya',
            'home.btnProjects': 'Lihat Proyek',

            'about.heading': 'Tentang <span>Saya</span>',
            'about.p1': 'Saya siswa jurusan Rekayasa Perangkat Lunak (RPL) di SMK Krian 1 yang tertarik pada pengembangan web dan pemrograman. Saya senang mempelajari teknologi baru dan membuat proyek digital yang bermanfaat. Saya sudah menyelesaikan kursus Web Development dan Python Developer di Sololearn, dan sekarang baru mulai ikut belajar di Dicoding.',
            'about.p2': 'Di luar pelajaran sekolah, saya belajar mandiri lewat kursus daring dan membuat proyek kecil, seperti website portofolio ini, untuk melatih apa yang sudah saya pelajari.',
            'about.factNameLabel': 'Nama',
            'about.factSchoolLabel': 'Sekolah',
            'about.factMajorLabel': 'Jurusan',
            'about.factMajorVal': 'Rekayasa Perangkat Lunak (RPL)',
            'about.factLocationLabel': 'Domisili',
            'about.factLocationVal': 'Kab. Sidoarjo',
            'about.factInterestLabel': 'Minat',
            'about.factInterestVal': 'Pengembangan web dan pemrograman',
            'about.factDoneLabel': 'Kursus selesai',
            'about.factDoneVal': 'Web Development dan Python Developer (Sololearn)',
            'about.factLearningLabel': 'Sedang belajar',
            'about.factLearningVal': 'Dicoding (baru mulai)',
            'about.btnCv': 'Unduh CV',
            'about.btnCert': 'Lihat Sertifikat',

            'edu.heading': 'Latar <span>Pendidikan</span>',
            'edu.major': 'Rekayasa Perangkat Lunak (RPL)',
            'edu.desc': 'Mempelajari dasar pemrograman, pengembangan web, dan pembuatan perangkat lunak melalui praktik dan proyek langsung di sekolah.',
            'edu.focusLabel': 'Fokus belajar',
            'edu.chip1': 'Dasar pemrograman',
            'edu.chip2': 'Pengembangan web',
            'edu.chip3': 'Pembuatan perangkat lunak',
            'edu.chip5': 'Desain antarmuka (UI/UX)',
            'edu.extraLabel': 'Belajar di luar sekolah',
            'edu.extraDesc': 'Kursus daring Web Development dan Python Developer dari Sololearn, keduanya sudah selesai dan bersertifikat. Saya juga baru mulai belajar di Dicoding dan masih di tahap awal.',
            'edu.status': 'Sedang menempuh pendidikan',

            'srv.heading': 'Layanan <span>Saya</span>',
            'srv.webTitle': 'Pengembangan Web',
            'srv.webDesc': 'Membangun website yang responsif dan modern.',
            'srv.webLi1': 'Halaman yang rapi di HP, tablet, dan komputer',
            'srv.webLi2': 'Dibuat dengan HTML, CSS, dan JavaScript',
            'srv.webLi3': 'Mendukung mode terang dan gelap',
            'srv.uiTitle': 'Desain UI/UX',
            'srv.uiDesc': 'Desain antarmuka yang ramah pengguna dan enak dilihat.',
            'srv.uiLi1': 'Tata letak yang bersih dan mudah dipahami',
            'srv.uiLi2': 'Pilihan warna dan huruf yang konsisten',
            'srv.uiLi3': 'Tombol dan menu yang jelas fungsinya',

            'skl.heading': 'Keahlian <span>Saya</span>',
            'skl.htmlDesc': 'Menyusun halaman web yang rapi, responsif, dan sesuai desain.',
            'skl.htmlChip1': 'Struktur halaman',
            'skl.htmlChip2': 'Tata letak responsif',
            'skl.jsDesc': 'Membuat interaksi dasar pada halaman web, seperti popup dan menu.',
            'skl.jsChip1': 'Popup dan modal',
            'skl.jsChip2': 'Menu navigasi',
            'skl.jsChip3': 'Interaksi dasar',
            'skl.pyDesc': 'Memahami dasar pemrograman Python dan logika program.',
            'skl.pyChip1': 'Logika program',
            'skl.pyChip2': 'Variabel dan fungsi',
            'skl.pyChip3': 'Kursus Sololearn',
            'skl.uiDesc': 'Merancang tampilan antarmuka yang mudah dipakai dan nyaman dilihat.',
            'skl.uiChip1': 'Tata letak',
            'skl.uiChip2': 'Warna dan huruf',
            'skl.uiChip3': 'Kemudahan pakai',
            'skl.levelLabel': 'Tingkat',
            'skl.beg': 'Pemula',
            'skl.inter': 'Menengah',
            'skl.adv': 'Mahir',

            'prj.heading': 'Proyek <span>Terbaru</span>',
            'prj.detailBtn': 'Lihat detail',
            'prj.p1Chip1': 'Ketahanan pangan',
            'prj.p1Chip2': 'Dokumentasi',
            'prj.p1Title': 'Menanam Kangkung: Solusi Ketahanan Pangan',
            'prj.p1Desc': 'Proyek penanaman kangkung dalam mata pelajaran Pengembangan Perangkat Lunak dan Gim (PPLG) sebagai langkah nyata menghubungkan dunia vokasi dengan ketahanan pangan.',
            'prj.p1Detail': '<p>Proyek penanaman kangkung dalam mata pelajaran Pengembangan Perangkat Lunak dan Gim (PPLG) ini menjadi langkah nyata dalam menghubungkan dunia vokasi dengan ketahanan pangan.</p><h5>Tujuan</h5><ul><li>Mengenal praktik ketahanan pangan sederhana yang bisa dilakukan siapa saja.</li><li>Melatih tanggung jawab merawat tanaman secara rutin.</li><li>Mendokumentasikan proses dari awal tanam sampai tumbuh.</li></ul><h5>Yang saya lakukan</h5><ul><li>Menanam kangkung di dalam pot.</li><li>Merawat tanaman dengan menyiram dan menjaganya tetap mendapat cahaya.</li><li>Memotret dan mencatat perkembangan tanaman.</li></ul><h5>Yang saya pelajari</h5><p>Kangkung tumbuh cepat dan cocok ditanam di lahan sempit. Hasil yang baik datang dari perawatan rutin dan kesabaran.</p>',

            'prj.p2Title': 'Membuat Web Portfolio Interaktif',
            'prj.p2Desc': 'Website portofolio interaktif dengan HTML, CSS, dan JavaScript yang dibuat di SMK Krian 1 untuk menampilkan kemampuan dan karya saya.',
            'prj.p2Detail': '<p>Pembuatan website portofolio interaktif menggunakan HTML, CSS, dan JavaScript modern di SMK Krian 1. Proyek ini dirancang untuk menampilkan kemampuan dan karya saya.</p><h5>Fitur</h5><ul><li>Navigasi satu halaman dengan menu yang menyesuaikan layar HP.</li><li>Mode terang dan gelap serta pilihan bahasa Indonesia &amp; Inggris.</li><li>Popup masuk dan daftar, popup detail proyek, serta pratinjau sertifikat.</li><li>Tampilan rapi di HP, tablet, dan komputer.</li></ul><h5>Teknologi</h5><p>HTML untuk struktur, CSS untuk tampilan dan tata letak responsif, serta JavaScript untuk interaksi.</p><h5>Yang saya pelajari</h5><p>Menyusun tata letak yang responsif dan membuat interaksi dasar pada halaman web.</p>',

            'prj.p3Chip1': 'Tanaman herbal',
            'prj.p3Chip2': 'Dokumentasi',
            'prj.p3Title': 'Penanaman Tanaman Herbal (PPLG)',
            'prj.p3Desc': 'Dokumentasi praktis proses penanaman dan pemeliharaan tanaman herbal secara mandiri, dari menanam sampai merawat.',
            'prj.p3Detail': '<p>Proyek penanaman tanaman herbal ini merupakan dokumentasi praktis mengenai proses penanaman dan pemeliharaan tanaman herbal secara mandiri.</p><h5>Yang saya lakukan</h5><ul><li>Menanam tanaman herbal di dalam pot tanah liat.</li><li>Merawat dan memantau pertumbuhannya secara rutin.</li><li>Mendokumentasikan hasilnya lewat foto.</li></ul><h5>Manfaat</h5><p>Tanaman herbal yang ditanam sendiri mudah dijangkau di rumah dan melatih kebiasaan merawat tanaman dengan teliti.</p>',

            'cert.heading': 'Sertifikat <span>Saya</span>',
            'cert.zoom': 'Perbesar',
            'cert.pyDesc': 'Kursus daring tentang dasar hingga logika pemrograman Python.',
            'cert.webDesc': 'Kursus daring tentang membuat halaman web dengan HTML, CSS, dan JavaScript.',
            'cert.issuedLabel': 'Terbit:',
            'cert.issuedDate': '26 November 2026',
            'cert.idLabel': 'ID Sertifikat:',
            'cert.download': 'Unduh',

            'cnt.heading': 'Hubungi <span>Saya</span>',
            'cnt.intro': 'Punya pertanyaan, ajakan kolaborasi, atau ingin berdiskusi tentang proyek? Kirim pesan lewat form ini atau hubungi saya langsung lewat kontak di samping.',
            'cnt.namePh': 'Nama Lengkap',
            'cnt.emailPh': 'Alamat Email',
            'cnt.msgPh': 'Pesan Anda',
            'cnt.sendEmail': 'Kirim Pesan',
            'cnt.sendWa': 'Kirim via WhatsApp',
            'cnt.addrLabel': 'Alamat',

            'ftr.rights': 'Hak cipta dilindungi.',
            'ftr.top': 'Kembali ke atas',

            'auth.loginTitle': 'Masuk',
            'auth.pass': 'Kata Sandi',
            'auth.remember': 'Ingat saya',
            'auth.forgot': 'Lupa kata sandi?',
            'auth.loginBtn': 'Masuk',
            'auth.noAcc': 'Belum punya akun?',
            'auth.regLink': 'Daftar',
            'auth.regTitle': 'Pendaftaran',
            'auth.username': 'Nama Pengguna',
            'auth.terms': 'Saya setuju dengan syarat & ketentuan',
            'auth.regBtn': 'Daftar',
            'auth.hasAcc': 'Sudah punya akun?',
            'auth.loginLink': 'Masuk'
        },
        en: {
            'nav.home': 'Home',
            'nav.about': 'About',
            'nav.education': 'Education',
            'nav.services': 'Services',
            'nav.skills': 'Skills',
            'nav.portfolio': 'Projects',
            'nav.certificates': 'Certificates',
            'nav.contact': 'Contact',
            'nav.login': 'Login',

            'home.greeting': "Hi, I'm Arzyki Marvel",
            'home.role': 'Software Engineering Student at SMK Krian 1',
            'home.desc': 'I am a <strong>Software Engineering (RPL)</strong> student at SMK Krian 1 with a passion for web development and programming. I enjoy learning new technologies and building useful digital projects.',
            'home.btnContact': 'Contact Me',
            'home.btnProjects': 'View Projects',

            'about.heading': 'About <span>Me</span>',
            'about.p1': 'I am a Software Engineering (RPL) student at SMK Krian 1 interested in web development and programming. I enjoy learning new technologies and building useful digital projects. I have completed the Web Development and Python Developer courses on Sololearn, and I have just started learning on Dicoding.',
            'about.p2': 'Outside of school classes, I study independently through online courses and build small projects—such as this portfolio website—to practice what I have learned.',
            'about.factNameLabel': 'Name',
            'about.factSchoolLabel': 'School',
            'about.factMajorLabel': 'Major',
            'about.factMajorVal': 'Software Engineering (RPL)',
            'about.factLocationLabel': 'Location',
            'about.factLocationVal': 'Sidoarjo Regency, Indonesia',
            'about.factInterestLabel': 'Interests',
            'about.factInterestVal': 'Web development and programming',
            'about.factDoneLabel': 'Completed courses',
            'about.factDoneVal': 'Web Development and Python Developer (Sololearn)',
            'about.factLearningLabel': 'Currently learning',
            'about.factLearningVal': 'Dicoding (beginner stage)',
            'about.btnCv': 'Download CV',
            'about.btnCert': 'View Certificates',

            'edu.heading': 'Educational <span>Background</span>',
            'edu.major': 'Software Engineering (RPL)',
            'edu.desc': 'Studying programming fundamentals, web development, and software creation through hands-on practice and school projects.',
            'edu.focusLabel': 'Study focus',
            'edu.chip1': 'Programming basics',
            'edu.chip2': 'Web development',
            'edu.chip3': 'Software creation',
            'edu.chip5': 'Interface design (UI/UX)',
            'edu.extraLabel': 'Extracurricular learning',
            'edu.extraDesc': 'Online Web Development and Python Developer courses from Sololearn, both completed and certified. I also recently started learning on Dicoding and am currently in the early stages.',
            'edu.status': 'Currently enrolled',

            'srv.heading': 'My <span>Services</span>',
            'srv.webTitle': 'Web Development',
            'srv.webDesc': 'Building responsive and modern websites.',
            'srv.webLi1': 'Clean layout across mobile, tablet, and desktop',
            'srv.webLi2': 'Built with HTML, CSS, and JavaScript',
            'srv.webLi3': 'Supports both light and dark modes',
            'srv.uiTitle': 'UI/UX Design',
            'srv.uiDesc': 'User-friendly and visually appealing interface design.',
            'srv.uiLi1': 'Clean and easy-to-understand layout',
            'srv.uiLi2': 'Consistent color palette and typography',
            'srv.uiLi3': 'Clear and intuitive buttons and navigation',

            'skl.heading': 'My <span>Skills</span>',
            'skl.htmlDesc': 'Structuring clean, responsive web pages that match the design.',
            'skl.htmlChip1': 'Page structure',
            'skl.htmlChip2': 'Responsive layout',
            'skl.jsDesc': 'Adding basic interactivity to web pages, such as popups and menus.',
            'skl.jsChip1': 'Popups and modals',
            'skl.jsChip2': 'Navigation menus',
            'skl.jsChip3': 'Basic interactions',
            'skl.pyDesc': 'Understanding Python programming fundamentals and program logic.',
            'skl.pyChip1': 'Program logic',
            'skl.pyChip2': 'Variables and functions',
            'skl.pyChip3': 'Sololearn course',
            'skl.uiDesc': 'Designing user interfaces that are easy to use and comfortable to view.',
            'skl.uiChip1': 'Layout',
            'skl.uiChip2': 'Color and typography',
            'skl.uiChip3': 'Usability',
            'skl.levelLabel': 'Level',
            'skl.beg': 'Beginner',
            'skl.inter': 'Intermediate',
            'skl.adv': 'Advanced',

            'prj.heading': 'Latest <span>Projects</span>',
            'prj.detailBtn': 'View details',
            'prj.p1Chip1': 'Food security',
            'prj.p1Chip2': 'Documentation',
            'prj.p1Title': 'Growing Water Spinach: A Food Security Solution',
            'prj.p1Desc': 'A water spinach planting project in the Software and Game Development (PPLG) subject as a practical step connecting vocational education with food security.',
            'prj.p1Detail': '<p>This water spinach planting project in the Software and Game Development (PPLG) subject is a real step in connecting vocational education with food security.</p><h5>Objectives</h5><ul><li>Learn simple food security practices that anyone can do.</li><li>Build responsibility by caring for plants regularly.</li><li>Document the process from planting to growth.</li></ul><h5>What I did</h5><ul><li>Planted water spinach in pots.</li><li>Cared for the plants by watering them and ensuring proper sunlight.</li><li>Photographed and recorded plant growth progress.</li></ul><h5>What I learned</h5><p>Water spinach grows quickly and thrives in limited spaces. Good results come from consistent care and patience.</p>',

            'prj.p2Title': 'Building an Interactive Portfolio Website',
            'prj.p2Desc': 'An interactive portfolio website built with HTML, CSS, and JavaScript at SMK Krian 1 to showcase my skills and work.',
            'prj.p2Detail': '<p>Creation of an interactive portfolio website using modern HTML, CSS, and JavaScript at SMK Krian 1. This project is designed to showcase my skills and work.</p><h5>Features</h5><ul><li>Single-page navigation with a mobile-responsive menu.</li><li>Light and dark mode plus Indonesian &amp; English language toggle.</li><li>Login and register popups, project detail modal, and certificate preview lightbox.</li><li>Clean layout across phones, tablets, and computers.</li></ul><h5>Technologies</h5><p>HTML for structure, CSS for styling and responsive layout, and JavaScript for interactivity.</p><h5>What I learned</h5><p>Structuring responsive layouts and building interactive elements on web pages.</p>',

            'prj.p3Chip1': 'Herbal plants',
            'prj.p3Chip2': 'Documentation',
            'prj.p3Title': 'Herbal Plant Cultivation (PPLG)',
            'prj.p3Desc': 'Practical documentation of independently planting and maintaining herbal plants, from sowing to daily care.',
            'prj.p3Detail': '<p>This herbal plant cultivation project is practical documentation of independently planting and maintaining herbal plants.</p><h5>What I did</h5><ul><li>Planted herbal plants in clay pots.</li><li>Maintained and monitored their growth regularly.</li><li>Documented the results through photography.</li></ul><h5>Benefits</h5><p>Home-grown herbal plants are easily accessible at home and help build careful plant-care habits.</p>',

            'cert.heading': 'My <span>Certificates</span>',
            'cert.zoom': 'Enlarge',
            'cert.pyDesc': 'Online course covering Python fundamentals up to programming logic.',
            'cert.webDesc': 'Online course on building web pages with HTML, CSS, and JavaScript.',
            'cert.issuedLabel': 'Issued:',
            'cert.issuedDate': 'November 26, 2026',
            'cert.idLabel': 'Certificate ID:',
            'cert.download': 'Download',

            'cnt.heading': 'Contact <span>Me</span>',
            'cnt.intro': 'Have a question, collaboration idea, or want to discuss a project? Send a message using this form or reach me directly via the contacts beside it.',
            'cnt.namePh': 'Full Name',
            'cnt.emailPh': 'Email Address',
            'cnt.msgPh': 'Your Message',
            'cnt.sendEmail': 'Send Message',
            'cnt.sendWa': 'Send via WhatsApp',
            'cnt.addrLabel': 'Address',

            'ftr.rights': 'All rights reserved.',
            'ftr.top': 'Back to top',

            'auth.loginTitle': 'Login',
            'auth.pass': 'Password',
            'auth.remember': 'Remember me',
            'auth.forgot': 'Forgot password?',
            'auth.loginBtn': 'Login',
            'auth.noAcc': "Don't have an account?",
            'auth.regLink': 'Register',
            'auth.regTitle': 'Register',
            'auth.username': 'Username',
            'auth.terms': 'I agree to the terms & conditions',
            'auth.regBtn': 'Register',
            'auth.hasAcc': 'Already have an account?',
            'auth.loginLink': 'Login'
        }
    };

    var currentLang = 'id';
    try {
        var savedLang = localStorage.getItem('lang');
        if (savedLang === 'en' || savedLang === 'id') currentLang = savedLang;
    } catch (e) {}

    function applyLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang;
        var dict = translations[lang];

        $$('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) el.innerHTML = dict[key];
        });

        $$('[data-i18n-html]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-html');
            if (dict[key] !== undefined) el.innerHTML = dict[key];
        });

        $$('[data-i18n-placeholder]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-placeholder');
   
