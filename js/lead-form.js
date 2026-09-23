// UTM capture for officecleaninghampton.com.
// The home hero and /contact/ teaser forms GET-submit natively to
// /request-a-quote/, where assets/js/quote-wizard.js reads ?name=&phone=&sqft=
// via prefillFromQuery() and captures UTM params itself. This file only needs
// to persist UTM params into sessionStorage so they survive that navigation.
(function () {
  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  var STORAGE_KEY = 'ochUtm';

  function captureUtm() {
    var params = new URLSearchParams(window.location.search);
    var hasUtm = UTM_KEYS.some(function (key) { return params.has(key); });
    if (!hasUtm) return;
    var data = {};
    UTM_KEYS.forEach(function (key) {
      if (params.has(key)) data[key] = params.get(key);
    });
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      // sessionStorage unavailable — UTM data simply won't persist across pages
    }
  }

  captureUtm();
})();
