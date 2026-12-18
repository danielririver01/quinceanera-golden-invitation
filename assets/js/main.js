(function(){
  "use strict";

  /* Fecha del evento: 30 de enero de 2027, 6:00 p. m., hora de Colombia. */
  var EVENT_DATE = new Date("2027-01-30T18:00:00-05:00").getTime();

  /* ---------- Supabase ---------- */
  var SUPABASE_URL = "https://ormeefyxvgkefvefgsob.supabase.co";
  var SUPABASE_ANON_KEY = "sb_publishable_0yKJVIf1-MBSyboiEhn6sQ_7c-QnJd2";
  var supabaseClient = null;
  if (window.supabase && SUPABASE_URL && SUPABASE_ANON_KEY) {
    try { supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY); } catch (e) { supabaseClient = null; }
  }

  /* ---------- apertura ---------- */
  var gate = document.getElementById("gate");
  var seal = document.getElementById("seal");
  var veil = document.getElementById("veil");
  var body = document.body;
  var opened = false;

  /* ---------- capa de magia: pétalos, estrellas y mariposas ---------- */
  var magic = document.getElementById("magic");
  var burst = document.getElementById("burst");
  function seeded(i){ var x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); }
  function buildMagic(){
    if (!magic) return;
    var html = "";
    for (var i = 0; i < 14; i++) {
      var left = 4 + seeded(i + 1) * 92;
      var dur = 14 + seeded(i + 7) * 12;
      var delay = -seeded(i + 3) * 24;
      var drift = (seeded(i + 5) * 10 - 3).toFixed(1);
      var size = seeded(i + 9) > 0.55 ? "" : " small";
      html += '<span class="petal' + size + '" style="left:' + left.toFixed(1) + '%;--dur:' + dur.toFixed(1) + 's;--delay:' + delay.toFixed(1) + 's;--drift:' + drift + 'vw"></span>';
    }
    for (var j = 0; j < 12; j++) {
      var sl = 4 + seeded(j + 21) * 92;
      var st = 4 + seeded(j + 33) * 70;
      var sd = 3.4 + seeded(j + 41) * 3.6;
      var sdelay = -seeded(j + 17) * 7;
      var big = seeded(j + 51) > 0.7 ? " big" : "";
      html += '<span class="star' + big + '" style="left:' + sl.toFixed(1) + '%;top:' + st.toFixed(1) + '%;--dur:' + sd.toFixed(1) + 's;--delay:' + sdelay.toFixed(1) + 's"></span>';
    }
    var paths = [
      { left: "12%", top: "24%", x1: "48px", y1: "-36px", x2: "104px", y2: "20px", x3: "36px", y3: "58px", dur: "30s", delay: "0s" },
      { left: "78%", top: "56%", x1: "-52px", y1: "30px", x2: "-110px", y2: "-26px", x3: "-28px", y3: "-64px", dur: "36s", delay: "-8s" }
    ];
    paths.forEach(function(p){
      html += '<span class="butterfly" style="left:' + p.left + ';top:' + p.top + ';--x1:' + p.x1 + ';--y1:' + p.y1 + ';--x2:' + p.x2 + ';--y2:' + p.y2 + ';--x3:' + p.x3 + ';--y3:' + p.y3 + ';--dur:' + p.dur + ';--delay:' + p.delay + '"><i></i><i></i></span>';
    });
    magic.innerHTML = html;
  }
  buildMagic();

  /* ---------- destellos dorados ---------- */
  function sparkle(x, y, count, spread, big){
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (var i = 0; i < count; i++) {
      var el = document.createElement("span");
      el.className = "click-spark";
      var angle = (Math.PI * 2) * (i / count) + Math.random() * 0.9;
      var dist = spread * (0.45 + Math.random() * 0.75);
      var size = big ? 6 + Math.random() * 6 : 4 + Math.random() * 4;
      el.style.left = x + "px";
      el.style.top = y + "px";
      el.style.width = size + "px";
      el.style.height = size + "px";
      el.style.marginLeft = (-size / 2) + "px";
      el.style.marginTop = (-size / 2) + "px";
      el.style.setProperty("--tx", Math.cos(angle) * dist + "px");
      el.style.setProperty("--ty", Math.sin(angle) * dist + "px");
      el.style.setProperty("--sd", (0.75 + Math.random() * 0.55) + "s");
      burst.appendChild(el);
      (function(node){ window.setTimeout(function(){ node.remove(); }, 1500); })(el);
    }
  }

  /* ---------- apertura: video opcional + capa dorada ---------- */
  var introVideo = document.getElementById("introVideo");
  var hasVideo = false;
  var videoChecked = false;

  if (introVideo) {
    introVideo.addEventListener("loadeddata", function(){
      videoChecked = true;
      hasVideo = true;
      gate.classList.add("has-video");
    }, { once: true });
    introVideo.addEventListener("error", function(){ videoChecked = true; hasVideo = false; }, { once: true });
    var srcEl = introVideo.querySelector("source");
    if (srcEl) srcEl.addEventListener("error", function(){ videoChecked = true; hasVideo = false; }, { once: true });
    /* si el video ya cargó antes de registrar el evento, lo detectamos aquí */
    if (introVideo.readyState >= 2) {
      videoChecked = true;
      hasVideo = true;
      gate.classList.add("has-video");
    }
  }

  function burstAndOpen(){
    seal.classList.add("sonar");
    veil.classList.add("go");
    var flash = document.getElementById("flash");
    if (flash) flash.classList.add("go");
    var rect = seal.getBoundingClientRect();
    sparkle(rect.left + rect.width / 2, rect.top + rect.height / 2, 16, 150, true);
    window.setTimeout(function(){
      gate.classList.add("opened");
      body.classList.remove("locked");
      body.classList.add("entered");
      markSeen();
      seal.blur();
      gate.setAttribute("inert", "");
      window.scrollTo(0,0);
      setupReveals();
      startMusic();
    }, 500);
  }

  function openInvitation(){
    if (opened) return;
    opened = true;

    if (hasVideo && introVideo) {
      gate.classList.add("video-playing");
      try { introVideo.currentTime = 0; } catch (err) {}
      introVideo.muted = false;
      introVideo.volume = 1;
      introVideo.playbackRate = 2;
      var watchdog = window.setTimeout(function(){
        if (!introVideo.ended) { try { introVideo.pause(); } catch (err) {} burstAndOpen(); }
      }, 6000);
      introVideo.addEventListener("ended", function(){
        window.clearTimeout(watchdog);
        burstAndOpen();
      }, { once: true });
      var playPromise = introVideo.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(function(){
          window.clearTimeout(watchdog);
          introVideo.muted = true;
          introVideo.playbackRate = 2;
          introVideo.play().catch(function(){ burstAndOpen(); });
        });
      }
      return;
    }
    burstAndOpen();
  }
  function markSeen(){
    try { window.localStorage.setItem("eliana-intro-seen", "1"); } catch (e) {}
  }

  function skipIntro(){
    if (opened) return;
    opened = true;
    markSeen();
    if (introVideo){ try { introVideo.pause(); } catch (err) {} }
    gate.classList.add("opened");
    body.classList.remove("locked");
    body.classList.add("entered");
    gate.setAttribute("inert", "");
    window.scrollTo(0, 0);
    setupReveals();
    startMusic();
  }

  var gateSkip = document.getElementById("gateSkip");
  if (gateSkip) gateSkip.addEventListener("click", function(e){ e.stopPropagation(); skipIntro(); });

  seal.addEventListener("click", openInvitation);
  gate.addEventListener("click", function(e){
    if (e.target && e.target.closest && e.target.closest("#gateSkip")) return;
    if (hasVideo) openInvitation();
  });

  /* un toque en la invitación deja una pequeña lluvia de destellos */
  document.addEventListener("pointerdown", function(e){
    if (!opened || e.button > 0) return;
    sparkle(e.clientX, e.clientY, 5, 46, false);
  });
  gate.addEventListener("keydown", function(e){
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openInvitation(); }
  });

  /* ---------- música: Vals del Danubio Azul (J. Strauss II) ---------- */
  var bgMusic = document.getElementById("bgMusic");
  var music = document.getElementById("music");
  var musicLabel = document.getElementById("musicLabel");
  var playing = false;
  var MUSIC_VOLUME = 0.55;
  var musicFade = 0;

  function updateMusicUI(){
    music.setAttribute("aria-pressed", playing ? "true" : "false");
    music.setAttribute("aria-label", playing ? "Pausar música" : "Activar música");
    musicLabel.textContent = playing ? "Sonando" : "Música";
  }
  function fadeMusic(target, ms){
    if (!bgMusic) return;
    window.clearInterval(musicFade);
    var from = bgMusic.volume;
    var steps = Math.max(1, Math.round(ms / 50));
    var i = 0;
    musicFade = window.setInterval(function(){
      i++;
      var k = Math.min(1, i / steps);
      bgMusic.volume = Math.max(0, Math.min(1, from + (target - from) * k));
      if (k >= 1) window.clearInterval(musicFade);
    }, 50);
  }
  function startMusic(){
    if (!bgMusic || playing) return;
    bgMusic.volume = 0;
    var p = bgMusic.play();
    if (p && p.then){
      p.then(function(){
        playing = true;
        updateMusicUI();
        fadeMusic(MUSIC_VOLUME, 500);
      }).catch(function(){
        playing = false;
        updateMusicUI();
      });
    } else {
      playing = true;
      updateMusicUI();
      fadeMusic(MUSIC_VOLUME, 500);
    }
  }
  function stopMusic(){
    if (!bgMusic || !playing) return;
    playing = false;
    updateMusicUI();
    fadeMusic(0, 350);
    window.setTimeout(function(){
      if (!playing){ try { bgMusic.pause(); } catch (err) {} }
    }, 400);
  }
  music.addEventListener("click", function(){
    if (playing){ stopMusic(); } else { startMusic(); }
  });

  /* ---------- confirmación por correo ---------- */
  var RSVP_EMAIL = "sistemasakaunta@gmail.com";
  var rsvpForm = document.getElementById("rsvpForm");
  if (rsvpForm){
    var rsvpName = document.getElementById("rsvpName");
    var rsvpPhone = document.getElementById("rsvpPhone");
    var rsvpGuests = document.getElementById("rsvpGuests");
    var rsvpGuestsField = document.getElementById("rsvpGuestsField");
    var rsvpError = document.getElementById("rsvpError");
    var rsvpRadios = rsvpForm.querySelectorAll('input[name="asistencia"]');
    var isAttending = function(){
      for (var i = 0; i < rsvpRadios.length; i++){
        if (rsvpRadios[i].checked) return rsvpRadios[i].value === "yes";
      }
      return true;
    };
    var syncGuests = function(){
      if (rsvpGuestsField) rsvpGuestsField.hidden = !isAttending();
    };
    for (var r = 0; r < rsvpRadios.length; r++){
      rsvpRadios[r].addEventListener("change", syncGuests);
    }
    syncGuests();
    rsvpName.addEventListener("input", function(){
      if (rsvpName.value.trim().length >= 2) rsvpError.hidden = true;
    });
    var rsvpOk = document.getElementById("rsvpOk");
    rsvpForm.addEventListener("submit", function(e){
      e.preventDefault();
      var name = (rsvpName.value || "").replace(/\s+/g, " ").trim();
      if (name.length < 2){
        rsvpError.textContent = "Escribe tu nombre para continuar.";
        rsvpError.hidden = false;
        rsvpName.focus();
        return;
      }
      var phone = rsvpPhone ? (rsvpPhone.value || "").trim().replace(/\D/g, "") : "";
      if (!phone){
        rsvpError.textContent = "Escribe tu teléfono para continuar.";
        rsvpError.hidden = false;
        if (rsvpPhone) rsvpPhone.focus();
        return;
      }
      rsvpError.hidden = true;
      if (rsvpOk) rsvpOk.hidden = true;
      var submitBtn = rsvpForm.querySelector('button[type="submit"]');
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Guardando..."; }
      var attending = isAttending();
      var guests = attending ? (rsvpGuests ? rsvpGuests.value : "1 persona") : null;
      var asistencia = attending ? "Sí" : "No";
      var row = {
        nombre: name,
        telefono: phone,
        asistencia: asistencia,
        numero_personas: guests,
        mesa: "",
        created_at: new Date().toISOString().slice(0, 19).replace("T", " ")
      };
      if (!supabaseClient){
        rsvpError.textContent = "No se pudo conectar con la base de datos.";
        rsvpError.hidden = false;
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Confirmar asistencia"; }
        return;
      }
      supabaseClient.from("invitados").insert([row]).then(function(res){
        if (res.error){
          if (res.error.code === "23505") {
            rsvpError.textContent = "Ya registraste una confirmación con este teléfono.";
          } else {
            rsvpError.textContent = "No se pudo guardar. Intenta de nuevo.";
          }
          rsvpError.hidden = false;
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Confirmar asistencia"; }
          return;
        }
        rsvpForm.reset();
        syncGuests();
        if (rsvpOk) {
          rsvpOk.hidden = false;
          window.setTimeout(function(){ rsvpOk.hidden = true; }, 3000);
        }
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Confirmar asistencia"; }
      });
    });
  }

  /* ---------- búsqueda de mesa ---------- */
  var tablePhone = document.getElementById("tablePhone");
  var tableSearchBtn = document.getElementById("tableSearchBtn");
  var tableResult = document.getElementById("tableResult");
  function normalizePhone(value){ return (value || "").toString().replace(/\D/g, ""); }
  function showTableResult(){
    if (!tableResult || !tablePhone) return;
    var phone = normalizePhone(tablePhone.value);
    if (!phone){
      tableResult.hidden = false;
      tableResult.textContent = "Escribe tu número de teléfono.";
      return;
    }
    if (!supabaseClient){
      tableResult.hidden = false;
      tableResult.textContent = "No se pudo conectar con la base de datos.";
      return;
    }
    tableResult.hidden = false;
    tableResult.textContent = "Buscando...";
    supabaseClient.from("invitados").select("mesa").eq("telefono", phone).limit(1).then(function(res){
      if (res.error || !res.data || !res.data.length){
        tableResult.textContent = "No encontramos una mesa asignada para ese número.";
        return;
      }
      var mesa = (res.data[0].mesa || "").toString().trim();
      if (!mesa){
        tableResult.textContent = "Tu mesa aún no está asignada. Escríbenos por correo.";
        return;
      }
      supabaseClient.from("invitados").select("nombre").eq("mesa", mesa).then(function(res2){
        var names = [];
        if (res2.data){ for (var i = 0; i < res2.data.length; i++){ if (res2.data[i].nombre) names.push(res2.data[i].nombre); } }
        tableResult.innerHTML = "";
        tableResult.appendChild(document.createTextNode("Mesa "));
        var strong = document.createElement("b");
        strong.textContent = mesa;
        tableResult.appendChild(strong);
        if (names.length){ tableResult.appendChild(document.createTextNode(": " + names.join(", ") + ".")); }
        else { tableResult.appendChild(document.createTextNode(".")); }
      });
    });
  }
  if (tablePhone && tableSearchBtn){
    tableSearchBtn.addEventListener("click", showTableResult);
    tablePhone.addEventListener("keydown", function(e){
      if (e.key === "Enter"){ e.preventDefault(); showTableResult(); }
    });
    tablePhone.addEventListener("input", function(){
      tablePhone.value = tablePhone.value.replace(/[^0-9]/g, "");
    });
  }

  /* ---------- cuenta regresiva ---------- */
  var els = { d: document.getElementById("d"), h: document.getElementById("h"), m: document.getElementById("m"), s: document.getElementById("s") };
  function pad(n){ return n < 10 ? "0" + n : "" + n; }
  function tick(){
    var diff = Math.max(0, EVENT_DATE - Date.now());
    var d = Math.floor(diff / 86400000);
    var h = Math.floor(diff % 86400000 / 3600000);
    var m = Math.floor(diff % 3600000 / 60000);
    var s = Math.floor(diff % 60000 / 1000);
    els.d.textContent = pad(d); els.h.textContent = pad(h);
    els.m.textContent = pad(m); els.s.textContent = pad(s);
    if (els.s._last !== s) {
      els.s._last = s;
      els.s.classList.remove("tick");
      void els.s.offsetWidth;
      els.s.classList.add("tick");
    }
  }
  tick();
  window.setInterval(tick, 1000);

  /* ---------- revelado al hacer scroll ---------- */
  var observer;
  function setupReveals(){
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function(el){ el.classList.add("in"); });
      return;
    }
    observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function(el){ observer.observe(el); });
  }

  /* ---------- barra de progreso ---------- */
  var bar = document.getElementById("progress");
  function onScroll(){
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.min(100, window.scrollY / max * 100) : 0;
    bar.style.width = pct + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- saltar introducción si ya se vio ---------- */
  try {
    var params = new URLSearchParams(window.location.search);
    var forceIntro = params.get("intro") === "1";
    if (!forceIntro && window.localStorage.getItem("eliana-intro-seen") === "1") {
      window.setTimeout(skipIntro, 80);
    }
  } catch (e) {}
})();
