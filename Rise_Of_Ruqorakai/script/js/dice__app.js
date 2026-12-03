"use strict";
/* Standalone 3D dice presentation; colors apply across every polyhedral size.
   No RPG rules, scores, modifiers, character sheets or game-system integration. */
(function () {
  var TYPES = ["d4", "d6", "d8", "d10", "d12", "d20", "d100"];
  var DESIGNS = [
    {"slug": "wyrmfang", "name": "Wyrmfang"},
    {"slug": "ironkeep", "name": "Ironkeep"},
    {"slug": "moonspire", "name": "Moonspire"},
    {"slug": "starveil", "name": "Starveil"},
    {"slug": "kingshroud", "name": "Kingshroud"},
    {"slug": "dragonheart", "name": "Dragonheart"},
    {"slug": "fateweaver", "name": "Fateweaver"},
    {"slug": "aetherglow", "name": "Aetherglow"},
    {"slug": "relicforged", "name": "Relicforged"},
    {"slug": "beasthide", "name": "Beasthide"},
    {"slug": "velistras-veil", "name": "Velistra’s Veil"},
    {"slug": "astraveil", "name": "Astraveil Testament"},
    {"slug": "clockspire-oath", "name": "Clockspire Oath"},
    {"slug": "pyrefall-heart", "name": "Pyrefall Heart"},
    {"slug": "thalasyrs-wake", "name": "Thalasyr’s Wake"},
    {"slug": "silvanth-hollow", "name": "Silvanth Hollow"},
    {"slug": "karagorn-stone", "name": "Karagorn Oathstone"},
    {"slug": "faeribbon-reverie", "name": "Faeribbon Reverie"},
    {"slug": "solstice-alchemy", "name": "Solstice Alchemy"},
    {"slug": "mangowisp-grove", "name": "Mangowisp Grove"}
  ];
  var MIXED = [
    "wyrmfang", "ironkeep", "moonspire", "starveil",
    "kingshroud", "dragonheart", "fateweaver", "fateweaver"
  ];
  var ROLL_AUDIO = "../audio/dice/dice-roll.mp3";

  var stage = document.getElementById("stage");
  var dieButtons = Array.prototype.slice.call(document.querySelectorAll("[data-die]"));
  var designInput = document.getElementById("design");
  var swatch = document.getElementById("set-swatch");
  var setTitle = document.getElementById("set-title");
  var selection = document.getElementById("selection");
  var message = document.getElementById("message");
  var rollButton = document.getElementById("roll");
  var selectedType = "all", busy = false, queued = false, box = null, forcedFace = null, forcedFaces = null;
  var skins = Object.create(null);

  function palette(design) {
    var node = document.createElement("div");
    node.className = "palette";
    node.setAttribute("data-design", design.slug);
    document.body.appendChild(node);
    var computed = getComputedStyle(node);
    function value(key) { return computed.getPropertyValue("--die-" + key).trim(); }
    var theme = {
      slug: design.slug,
      name: design.name,
      description: "Distinct matte fantasy dice finish",
      base: value("base"), base2: value("base2"), ink: value("ink"),
      edge: value("edge"), glow: value("glow"), finish: value("finish"),
      accent: value("accent"), accent2: value("accent2"), pattern: value("pattern")
    };
    node.remove();
    return theme;
  }

  DESIGNS.forEach(function (design) {
    skins[design.slug] = palette(design);
    var option = document.createElement("option");
    option.value = design.slug;
    option.textContent = design.name;
    designInput.appendChild(option);
  });
  designInput.value = DESIGNS[0].slug;

  function currentDesign() {
    return DESIGNS.find(function (d) { return d.slug === designInput.value; }) || null;
  }

  function refreshLabels() {
    var design = currentDesign();
    var label = design ? design.name : "Wanderer's Mixed Reliquary";
    setTitle.textContent = design ? design.name : "Wanderer’s Mixed Reliquary";
    selection.textContent = (selectedType === "all" ? "Full seven-die set" : label + " " + selectedType) +
      (selectedType === "d100" ? " · percentile pair" : "");
    dieButtons.forEach(function (button) {
      var type = button.dataset.die;
      var active = type === selectedType;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
      button.title = type === "all" ? (label + " · all seven die sizes") : (label + " " + type);
      button.setAttribute("aria-label", button.title);
    });
    if (design) {
      var skin = skins[design.slug];
      swatch.style.background = "conic-gradient(from 35deg," + (skin.accent2 || skin.base2) + "," + skin.base2 + "," + skin.base + "," + (skin.accent || skin.edge) + "," + (skin.accent2 || skin.base2) + ")";
      swatch.style.borderColor = skin.edge;
      swatch.style.boxShadow = "0 0 0 1px " + skin.glow;
    } else {
      swatch.style.background = "conic-gradient(#9acd32,#d8a600,#142b6f,#e1341e,#ff1493,#b57edc,#00eaff,#9acd32)";
      swatch.style.borderColor = "#999";
      swatch.style.boxShadow = "none";
    }
  }

  // Exactly one packaged roll cue. No alternative recordings or sound selector.
  function soundPool(silent) {
    return silent ? [] : [{url: ROLL_AUDIO}];
  }

  function currentTypes() {
    if (selectedType === "all") return TYPES.concat("d10");
    if (selectedType === "d100") return ["d100", "d10"];
    return [selectedType];
  }

  function currentSkins(types) {
    if (designInput.value !== "mixed") {
      return types.map(function () { return skins[designInput.value]; });
    }
    if (selectedType === "all") return MIXED.map(function (slug) { return skins[slug]; });
    if (selectedType === "d100") return [skins["fateweaver"], skins["fateweaver"]];
    return [skins[MIXED[TYPES.indexOf(selectedType)]]];
  }

  function finish() {
    busy = false;
    rollButton.disabled = false;
    message.textContent = "";
    if (queued) {
      queued = false;
      // Wait until the source animation clears its rolling flag before launching the new appearance.
      setTimeout(function () { roll(false); }, 20);
    }
  }

  function roll(silent, face) {
    if (face !== undefined && face !== null) forcedFace = face;
    refreshLabels();
    if (!box) return;
    if (busy || box.rolling) { queued = true; return; }
    var types = forcedFaces && selectedType === "d6" ? forcedFaces.map(function(){return "d6";}) : currentTypes();
    var styles = currentSkins(types);
    // Source 3D renderer draws face textures from the CSS of the selected design.
    DICE.set_theme_pool(styles);
    if (typeof DICE.set_theme_sequence === "function") DICE.set_theme_sequence(styles);
    DICE.set_sound_pool(soundPool(silent));
    box.setDice(types.map(function (type) { return "1" + type; }).join("+"));
    busy = true;
    rollButton.disabled = true;
    try {
      box.start_throw(function () { var values = forcedFaces || (Number.isInteger(forcedFace) ? [forcedFace] : null); forcedFace = null;forcedFaces = null; return selectedType === "d6" && values ? values : null; }, finish);
    } catch (error) {
      finish();
      message.textContent = "3D animation unavailable: " + String(error.message || error);
    }
  }

  function selectType(type) {
    if (TYPES.indexOf(type) < 0 && type !== "all") return;
    selectedType = type;
    refreshLabels();
  }

  if (!window.DICE || !window.THREE || !window.CANNON || !window.$t) {
    message.textContent = "A local 3D renderer file is missing.";
    rollButton.disabled = true;
    return;
  }
  try {
    box = new DICE.dice_box(stage);
  } catch (error) {
    message.textContent = "WebGL is required to display the 3D dice.";
    rollButton.disabled = true;
    return;
  }

  dieButtons.forEach(function (button) {
    button.addEventListener("click", function () { selectType(button.dataset.die); roll(false); });
  });
  rollButton.addEventListener("click", function () { roll(false); });
  designInput.addEventListener("change", function () { refreshLabels();window.parent.postMessage({channel:'rr-dice-v1',event:'selected',slug:designInput.value},'*'); roll(false); });
  // Existing source renderer handles dragging and physical tumbles.
  box.bind_swipe(stage, function () { return null; }, finish);
  if (window.ResizeObserver) {
    new ResizeObserver(function () { try { if (box && !busy) box.reinit(stage); } catch (_) {} }).observe(stage);
  } else {
    window.addEventListener("resize", function () { if (box && !busy) box.reinit(stage); });
  }
  window.addEventListener("keydown", function (event) {
    if (event.target && ["SELECT", "BUTTON", "INPUT"].indexOf(event.target.tagName) !== -1) return;
    if (event.code === "Space" || event.code === "Enter") { event.preventDefault(); roll(false); }
  });
  window.StandaloneDice = {
    roll: function (type) { if (type) selectType(type); roll(false); },
    rollCurrent: function (current) { if(!Number.isInteger(current)||current < -2||current>2)return false;selectType("d6");roll(false,current+3);return true; },
    rollCurrents: function (currents) { if(!Array.isArray(currents)||currents.length<1||currents.length>4||!currents.every(function(v){return Number.isInteger(v)&&v>=-2&&v<=2;}))return false;selectType("d6");forcedFaces=currents.map(function(v){return v+3;});roll(false);return true; },
    preview: function () {roll(true);},
    setEquipped: function (slug) {if (slug === "mixed" || DESIGNS.some(function(d){return d.slug===slug;})){designInput.value=slug;refreshLabels();return true;}return false;},
    setDesign: function (name) {
      var design = DESIGNS.find(function (d) { return d.slug === name || d.name.toLowerCase() === String(name).toLowerCase(); });
      if (name === "mixed" || design) { designInput.value = design ? design.slug : "mixed"; refreshLabels(); roll(false); }
    },
    getAvailableSets: function () {
      return DESIGNS.map(function (d) { return { name: d.name, dice: TYPES.slice() }; });
    }
  };
  window.addEventListener('message',function(e){
    if(e.source!==window.parent || !e.data || e.data.channel!=='rr-dice-v1')return;
    var d=e.data;
    if(d.command==='equip'){window.StandaloneDice.setEquipped(d.slug);}
    if(d.command==='rollCurrent' && Number.isInteger(d.current) && d.current>=-2 && d.current<=2){window.StandaloneDice.setEquipped(d.slug);window.StandaloneDice.rollCurrent(d.current);}
    if(d.command==='rollCurrents' && Array.isArray(d.currents)){window.StandaloneDice.setEquipped(d.slug);window.StandaloneDice.rollCurrents(d.currents);}
    if(d.command==='rollFree'){window.StandaloneDice.setEquipped(d.slug);window.StandaloneDice.roll(d.size||'all');}
  });
  window.parent.postMessage({channel:'rr-dice-v1',event:'ready'},'*');
  refreshLabels();
  requestAnimationFrame(function () { roll(true); });
}());
