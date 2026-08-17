// UTM capture + lead form submission for officecleaninghampton.com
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

  function getStoredUtmSource() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return '';
      var data = JSON.parse(raw);
      return data.utm_source || '';
    } catch (e) {
      return '';
    }
  }

  function setStatus(box, text, isError) {
    var status = box.querySelector('.form-status');
    if (!status) {
      status = document.createElement('p');
      status.className = 'form-status';
      box.appendChild(status);
    }
    status.textContent = text;
    status.style.color = isError ? '#c94e20' : '#2f7a3d';
  }

  function submitLead(form, box, source) {
    var button = box.querySelector('button');
    var fields = {};
    form.forEach(function (id) {
      var el = document.getElementById(id.id);
      if (el) fields[id.key] = el.value;
    });

    if (!fields.name || !fields.phone) {
      setStatus(box, 'Please provide your name and phone number.', true);
      return;
    }

    if (button) {
      button.disabled = true;
      button.dataset.originalText = button.textContent;
      button.textContent = 'Sending…';
    }

    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.assign({}, fields, {
        source: source,
        utm_source: getStoredUtmSource()
      }))
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then(function () {
        setStatus(box, 'Thank you. We will call you back by the next business day.', false);
        form.forEach(function (id) {
          var el = document.getElementById(id.id);
          if (el) el.value = '';
        });
      })
      .catch(function () {
        setStatus(box, 'Something went wrong. Please call (866) 958-8773 instead.', true);
      })
      .finally(function () {
        if (button) {
          button.disabled = false;
          button.textContent = button.dataset.originalText;
        }
      });
  }

  function wireForm(boxSelector, fieldMap, source) {
    var box = document.querySelector(boxSelector);
    if (!box) return;
    var button = box.querySelector('button');
    if (!button) return;
    button.addEventListener('click', function () {
      submitLead(fieldMap, box, source);
    });
  }

  captureUtm();

  wireForm('.quote-form-box', [
    { id: 'name', key: 'name' },
    { id: 'company', key: 'company' },
    { id: 'phone', key: 'phone' },
    { id: 'email', key: 'email' },
    { id: 'sqft', key: 'sqft' },
    { id: 'notes', key: 'message' }
  ], 'request-a-quote');

  wireForm('.contact-form', [
    { id: 'c-name', key: 'name' },
    { id: 'c-company', key: 'company' },
    { id: 'c-phone', key: 'phone' },
    { id: 'c-email', key: 'email' },
    { id: 'c-msg', key: 'message' }
  ], 'contact');
})();
