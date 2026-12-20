(function(){
  "use strict";

  /* Fecha del evento: 30 de enero de 2027, 6:00 p. m., hora de Colombia. */
  var EVENT_DATE = new Date("2027-01-30T18:00:00-05:00").getTime();
  var $ = function(id){ return document.getElementById(id); };

  /* ---------- Supabase ---------- */
  var SUPABASE_URL = "https://ormeefyxvgkefvefgsob.supabase.co";
  var SUPABASE_ANON_KEY = "sb_publishable_0yKJVIf1-MBSyboiEhn6sQ_7c-QnJd2";
  var supabaseClient = null;
  if (window.supabase && SUPABASE_URL && SUPABASE_ANON_KEY) {
    try { supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY); } catch (e) { supabaseClient = null; }
  }

  /* ---------- música de ambiente ---------- */
  var bgMusic = $("bgMusic");
  var music = $("music");
  var musicLabel = $("musicLabel");
  var playing = false;
  var MUSIC_VOLUME = 0.55;
  var musicFade = 0;

  function updateMusicUI(){
    if (!music || !musicLabel) return;
    music.setAttribute("aria-pressed", playing ? "true" : "false");
    music.setAttribute("aria-label", playing ? "Pausar música" : "Activar música de ambiente");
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
  if (music){
    music.addEventListener("click", function(){
      if (playing){ stopMusic(); } else { startMusic(); }
    });
  }

  /* ---------- portada: abrir y volver al sobre ---------- */
  var cover = $("cover");
  var invitation = $("invitation");
  var openBtn = $("open");
  var resetBtn = $("reset");
  var opened = false;
  var handoffTimer = 0;
  var leaveTimer = 0;
  var revealTimer = 0;

  /* ---------- aparición progresiva al desplazarse ---------- */
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealItems = [];
  function setupReveal(){
    if (!invitation) return;
    if (!revealItems.length){
      var nodes = invitation.querySelectorAll("section > *, .hero > *, footer > *");
      for (var i = 0; i < nodes.length; i++){
        var el = nodes[i];
        if (el.classList.contains("satin") || el.classList.contains("sparkles") || el.classList.contains("flowers") || el.classList.contains("silk") || el.hidden) continue;
        if (el.id === "main-title"){
          var nameArt = el.querySelector(".name-art");
          if (nameArt) el = nameArt;
        }
        revealItems.push(el);
      }
    }
    if (reduceMotion || !("IntersectionObserver" in window)){
      for (var j = 0; j < revealItems.length; j++) revealItems[j].classList.add("reveal", "in");
      return;
    }
    var observer = new IntersectionObserver(function(entries){
      for (var k = 0; k < entries.length; k++){
        if (!entries[k].isIntersecting) continue;
        entries[k].target.classList.add("in");
        observer.unobserve(entries[k].target);
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    for (var m = 0; m < revealItems.length; m++){
      var item = revealItems[m];
      item.classList.add("reveal");
      item.style.transitionDelay = ((m % 4) * 70) + "ms";
      observer.observe(item);
    }
  }
  function clearReveal(){
    for (var i = 0; i < revealItems.length; i++){
      revealItems[i].classList.remove("reveal", "in");
      revealItems[i].style.transitionDelay = "";
    }
  }

  function openInvitation(){
    if (opened) return;
    opened = true;
    if (openBtn) openBtn.disabled = true;
    if (cover) cover.classList.add("opening");
    startMusic();
    function showInvitation(){
      if (cover){
        cover.hidden = true;
        cover.classList.remove("leaving");
      }
      if (invitation) invitation.hidden = false;
      document.body.classList.remove("locked");
      document.body.classList.add("entered");
      window.scrollTo(0, 0);
      var title = $("main-title");
      if (title){
        title.setAttribute("tabindex", "-1");
        title.focus({ preventScroll: true });
      }
      onScroll();
      if (reduceMotion){
        setupReveal();
      } else {
        revealTimer = window.setTimeout(setupReveal, 350);
      }
    }
    handoffTimer = window.setTimeout(function(){
      if (cover && !reduceMotion){
        cover.classList.add("leaving");
        leaveTimer = window.setTimeout(showInvitation, 650);
      } else {
        showInvitation();
      }
    }, reduceMotion ? 1400 : 2400);
  }
  function resetInvitation(){
    opened = false;
    window.clearTimeout(handoffTimer);
    window.clearTimeout(leaveTimer);
    window.clearTimeout(revealTimer);
    clearReveal();
    if (invitation) invitation.hidden = true;
    if (cover){
      cover.hidden = false;
      cover.classList.remove("opening", "leaving");
    }
    if (openBtn) openBtn.disabled = false;
    document.body.classList.remove("entered");
    document.body.classList.add("locked");
    window.scrollTo(0, 0);
    stopMusic();
    if (openBtn) openBtn.focus({ preventScroll: true });
  }
  if (openBtn) openBtn.addEventListener("click", openInvitation);
  if (resetBtn) resetBtn.addEventListener("click", resetInvitation);

  /* ---------- calendario de enero de 2027 ---------- */
  var calendar = $("calendar");
  if (calendar){
    var weeks = ["L", "M", "M", "J", "V", "S", "D"];
    for (var w = 0; w < weeks.length; w++){
      var we = document.createElement("span");
      we.className = "week";
      we.textContent = weeks[w];
      calendar.append(we);
    }
    for (var b = 0; b < 4; b++) calendar.append(document.createElement("span"));
    for (var day = 1; day <= 31; day++){
      var de = document.createElement("span");
      de.textContent = day;
      if (day === 30){
        de.className = "chosen";
        de.setAttribute("aria-label", "Sábado 30 de enero, celebración");
      }
      calendar.append(de);
    }
  }

  /* ---------- cuenta regresiva ---------- */
  var countEls = { days: $("days"), hours: $("hours"), minutes: $("minutes"), seconds: $("seconds") };
  var timerCaption = $("timer-caption");
  function tick(){
    if (!countEls.days) return;
    var s = Math.max(0, Math.floor((EVENT_DATE - Date.now()) / 1000));
    var vals = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
    var keys = ["days", "hours", "minutes", "seconds"];
    for (var i = 0; i < keys.length; i++){
      countEls[keys[i]].textContent = String(vals[i]).padStart(2, "0");
    }
    if (s === 0 && timerCaption) timerCaption.textContent = "¡Llegó el gran día!";
  }
  tick();
  window.setInterval(tick, 1000);

  /* ---------- confirmación en Supabase ---------- */
  var rsvpForm = $("rsvpForm");
  if (rsvpForm){
    var rsvpName = $("rsvpName");
    var rsvpPhone = $("rsvpPhone");
    var rsvpGuests = $("rsvpGuests");
    var rsvpGuestsField = $("rsvpGuestsField");
    var rsvpError = $("rsvpError");
    var rsvpOk = $("rsvpOk");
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

  /* ---------- búsqueda de mesa por teléfono ---------- */
  var tablePhone = $("tablePhone");
  var tableSearchBtn = $("tableSearchBtn");
  var tableResult = $("tableResult");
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
    supabaseClient.from("invitados").select("mesa,nombre").eq("telefono", phone).limit(1).then(function(res){
      if (res.error || !res.data || !res.data.length){
        tableResult.textContent = "No encontramos una mesa asignada para ese número.";
        return;
      }
      var mesa = (res.data[0].mesa || "").toString().trim();
      if (!mesa){
        tableResult.textContent = "Tu mesa aún no está asignada. Escríbenos por WhatsApp.";
        return;
      }
      var nombre = (res.data[0].nombre || "").toString().trim();
      tableResult.innerHTML = "";
      tableResult.appendChild(document.createTextNode("Mesa Asignada N°"));
      var strong = document.createElement("b");
      strong.textContent = mesa;
      tableResult.appendChild(strong);
      if (nombre) tableResult.appendChild(document.createTextNode(": " + nombre));
      tableResult.appendChild(document.createTextNode("."));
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

  /* ---------- barra de progreso ---------- */
  var bar = $("progress");
  function onScroll(){
    if (!bar) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.min(100, window.scrollY / max * 100) : 0;
    bar.style.width = pct + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
})();
