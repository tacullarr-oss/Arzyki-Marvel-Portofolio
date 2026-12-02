/* i18n.js — pengganti bahasa Indonesia <-> English
   Teks Indonesia dibaca langsung dari HTML (jadi tidak perlu ditulis dua kali);
   hanya terjemahan Inggris yang disimpan di bawah ini.
   Atribut di HTML:
     data-i18n="kunci"        -> mengganti teks elemen
     data-i18n-html="kunci"   -> mengganti isi HTML elemen (untuk <strong>, <span>, dll.)
     data-i18n-attr="alt:kunci;aria-label:kunci2" -> mengganti atribut
   Untuk menambah/ubah terjemahan, edit objek EN. */
(function () {
    var EN = {
        "about.cv": "Download CV",
        "cert.enlarge": "Enlarge",
        "proj.detail": "View details",
        "footer.rights": "All rights reserved.",
        "login.remember": "Remember me",
        "reg.agree": "I agree to the terms &amp; conditions",
        "login.noacc": "Don't have an account?",
        "reg.hasacc": "Already have an account?",
        "meta.title": "Arzyki Marvel Portfolio",
        "meta.desc": "Portfolio of Arzyki Marvel Utomo, a Software Engineering (RPL) student at SMK Krian 1 with an interest in web development.",
        "nav.menu": "Open menu",
        "nav.home": "Home",
        "nav.about": "About",
        "nav.edu": "Education",
        "nav.services": "Services",
        "nav.skills": "Skills",
        "nav.projects": "Projects",
        "nav.certs": "Certificates",
        "nav.contact": "Contact",
        "login": "Login",
        "signup": "Sign up",
        "theme.label": "Toggle light or dark mode",
        "theme.title": "Toggle light/dark mode",
        "home.h1": "Hi, I'm Arzyki Marvel",
        "home.h3": "Software Engineering (RPL) student at SMK Krian 1",
        "home.p": "I'm a student majoring in <strong>Software Engineering (RPL)</strong> at SMK Krian 1 with an interest in web development and programming. I enjoy learning new technologies and building useful digital projects.",
        "home.contact": "Contact Me",
        "home.projects": "View Projects",
        "home.alt": "Arzyki Marvel wearing a school uniform",
        "about.h2": "About <span>Me</span>",
        "about.p1": "I'm a Software Engineering (RPL) student at SMK Krian 1 with an interest in web development and programming. I enjoy learning new technologies and building useful digital projects. I've completed the Web Development and Python Developer courses on Sololearn, and I've just started learning on Dicoding.",
        "about.p2": "Outside of school lessons, I study on my own through online courses and build small projects, like this portfolio website, to practice what I've learned.",
        "fact.name": "Name",
        "fact.school": "School",
        "fact.major": "Major",
        "major.value": "Software Engineering (RPL)",
        "fact.loc": "Residence",
        "fact.locv": "Sidoarjo Regency",
        "fact.interest": "Interests",
        "fact.interestv": "Web development and programming",
        "fact.done": "Completed courses",
        "fact.donev": "Web Development and Python Developer, plus Python at the intermediate level (Sololearn)",
        "fact.learning": "Currently learning",
        "fact.learningv": "Dicoding (just started)",
        "about.certs": "View Certificates",
        "edu.h2": "Education <span>Background</span>",
        "edu.p": "Learning programming fundamentals, web development, and software creation through hands-on practice and projects at school.",
        "edu.focus": "Learning focus",
        "chip.basics": "Programming fundamentals",
        "chip.web": "Web development",
        "chip.software": "Software development",
        "chip.ui": "Interface design (UI/UX)",
        "edu.outside": "Learning outside school",
        "edu.outsidep": "Online Web Development and Python Developer courses from Sololearn, both completed and certified. I've also just started learning on Dicoding and I'm still at an early stage.",
        "edu.status": "Currently enrolled",
        "svc.h2": "My <span>Services</span>",
        "svc.web": "Web Development",
        "svc.webp": "Building responsive and modern websites.",
        "svc.web1": "Clean pages on phones, tablets, and computers",
        "svc.web2": "Built with HTML, CSS, and JavaScript",
        "svc.web3": "Supports light and dark mode",
        "svc.ui": "UI/UX Design",
        "svc.uip": "User-friendly and visually pleasing interface design.",
        "svc.ui1": "Clean, easy-to-understand layouts",
        "svc.ui2": "Consistent color and font choices",
        "svc.ui3": "Buttons and menus with a clear purpose",
        "skills.h2": "My <span>Skills</span>",
        "sk.html.p": "Building web pages that are tidy, responsive, and true to the design.",
        "sk.html.c1": "Page structure",
        "sk.html.c2": "Responsive layout",
        "sk.html.lvl": "HTML and CSS level: Intermediate",
        "sk.js.p": "Creating basic interactions on web pages, such as popups and menus.",
        "sk.js.c1": "Popups and modals",
        "sk.js.c2": "Navigation menu",
        "sk.js.c3": "Basic interactions",
        "sk.js.lvl": "JavaScript level: Beginner",
        "sk.py.p": "Understanding Python programming basics and program logic.",
        "sk.py.c1": "Program logic",
        "sk.py.c2": "Variables and functions",
        "sk.py.c3": "Sololearn course",
        "sk.py.lvl": "Python level: Intermediate",
        "sk.ui.p": "Designing interfaces that are easy to use and pleasant to look at.",
        "sk.ui.c1": "Layout",
        "sk.ui.c2": "Colors and fonts",
        "sk.ui.c3": "Usability",
        "sk.ui.lvl": "UI/UX level: Beginner",
        "lvl.label": "Level",
        "lvl.beginner": "Beginner",
        "lvl.inter": "Intermediate",
        "lvl.adv": "Advanced",
        "proj.h2": "Latest <span>Projects</span>",
        "chip.doc": "Documentation",
        "p1.alt": "Kangkung (water spinach) planting project",
        "chip.food": "Food security",
        "p1.title": "Growing Kangkung: A Food Security Solution",
        "p1.desc": "A kangkung planting project for the Software and Game Development (PPLG) subject, as a real step toward connecting vocational education with food security.",
        "p1.aria": "Open project details: Growing Kangkung: A Food Security Solution",
        "p1.d.p": "This kangkung planting project for the Software and Game Development (PPLG) subject is a real step toward connecting vocational education with food security.",
        "d.goals": "Goals",
        "p1.g1": "Getting to know simple food security practices anyone can do.",
        "p1.g2": "Practicing the responsibility of caring for plants regularly.",
        "p1.g3": "Documenting the process from planting to growth.",
        "d.did": "What I did",
        "p1.w1": "Planting kangkung in a pot.",
        "p1.w2": "Caring for the plants by watering them and keeping them in the light.",
        "p1.w3": "Photographing and recording the plants' progress.",
        "d.learned": "What I learned",
        "p1.l": "Kangkung grows fast and suits small spaces. Good results come from regular care and patience.",
        "p2.alt": "Interactive web portfolio project",
        "p2.title": "Building an Interactive Web Portfolio",
        "p2.desc": "An interactive portfolio website built with HTML, CSS, and JavaScript at SMK Krian 1 to showcase my skills and work.",
        "p2.aria": "Open project details: Building an Interactive Web Portfolio",
        "p2.d.p": "Building an interactive portfolio website using modern HTML, CSS, and JavaScript at SMK Krian 1. This project is designed to showcase my skills and work.",
        "d.features": "Features",
        "p2.f1": "Single-page navigation with a menu that adapts to phone screens.",
        "p2.f2": "Light and dark mode.",
        "p2.f3": "Login and sign-up popups, project detail popups, and certificate previews.",
        "p2.f4": "Clean layout on phones, tablets, and computers.",
        "d.tech": "Technology",
        "p2.t": "HTML for structure, CSS for appearance and responsive layout, and JavaScript for interaction.",
        "p2.l": "Building responsive layouts and creating basic interactions on web pages.",
        "p3.alt": "Herbal plants in a clay pot",
        "chip.herbal": "Herbal plants",
        "p3.title": "Planting Herbal Plants (PPLG)",
        "p3.desc": "Practical documentation of planting and maintaining herbal plants independently, from planting to care.",
        "p3.aria": "Open project details: Planting Herbal Plants (PPLG)",
        "p3.d.p": "This herbal planting project is practical documentation of how to plant and maintain herbal plants independently.",
        "p3.w1": "Planting herbal plants in a clay pot.",
        "p3.w2": "Caring for and monitoring their growth regularly.",
        "p3.w3": "Documenting the results through photos.",
        "d.benefits": "Benefits",
        "p3.b": "Herbs you grow yourself are easy to reach at home and build the habit of caring for plants carefully.",
        "cert.h2": "My <span>Certificates</span>",
        "c1.aria": "Enlarge Python Developer certificate",
        "c1.alt": "Python Developer course certificate from Sololearn issued to Arzyki Marvel Utomo",
        "c1.desc": "Online course covering Python programming from the basics to program logic.",
        "c2.aria": "Enlarge Web Development certificate",
        "c2.alt": "Web Development course certificate from Sololearn issued to Arzyki Marvel Utomo",
        "c2.desc": "Online course on building web pages with HTML, CSS, and JavaScript.",
        "c3.aria": "Enlarge Python intermediate certificate",
        "c3.alt": "Python intermediate course certificate from Sololearn issued to Arzyki Marvel Utomo",
        "c3.desc": "Online course covering Python programming from the basics to program logic at the intermediate level.",
        "cert.date1": "<strong>Issued:</strong> November 26, 2026",
        "cert.date2": "<strong>Issued:</strong> December 2, 2026",
        "cert.id.CC-SRBFMZRQ": "<strong>Certificate ID:</strong> CC-SRBFMZRQ",
        "cert.id.CC-6JCDGE4W": "<strong>Certificate ID:</strong> CC-6JCDGE4W",
        "cert.id.CC-C4V8VVE2": "<strong>Certificate ID:</strong> CC-C4V8VVE2",
        "cert.download": "Download",
        "contact.h2": "Contact <span>Me</span>",
        "contact.intro": "Have a question, a collaboration idea, or want to discuss a project? Send a message through this form or contact me directly using the details alongside.",
        "f.name.ph": "Full Name",
        "f.name.al": "Full name",
        "f.email.ph": "Email Address",
        "f.email.al": "Email address",
        "f.msg.ph": "Your Message",
        "f.msg.al": "Your message",
        "f.send": "Send Message",
        "f.wa": "Send via WhatsApp",
        "contact.addr": "Address",
        "footer.top": "Back to top",
        "pw": "Password",
        "login.forgot": "Forgot password?",
        "reg.h2": "Sign Up",
        "reg.user": "Username",
        "modal.default": "Project Title",
        "lb.label": "Certificate preview",
        "lb.close": "Close preview",
        "lb.alt": "Enlarged certificate",
        "lang.group": "Choose language"
};

    var KEY = 'lang';
    var items = [];

    document.querySelectorAll('[data-i18n], [data-i18n-html], [data-i18n-attr]').forEach(function (el) {
        var item = { el: el, attrs: [] };
        if (el.hasAttribute('data-i18n')) { item.text = el.getAttribute('data-i18n'); item.idText = el.textContent; }
        if (el.hasAttribute('data-i18n-html')) { item.html = el.getAttribute('data-i18n-html'); item.idHtml = el.innerHTML; }
        if (el.hasAttribute('data-i18n-attr')) {
            el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
                var i = pair.indexOf(':');
                if (i < 0) return;
                var name = pair.slice(0, i).trim();
                item.attrs.push({ name: name, key: pair.slice(i + 1).trim(), idVal: el.getAttribute(name) });
            });
        }
        items.push(item);
    });

    var buttons = document.querySelectorAll('.lang-toggle [data-lang]');

    function apply(lang) {
        var en = lang === 'en';
        items.forEach(function (it) {
            if (it.text !== undefined) it.el.textContent = en && EN[it.text] ? EN[it.text] : it.idText;
            if (it.html !== undefined) it.el.innerHTML = en && EN[it.html] ? EN[it.html] : it.idHtml;
            it.attrs.forEach(function (a) {
                it.el.setAttribute(a.name, en && EN[a.key] ? EN[a.key] : a.idVal);
            });
        });
        document.documentElement.lang = en ? 'en' : 'id';
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    }

    function set(lang) {
        apply(lang);
        try { localStorage.setItem(KEY, lang); } catch (e) {}
    }

    buttons.forEach(function (b) {
        b.addEventListener('click', function () { set(b.dataset.lang); });
    });

    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved === 'en') apply('en');
})();
