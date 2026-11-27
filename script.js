/* script.js — menu, popup login, detail proyek, penanda menu aktif */
(function () {
    var $ = function (s) { return document.querySelector(s); };
    var $$ = function (s) { return document.querySelectorAll(s); };

    /* Menu HP */
    var nav = $('.navbar');
    $('#menu-icon').addEventListener('click', function () { nav.classList.toggle('active'); });
    $$('.navbar a').forEach(function (a) {
        a.addEventListener('click', function () { nav.classList.remove('active'); });
    });

    /* Popup masuk / daftar */
    var wrapper = $('.wrapper');
    $('.btnLogin-popup').addEventListener('click', function () { wrapper.classList.add('active-popup'); });
    $('.icon-close').addEventListener('click', function () { wrapper.classList.remove('active-popup', 'active'); });
    $('.register-link').addEventListener('click', function (e) { e.preventDefault(); wrapper.classList.add('active'); });
    $('.login-link').addEventListener('click', function (e) { e.preventDefault(); wrapper.classList.remove('active'); });

    /* Popup detail proyek: isi diambil dari <div class="project-detail" id="project-N"> di index.html */
    var modal = $('#portfolio-modal');
    $$('.open-detail').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var box = btn.closest('.portfolio-box');
            var detail = document.getElementById('project-' + btn.dataset.projectId);
            $('#modal-project-title').textContent = box.querySelector('h4').textContent;
            $('#modal-project-desc').innerHTML = detail ? detail.innerHTML : '';
            modal.style.display = 'flex';
        });
    });
    function closeModal() { modal.style.display = 'none'; }
    $('.close-portfolio-modal').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { closeModal(); wrapper.classList.remove('active-popup', 'active'); }
    });

    /* Penanda menu aktif saat scroll */
    var sections = $$('section[id]');
    var links = $$('.navbar a[href^="#"]');
    function mark() {
        var y = window.scrollY + 140, current = 'home';
        sections.forEach(function (s) { if (s.offsetTop <= y) current = s.id; });
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + current); });
    }
    window.addEventListener('scroll', mark);
    mark();

    /* Form kontak: buka email atau WhatsApp dengan pesan terisi */
    var form = $('#contact-form');
    var EMAIL = 'marvelarzyki@gmail.com';
    var WA = '6285648684896';
    function readForm() {
        var d = new FormData(form);
        return { nama: d.get('nama').trim(), email: d.get('email').trim(), pesan: d.get('message').trim() };
    }
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var f = readForm();
        var body = f.pesan + '\n\nNama: ' + f.nama + '\nEmail: ' + f.email;
        window.location.href = 'mailto:' + EMAIL +
            '?subject=' + encodeURIComponent('Pesan dari portofolio: ' + f.nama) +
            '&body=' + encodeURIComponent(body);
    });
    $('#send-wa').addEventListener('click', function () {
        if (!form.reportValidity()) return;
        var f = readForm();
        var text = 'Halo Arzyki, saya ' + f.nama + ' (' + f.email + ').\n\n' + f.pesan;
        window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
})();
