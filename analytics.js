(function () {
    'use strict';

    var MEASUREMENT_ID = 'G-NDT2WCE6S8';

    // Keep local previews out of the production data
    if (window.location.hostname !== 'technotama.com') {
        return;
    }

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', MEASUREMENT_ID);

    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
    document.head.appendChild(tag);

    // Record which link leads visitors to the contact page
    var CONTACT_PATH = /^\/contact(_en)?(\.html)?$/;
    if (CONTACT_PATH.test(window.location.pathname)) {
        return;
    }

    document.addEventListener('click', function (event) {
        var link = event.target.closest('a[href]');
        if (!link || link.hostname !== window.location.hostname || !CONTACT_PATH.test(link.pathname)) {
            return;
        }

        var position = 'body';
        if (link.closest('header')) {
            position = 'header_nav';
        } else if (link.classList.contains('cta-button')) {
            position = 'hero';
        } else if (link.classList.contains('cta-button-secondary')) {
            position = 'bottom_cta';
        }
        gtag('event', 'contact_click', { link_position: position });
    });
})();
