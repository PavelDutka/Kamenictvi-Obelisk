/*
 * Kopie poptávek do Google Sheetu + uložení UTM/gclid.
 * Kód dodaný agenturou (zadání "měření poptávek", prosinec 2026).
 * Formulář musí mít třídu "contact-form" a pole jmeno, email, telefon, zprava.
 */
(function () {
    var ENDPOINT = 'https://script.google.com/macros/s/AKfycbw0VY6RSr3J6ZjH84JWq9HbxXT8YP5y4B2wq1sriymSu8vIytEgJKhXErYnuwKxw6zSeA/exec';
    var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'gclid'];
    var q = new URLSearchParams(location.search);
    KEYS.forEach(function (k) { if (q.get(k)) sessionStorage.setItem('ob_' + k, q.get(k)); });
    if (sessionStorage.getItem('ob_referrer') === null)
        sessionStorage.setItem('ob_referrer', document.referrer || '');

    document.addEventListener('submit', function (e) {
        var f = e.target;
        if (!f.classList || !f.classList.contains('contact-form')) return;
        if (f.elements._honey && f.elements._honey.value) return; // spam
        var d = new URLSearchParams();
        ['jmeno', 'email', 'telefon', 'zprava'].forEach(function (n) {
            d.append(n, (f.elements[n] && f.elements[n].value) || '');
        });
        d.append('stranka', location.pathname);
        KEYS.concat('referrer').forEach(function (k) {
            d.append(k, sessionStorage.getItem('ob_' + k) || '');
        });
        try {
            fetch(ENDPOINT, { method: 'POST', body: d, mode: 'no-cors', keepalive: true });
        } catch (err) {}
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'poptavka_odeslana' });
    });
})();
