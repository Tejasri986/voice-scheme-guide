/* Voice Scheme Guide: main app logic.
   Works fully in the browser. No server code, no API keys. */
(function () {
  'use strict';

  /* ---------- Languages and interface text ---------- */
  var LANGS = {
    en: { speech: 'en-IN', label: 'English' },
    te: { speech: 'te-IN', label: 'తెలుగు' },
    hi: { speech: 'hi-IN', label: 'हिन्दी' }
  };

  var UI = {
    en: {
      title: 'Voice Scheme Guide',
      subtitle: 'Tell us about yourself. We will find government schemes that can help you.',
      mic: 'Tap and speak',
      micStop: 'Listening… tap to stop',
      placeholder: 'Example: I am a farmer',
      search: 'Find schemes',
      clear: 'Clear',
      examples: 'Or tap what fits you',
      problem: 'Many people miss out on government help because forms and websites are hard to read. Speak in your own language and get clear steps you can follow.',
      share: 'Share on WhatsApp',
      shareFoot: 'Found with Voice Scheme Guide',
      how1: 'Speak or tap', how2: 'We find schemes', how3: 'Listen and apply',
      youSaid: 'You asked:',
      found: 'Schemes that may help you',
      none: 'We could not find a match. Try other words, like farmer, student, house, loan, pension or hospital.',
      benefit: 'What you get',
      who: 'Who can apply',
      how: 'How to apply',
      site: 'Official website',
      listen: 'Listen',
      stop: 'Stop',
      listenAll: 'Listen to all',
      noVoiceInput: 'Voice input does not work in this browser. Please type, or open this page in Chrome.',
      noVoiceOutput: 'This device has no voice for this language, so it cannot read aloud. You can read the text, try on an Android phone, or install this language voice in your device settings.',
      micDenied: 'Microphone is blocked. Allow the microphone in your browser, or type instead.',
      heard: 'We could not hear you. Please try again.',
      voiceFailed: 'Voice input is not working right now. Please type your question or tap one of the pictures below.',
      noMic: 'No microphone was found. Please check your microphone, or type instead.',
      voiceBlocked: 'Sound could not start. Tap Listen to hear the answer, and check that your phone volume is on.',
      spokenOne: 'We found one scheme for you.',
      spokenMany: 'We found {n} schemes for you. Here is the first one. To hear the others, tap Listen on their cards.',
      disclaimer: 'This is general information. Rules and amounts change, so please confirm at the official website or your local government office before applying.',
      textSize: 'Text size'
    },
    te: {
      title: 'వాయిస్ స్కీమ్ గైడ్',
      subtitle: 'మీ గురించి చెప్పండి. మీకు సహాయపడే ప్రభుత్వ పథకాలను మేము కనుగొంటాము.',
      mic: 'నొక్కి మాట్లాడండి',
      micStop: 'వింటున్నాం… ఆపడానికి నొక్కండి',
      placeholder: 'ఉదాహరణ: నేను రైతును',
      search: 'పథకాలు వెతకండి',
      clear: 'తొలగించు',
      examples: 'లేదా మీకు సరిపోయేది నొక్కండి',
      problem: 'ఫారాలు, వెబ్‌సైట్లు అర్థం చేసుకోవడం కష్టం కావడంతో చాలా మంది ప్రభుత్వ సహాయాన్ని పొందలేకపోతున్నారు. మీ భాషలో మాట్లాడండి, సులభమైన దశలు తెలుసుకోండి.',
      share: 'వాట్సాప్‌లో షేర్ చేయండి',
      shareFoot: 'వాయిస్ స్కీమ్ గైడ్ ద్వారా',
      how1: 'మాట్లాడండి లేదా నొక్కండి', how2: 'మేము పథకాలు వెతుకుతాం', how3: 'వినండి, దరఖాస్తు చేయండి',
      youSaid: 'మీరు అడిగింది:',
      found: 'మీకు సహాయపడే పథకాలు',
      none: 'సరిపోయే పథకం దొరకలేదు. రైతు, విద్యార్థి, ఇల్లు, రుణం, పెన్షన్, ఆసుపత్రి వంటి ఇతర పదాలు ప్రయత్నించండి.',
      benefit: 'మీకు లభించేది',
      who: 'ఎవరు దరఖాస్తు చేయవచ్చు',
      how: 'ఎలా దరఖాస్తు చేయాలి',
      site: 'అధికారిక వెబ్‌సైట్',
      listen: 'వినండి',
      stop: 'ఆపండి',
      listenAll: 'అన్నీ వినండి',
      noVoiceInput: 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ పనిచేయదు. దయచేసి టైప్ చేయండి, లేదా ఈ పేజీని Chrome లో తెరవండి.',
      noVoiceOutput: 'ఈ పరికరంలో ఈ భాషకు వాయిస్ లేదు, కాబట్టి చదివి వినిపించలేము. మీరు టెక్స్ట్ చదవవచ్చు, Android ఫోన్‌లో ప్రయత్నించవచ్చు, లేదా పరికరం సెట్టింగ్స్‌లో ఈ భాష వాయిస్‌ను ఇన్‌స్టాల్ చేయవచ్చు.',
      micDenied: 'మైక్రోఫోన్ బ్లాక్ అయింది. బ్రౌజర్‌లో మైక్రోఫోన్ అనుమతించండి, లేదా టైప్ చేయండి.',
      heard: 'మీ మాట వినిపించలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.',
      voiceFailed: 'వాయిస్ ఇన్‌పుట్ ఇప్పుడు పనిచేయడం లేదు. దయచేసి మీ ప్రశ్నను టైప్ చేయండి లేదా కింద ఉన్న బొమ్మలలో ఒకదాన్ని నొక్కండి.',
      noMic: 'మైక్రోఫోన్ కనబడలేదు. దయచేసి మైక్రోఫోన్‌ను తనిఖీ చేయండి, లేదా టైప్ చేయండి.',
      voiceBlocked: 'ధ్వని ప్రారంభం కాలేదు. సమాధానం వినడానికి వినండి నొక్కండి, మరియు మీ ఫోన్ వాల్యూమ్ ఆన్‌లో ఉందో చూడండి.',
      spokenOne: 'మీ కోసం ఒక పథకం దొరికింది.',
      spokenMany: 'మీ కోసం {n} పథకాలు దొరికాయి. మొదటిది ఇక్కడ ఉంది. మిగతావి వినడానికి, ఆయా కార్డులో వినండి నొక్కండి.',
      disclaimer: 'ఇది సాధారణ సమాచారం మాత్రమే. నిబంధనలు మరియు మొత్తాలు మారుతూ ఉంటాయి, కాబట్టి దరఖాస్తు చేసే ముందు అధికారిక వెబ్‌సైట్ లేదా స్థానిక ప్రభుత్వ కార్యాలయంలో నిర్ధారించుకోండి.',
      textSize: 'అక్షరాల పరిమాణం'
    },
    hi: {
      title: 'वॉइस स्कीम गाइड',
      subtitle: 'अपने बारे में बताइए। हम आपके लिए सरकारी योजनाएँ ढूँढेंगे।',
      mic: 'दबाकर बोलिए',
      micStop: 'सुन रहे हैं… रोकने के लिए दबाएँ',
      placeholder: 'उदाहरण: मैं किसान हूँ',
      search: 'योजनाएँ खोजें',
      clear: 'साफ़ करें',
      examples: 'या अपने लिए सही विकल्प दबाएँ',
      problem: 'फॉर्म और वेबसाइट समझना मुश्किल होने से कई लोग सरकारी मदद से वंचित रह जाते हैं। अपनी भाषा में बोलिए और आसान कदम जानिए।',
      share: 'व्हाट्सऐप पर शेयर करें',
      shareFoot: 'वॉइस स्कीम गाइड से',
      how1: 'बोलें या दबाएँ', how2: 'हम योजनाएँ खोजते हैं', how3: 'सुनें और आवेदन करें',
      youSaid: 'आपने पूछा:',
      found: 'आपके काम की योजनाएँ',
      none: 'कोई योजना नहीं मिली। किसान, विद्यार्थी, घर, लोन, पेंशन या अस्पताल जैसे दूसरे शब्द आज़माएँ।',
      benefit: 'आपको क्या मिलेगा',
      who: 'कौन आवेदन कर सकता है',
      how: 'आवेदन कैसे करें',
      site: 'आधिकारिक वेबसाइट',
      listen: 'सुनें',
      stop: 'रोकें',
      listenAll: 'सब सुनें',
      noVoiceInput: 'इस ब्राउज़र में आवाज़ से इनपुट नहीं चलता। कृपया टाइप करें, या यह पेज Chrome में खोलें।',
      noVoiceOutput: 'इस डिवाइस में इस भाषा की आवाज़ नहीं है, इसलिए पढ़कर नहीं सुना सकते। आप लिखा हुआ पढ़ सकते हैं, Android फ़ोन पर आज़माएँ, या डिवाइस सेटिंग में इस भाषा की आवाज़ इंस्टॉल करें।',
      micDenied: 'माइक्रोफ़ोन बंद है। ब्राउज़र में माइक्रोफ़ोन की अनुमति दें, या टाइप करें।',
      heard: 'आपकी आवाज़ सुनाई नहीं दी। कृपया फिर से कोशिश करें।',
      voiceFailed: 'आवाज़ से इनपुट अभी काम नहीं कर रहा। कृपया अपना सवाल टाइप करें या नीचे दिए चित्रों में से एक दबाएँ।',
      noMic: 'माइक्रोफ़ोन नहीं मिला। कृपया माइक्रोफ़ोन जाँचें, या टाइप करें।',
      voiceBlocked: 'आवाज़ शुरू नहीं हो सकी। जवाब सुनने के लिए सुनें दबाएँ, और जाँचें कि फ़ोन की आवाज़ चालू है।',
      spokenOne: 'आपके लिए एक योजना मिली है।',
      spokenMany: 'आपके लिए {n} योजनाएँ मिली हैं। यह पहली है। बाकी सुनने के लिए उनके कार्ड पर सुनें दबाएँ।',
      disclaimer: 'यह सामान्य जानकारी है। नियम और राशि बदलते रहते हैं, इसलिए आवेदन से पहले आधिकारिक वेबसाइट या स्थानीय सरकारी कार्यालय में पुष्टि करें।',
      textSize: 'अक्षर का आकार'
    }
  };

  /* ---------- State ---------- */
  var state = {
    lang: 'en',
    results: [],
    query: '',
    listening: false,
    speakingId: null,
    recognition: null,
    voices: []
  };

  /* ---------- Small helpers ---------- */
  // Never crash if an element is missing from index.html (returns a harmless stand-in)
  function $(id) { return document.getElementById(id) || document.createElement('div'); }
  function t(key) { return UI[state.lang][key]; }
  function pick(obj) { return obj[state.lang] || obj.en; }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function safeStore(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (e) { /* storage may be blocked; ignore */ }
    return null;
  }

  function showMessage(text) {
    var box = $('message');
    box.textContent = text || '';
    box.hidden = !text;
  }

  /* ---------- Matching engine (offline, multilingual) ---------- */
  function normalise(text) {
    return String(text || '').toLowerCase().replace(/[.,!?;:()"'।]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function keywordHit(query, keyword) {
    var kw = keyword.toLowerCase();
    if (/^[a-z ]+$/.test(kw)) {
      // English keywords match at the start of a word, so "ration" does not match "operation"
      return new RegExp('\\b' + kw).test(query);
    }
    // Telugu and Hindi words change their endings, so plain substring match works better
    return query.indexOf(kw) !== -1;
  }

  function findSchemes(rawQuery) {
    var query = normalise(rawQuery);
    if (!query) return [];
    var scored = [];
    window.SCHEMES.forEach(function (scheme) {
      var score = 0;
      scheme.kw.forEach(function (kw) {
        if (keywordHit(query, kw)) score += 1 + Math.min(kw.length, 12) / 12;
      });
      if (score > 0) scored.push({ scheme: scheme, score: score });
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, 3).map(function (item) { return item.scheme; });
  }

  /* ---------- Speech output (text to speech) ---------- */
  var speechQueue = [];

  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    state.voices = window.speechSynthesis.getVoices() || [];
  }

  function voiceFor(langCode) {
    var prefix = langCode.split('-')[0];
    var exact = state.voices.filter(function (v) { return v.lang && v.lang.replace('_', '-') === langCode; });
    if (exact.length) return exact[0];
    var loose = state.voices.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(prefix) === 0; });
    return loose.length ? loose[0] : null;
  }

  function splitForSpeech(text) {
    // Short chunks avoid a Chrome bug where long speech stops after about 15 seconds
    return text.split(/(?<=[.!?।])\s+/).filter(function (s) { return s.trim().length > 0; });
  }

  function stopSpeaking() {
    speechQueue = [];
    state.speakingId = null;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    refreshListenButtons();
  }

  function speak(text, id) {
    if (!('speechSynthesis' in window)) {
      showMessage(t('noVoiceOutput'));
      return;
    }
    stopSpeaking();
    var code = LANGS[state.lang].speech;
    if (!state.voices.length) loadVoices();
    var voice = voiceFor(code);
    // Without a matching voice the browser would skip the Telugu or Hindi words and only read the numbers.
    // So we do not speak at all and show a clear message instead.
    // On some Android phones the voice list is empty but speaking by language code still works,
    // so we only stop when the list is loaded and truly has no match.
    if (!voice && state.lang !== 'en' && state.voices.length) { showMessage(t('noVoiceOutput')); return; }
    state.speakingId = id;
    speechQueue = splitForSpeech(text);
    refreshListenButtons();
    // Android Chrome can drop speech that starts right after cancel(), so wait a moment first
    window.setTimeout(function () {
      if (state.speakingId !== id) return;
      try { window.speechSynthesis.resume(); } catch (e) { /* ignore */ }
      speakNext(code, voice, id);
    }, 150);
  }

  function speakNext(code, voice, id) {
    if (state.speakingId !== id) return;
    var next = speechQueue.shift();
    if (!next) {
      state.speakingId = null;
      refreshListenButtons();
      return;
    }
    var utterance = new SpeechSynthesisUtterance(next);
    utterance.lang = code;
    utterance.rate = 0.9;
    utterance.volume = 1;
    if (voice) utterance.voice = voice;
    utterance.onend = function () { speakNext(code, voice, id); };
    utterance.onerror = function (e) {
      state.speakingId = null;
      refreshListenButtons();
      if (e && (e.error === 'language-unavailable' || e.error === 'voice-unavailable' || e.error === 'synthesis-failed')) {
        showMessage(t('noVoiceOutput'));
      } else if (e && e.error !== 'interrupted' && e.error !== 'canceled') {
        showMessage(t('voiceBlocked'));
      }
    };
    window.speechSynthesis.speak(utterance);
  }

  function schemeToSpeech(scheme) {
    var steps = pick(scheme.steps).map(function (s, i) { return (i + 1) + '. ' + s; }).join(' ');
    return [
      pick(scheme.name) + '.',
      t('benefit') + ': ' + pick(scheme.benefit),
      t('who') + ': ' + pick(scheme.who),
      t('how') + ': ' + steps
    ].join(' ');
  }

  /* ---------- Speech input (speech to text) ---------- */
  var SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

  function setupRecognition() {
    if (!SpeechRecognitionAPI) {
      $('micBtn').disabled = true;
      showMessage(t('noVoiceInput'));
      return;
    }
    var rec = new SpeechRecognitionAPI();
    rec.continuous = false;
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onresult = function (event) {
      var transcript = event.results[0][0].transcript;
      $('queryInput').value = transcript;
      runSearch(transcript, true);
    };
    rec.onerror = function (event) {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        showMessage(t('micDenied'));
      } else if (event.error === 'no-speech') {
        showMessage(t('heard'));
      } else if (event.error === 'audio-capture') {
        showMessage(t('noMic'));
      } else if (event.error !== 'aborted') {
        // network, language-not-supported and anything else (common in Edge)
        showMessage(t('voiceFailed'));
      }
    };
    rec.onend = function () {
      state.listening = false;
      refreshMic();
    };
    state.recognition = rec;
  }

  // Android only allows speech after a tap, so a silent utterance on the mic tap unlocks it
  function unlockSpeech() {
    try {
      if (!('speechSynthesis' in window)) return;
      var u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      window.speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  }

  function toggleListening() {
    if (!state.recognition) return;
    stopSpeaking();
    unlockSpeech();
    if (state.listening) {
      state.recognition.stop();
      return;
    }
    showMessage('');
    state.recognition.lang = LANGS[state.lang].speech;
    try {
      state.recognition.start();
      state.listening = true;
    } catch (e) {
      state.listening = false;
    }
    refreshMic();
  }

  function refreshMic() {
    var btn = $('micBtn');
    btn.classList.toggle('is-listening', state.listening);
    btn.setAttribute('aria-pressed', state.listening ? 'true' : 'false');
    $('micLabel').textContent = state.listening ? t('micStop') : t('mic');
  }

  /* ---------- Rendering ---------- */
  function refreshListenButtons() {
    Array.prototype.forEach.call(document.querySelectorAll('.card[data-scheme-id]'), function (card) {
      var id = card.getAttribute('data-scheme-id');
      card.classList.toggle('is-speaking', state.speakingId === id || state.speakingId === 'all');
    });
    var buttons = document.querySelectorAll('[data-listen-id]');
    Array.prototype.forEach.call(buttons, function (btn) {
      var active = btn.getAttribute('data-listen-id') === state.speakingId;
      btn.classList.toggle('is-active', active);
      var label = btn.getAttribute('data-all') === '1' ? t('listenAll') : t('listen');
      btn.textContent = active ? '⏹ ' + t('stop') : '🔊 ' + label;
    });
  }

  /* One tile per need. "q" is the search text in each language. */
  var CATS = [
    { icon: '🌾', label: { en: 'Farmer', te: 'రైతు', hi: 'किसान' }, q: { en: 'farmer', te: 'రైతు', hi: 'किसान' } },
    { icon: '🎓', label: { en: 'Student', te: 'విద్యార్థి', hi: 'विद्यार्थी' }, q: { en: 'student', te: 'విద్యార్థి', hi: 'विद्यार्थी' } },
    { icon: '🤰', label: { en: 'Pregnant woman', te: 'గర్భిణి', hi: 'गर्भवती' }, q: { en: 'pregnant', te: 'గర్భిణి', hi: 'गर्भवती' } },
    { icon: '👧', label: { en: 'Daughter', te: 'కూతురు', hi: 'बेटी' }, q: { en: 'daughter', te: 'కూతురు', hi: 'बेटी' } },
    { icon: '🧓', label: { en: 'Elderly', te: 'వృద్ధులు', hi: 'बुजुर्ग' }, q: { en: 'elderly', te: 'వృద్ధులు', hi: 'बुजुर्ग' } },
    { icon: '🏥', label: { en: 'Health', te: 'ఆరోగ్యం', hi: 'स्वास्थ्य' }, q: { en: 'health', te: 'ఆరోగ్యం', hi: 'स्वास्थ्य' } },
    { icon: '🏪', label: { en: 'Loan', te: 'రుణం', hi: 'लोन' }, q: { en: 'loan', te: 'రుణం', hi: 'लोन' } },
    { icon: '🏠', label: { en: 'House', te: 'ఇల్లు', hi: 'घर' }, q: { en: 'house', te: 'ఇల్లు', hi: 'घर' } },
    { icon: '🍚', label: { en: 'Ration', te: 'రేషన్', hi: 'राशन' }, q: { en: 'ration', te: 'రేషన్', hi: 'राशन' } },
    { icon: '🔥', label: { en: 'Gas', te: 'గ్యాస్', hi: 'गैस' }, q: { en: 'gas', te: 'గ్యాస్', hi: 'गैस' } },
    { icon: '🏦', label: { en: 'Bank account', te: 'బ్యాంకు ఖాతా', hi: 'बैंक खाता' }, q: { en: 'bank account', te: 'బ్యాంకు ఖాతా', hi: 'बैंक खाता' } },
    { icon: '👴', label: { en: 'Pension', te: 'పెన్షన్', hi: 'पेंशन' }, q: { en: 'pension', te: 'పెన్షన్', hi: 'पेंशन' } }
  ];

  function renderCategories() {
    var wrap = $('tiles');
    wrap.textContent = '';
    CATS.forEach(function (cat, i) {
      var tile = el('button', 'tile');
      tile.type = 'button';
      tile.style.animationDelay = (i * 0.05) + 's';
      tile.setAttribute('lang', state.lang);
      tile.appendChild(el('span', 'tile-icon', cat.icon));
      tile.appendChild(el('span', 'tile-label', pick(cat.label)));
      tile.addEventListener('click', function () {
        var text = pick(cat.q);
        $('queryInput').value = text;
        runSearch(text);
      });
      wrap.appendChild(tile);
    });
  }

  /* ---------- WhatsApp sharing ---------- */
  function schemeToShareText(scheme) {
    var steps = pick(scheme.steps).map(function (s, i) { return (i + 1) + '. ' + s; }).join('\n');
    return [
      '*' + pick(scheme.name) + '*',
      '',
      t('benefit') + ': ' + pick(scheme.benefit),
      t('who') + ': ' + pick(scheme.who),
      '',
      t('how') + ':',
      steps,
      '',
      t('site') + ': https://' + scheme.link,
      '— ' + t('shareFoot')
    ].join('\n');
  }

  function shareOnWhatsApp(scheme) {
    var url = 'https://wa.me/?text=' + encodeURIComponent(schemeToShareText(scheme));
    window.open(url, '_blank', 'noopener');
  }

  function renderCard(scheme) {
    var card = el('article', 'card');
    card.setAttribute('lang', state.lang);
    card.setAttribute('data-scheme-id', scheme.id);

    var head = el('div', 'card-head');
    head.appendChild(el('span', 'card-icon', scheme.icon));
    head.appendChild(el('h3', 'card-title', pick(scheme.name)));
    var eq = el('span', 'eq');
    eq.setAttribute('aria-hidden', 'true');
    for (var b = 0; b < 4; b++) eq.appendChild(document.createElement('i'));
    head.appendChild(eq);
    card.appendChild(head);

    var listen = el('button', 'btn btn-listen');
    listen.type = 'button';
    listen.setAttribute('data-listen-id', scheme.id);
    listen.addEventListener('click', function () {
      if (state.speakingId === scheme.id) { stopSpeaking(); return; }
      speak(schemeToSpeech(scheme), scheme.id);
    });
    var actions = el('div', 'card-actions');
    actions.appendChild(listen);
    var share = el('button', 'btn btn-share', '💬 ' + t('share'));
    share.type = 'button';
    share.addEventListener('click', function () { shareOnWhatsApp(scheme); });
    actions.appendChild(share);
    card.appendChild(actions);

    var benefit = el('section', 'block block-benefit');
    benefit.appendChild(el('h4', 'block-title', t('benefit')));
    benefit.appendChild(el('p', 'block-text', pick(scheme.benefit)));
    card.appendChild(benefit);

    var who = el('section', 'block');
    who.appendChild(el('h4', 'block-title', t('who')));
    who.appendChild(el('p', 'block-text', pick(scheme.who)));
    card.appendChild(who);

    var how = el('section', 'block');
    how.appendChild(el('h4', 'block-title', t('how')));
    var list = el('ol', 'steps');
    pick(scheme.steps).forEach(function (step) { list.appendChild(el('li', '', step)); });
    how.appendChild(list);
    card.appendChild(how);

    var site = el('p', 'site');
    site.appendChild(document.createTextNode(t('site') + ': '));
    var link = el('a', '', scheme.link);
    link.href = 'https://' + scheme.link;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    site.appendChild(link);
    card.appendChild(site);

    return card;
  }

  function renderResults() {
    var out = $('results');
    out.textContent = '';
    if (!state.query) { $('resultsHead').hidden = true; return; }

    $('resultsHead').hidden = false;
    $('youSaid').textContent = t('youSaid') + ' ' + state.query;

    if (!state.results.length) {
      $('foundTitle').textContent = '';
      $('listenAllBtn').hidden = true;
      out.appendChild(el('p', 'empty', t('none')));
      return;
    }

    $('foundTitle').textContent = t('found');
    $('listenAllBtn').hidden = false;
    state.results.forEach(function (scheme) { out.appendChild(renderCard(scheme)); });
    refreshListenButtons();
  }

  function applyStaticText() {
    document.documentElement.setAttribute('lang', state.lang);
    $('appTitle').textContent = t('title');
    $('appSubtitle').textContent = t('subtitle');
    $('queryInput').placeholder = t('placeholder');
    $('searchBtn').textContent = t('search');
    $('clearBtn').textContent = t('clear');
    $('examplesTitle').textContent = t('examples');
    $('problemText').textContent = t('problem');
    $('how1').textContent = t('how1');
    $('how2').textContent = t('how2');
    $('how3').textContent = t('how3');
    $('disclaimer').textContent = t('disclaimer');
    $('sizeLabel').textContent = t('textSize');
    document.title = t('title');
    refreshMic();
    renderCategories();
    renderResults();
    refreshListenButtons();
  }

  /* ---------- Actions ---------- */
  // byVoice = true only when the search came from the microphone.
  // Then the answer is read aloud automatically. Typed searches and tile taps stay silent.
  function runSearch(text, byVoice) {
    var query = String(text || '').trim();
    stopSpeaking();
    showMessage('');
    state.query = query;
    state.results = findSchemes(query);
    renderResults();
    if (query) $('resultsHead').scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (byVoice && query) {
      if (state.results.length) {
        var count = state.results.length;
        var intro = count === 1 ? t('spokenOne') : t('spokenMany').replace('{n}', count);
        var first = state.results[0];
        speak(intro + ' ' + schemeToSpeech(first), first.id);
      } else {
        speak(t('none'), 'none');
      }
    }
  }

  // Clear button: empties the box and results, stops voice and listening
  function clearAll() {
    stopSpeaking();
    if (state.listening && state.recognition) state.recognition.abort();
    state.listening = false;
    refreshMic();
    showMessage('');
    state.query = '';
    state.results = [];
    $('queryInput').value = '';
    renderResults();
    $('queryInput').focus();
  }

  function setLanguage(code) {
    if (!LANGS[code]) return;
    stopSpeaking();
    if (state.listening && state.recognition) state.recognition.stop();
    state.lang = code;
    safeStore('vsg-lang', code);
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (btn) {
      var on = btn.getAttribute('data-lang') === code;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    showMessage('');
    // Re-run the search so the cards switch language too
    state.results = findSchemes(state.query);
    applyStaticText();
    if (!SpeechRecognitionAPI) showMessage(t('noVoiceInput'));
  }

  function setTextSize(step) {
    var sizes = [100, 115, 130];
    var size = sizes[step] || 100;
    document.documentElement.style.fontSize = size + '%';
    safeStore('vsg-size', String(step));
    Array.prototype.forEach.call(document.querySelectorAll('[data-size]'), function (btn) {
      btn.classList.toggle('is-on', Number(btn.getAttribute('data-size')) === step);
    });
  }

  /* ---------- Greeting that cycles through the three languages ---------- */
  function startGreeting() {
    var node = $('greeting');
    if (!node) return;
    var words = [
      { text: 'నమస్తే', lang: 'te' },
      { text: 'नमस्ते', lang: 'hi' },
      { text: 'Namaste', lang: 'en' }
    ];
    var index = 0;
    function show() {
      node.textContent = words[index].text;
      node.setAttribute('lang', words[index].lang);
      node.classList.remove('swap');
      void node.offsetWidth; // restart the CSS animation
      node.classList.add('swap');
      index = (index + 1) % words.length;
    }
    show();
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) window.setInterval(show, 2600);
  }

  /* ---------- Start ---------- */
  function init() {
    loadVoices();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (btn) {
      btn.addEventListener('click', function () { setLanguage(btn.getAttribute('data-lang')); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-size]'), function (btn) {
      btn.addEventListener('click', function () { setTextSize(Number(btn.getAttribute('data-size'))); });
    });

    $('micBtn').addEventListener('click', toggleListening);
    $('searchForm').addEventListener('submit', function (event) {
      event.preventDefault();
      runSearch($('queryInput').value);
    });
    $('clearBtn').addEventListener('click', clearAll);
    $('listenAllBtn').addEventListener('click', function () {
      if (state.speakingId === 'all') { stopSpeaking(); return; }
      var text = state.results.map(schemeToSpeech).join(' ');
      speak(text, 'all');
    });
    $('listenAllBtn').setAttribute('data-listen-id', 'all');
    $('listenAllBtn').setAttribute('data-all', '1');

    setupRecognition();
    startGreeting();

    var savedLang = safeStore('vsg-lang');
    var savedSize = Number(safeStore('vsg-size'));
    setTextSize(isNaN(savedSize) ? 0 : savedSize);
    setLanguage(LANGS[savedLang] ? savedLang : 'en');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
