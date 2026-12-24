(function () {
  const GAMES = [
    {
      id: 1,
      title: "AetherDrift: Skyward Bastion",
      category: "action",
      catLabel: "Action & Skeletal RPG",
      year: "2026 • v2.4 Live",
      img: "assets/games/game-01.jpg",
      fps: "60 FPS • 14 DC",
      summary: "2.5D bullet-heaven action RPG set on fractured sky-ruins. Players weave radial spellblade combos against 600+ simultaneous shadow wyrms on mobile touchscreens.",
      painPoint: "WASM SIMD Swarm Collision + GPU Vertex-Texture Skinning: Eliminates JavaScript GC frame spikes when animating 600+ deformed monster meshes simultaneously.",
      metrics: { fps: "60.0 FPS", drawCalls: "14 Batched", vram: "128 MB", boot: "1.8 MB (1.9s)" },
      archNotes: "Uses a zero-allocation ring buffer in WebAssembly linear memory paired with a 4-channel RGBA16F bone-transform vertex texture so all swarm rigs update in a single instanced WebGL2/WebGPU draw pass."
    },
    {
      id: 2,
      title: "ChronoRail: Neon Shogunate",
      category: "action",
      catLabel: "Action & Skeletal RPG",
      year: "2026 • v1.9 Live",
      img: "assets/games/game-02.jpg",
      fps: "60 FPS • 0.4ms Pose",
      summary: "High-speed cyberpunk side-scrolling katana slasher aboard a 420 km/h Neo-Kyoto maglev express, featuring frame-accurate parry windows and motion-trail overdrive.",
      painPoint: "Dual-Quaternion GPU Mesh Deformation & Ping-Pong Trail FBOs: Solves 64-bone character IK + ghost after-images in 0.4ms without cloning sprite geometry.",
      metrics: { fps: "60.0 FPS", drawCalls: "16 Batched", vram: "118 MB", boot: "1.6 MB (1.8s)" },
      archNotes: "Pre-compiles uber-shader permutations during the splash screen via KHR_parallel_shader_compile to eliminate first-slash shader compilation freeze on mobile GPUs."
    },
    {
      id: 3,
      title: "SunCoast Harbor Tycoon",
      category: "sim",
      catLabel: "Simulation & Puzzle",
      year: "2025 • v3.2 Live",
      img: "assets/games/game-03.jpg",
      fps: "112 MB VRAM • ASTC",
      summary: "Isometric coastal port and maritime trade fleet simulation inspired by Florida and Caribbean shipping lanes, supporting sprawling 400-building player harbors.",
      painPoint: "KTX2 / Basis Universal Hardware ASTC4x4 Transcoding: Cuts texture VRAM by 74% to prevent iOS Safari WKWebView Jetsam tab reloads on 3GB/4GB iPhones.",
      metrics: { fps: "60.0 FPS", drawCalls: "19 Batched", vram: "112 MB", boot: "1.9 MB (2.1s)" },
      archNotes: "Streams mipmapped KTX2 mega-atlases via a Web Worker transcoder directly to compressed GPU memory, bypassing uncompressed CanvasImageSource RGBA8 staging."
    },
    {
      id: 4,
      title: "StarForge: Orbital Siege",
      category: "strategy",
      catLabel: "Strategy & Card",
      year: "2026 • v1.5 Live",
      img: "assets/games/game-04.jpg",
      fps: "<35 KB/m Lockstep",
      summary: "Turn-based and asynchronous competitive hex-grid mecha tactics game featuring destructible orbital cover, artillery ballistic arcs, and instant replay scrubbing.",
      painPoint: "Deterministic Fixed-Point WASM Solver: Guarantees bit-identical cross-architecture simulation across ARM64 iOS, Android, and x86 desktop browsers.",
      metrics: { fps: "60.0 FPS", drawCalls: "12 Batched", vram: "96 MB", boot: "1.5 MB (1.6s)" },
      archNotes: "Replaces IEEE-754 floating-point drift with Q16.16 fixed-point ballistic math in Rust/WASM, enabling 4-minute PvP match replays stored in just 18 KB."
    },
    {
      id: 5,
      title: "Coralia: Reef Alchemist",
      category: "sim",
      catLabel: "Simulation & Puzzle",
      year: "2025 • v4.1 Live",
      img: "assets/games/game-05.jpg",
      fps: "1.4 MB Cold Boot",
      summary: "Bioluminescent match-3 alchemy RPG blending chain-lightning gem cascades with animated deep-sea boss encounters designed for instant mobile social play.",
      painPoint: "Sub-1.5MB Progressive Boot Bundle & IndexedDB Asset Cache: Achieves 1.7s Time-to-Interactive on 4G mobile networks, reducing loading bounce by 41%.",
      metrics: { fps: "60.0 FPS", drawCalls: "11 Batched", vram: "84 MB", boot: "1.4 MB (1.7s)" },
      archNotes: "Packs Stage 1-5 sprites and SDF UI chrome into a single Brotli-compressed 1.4 MB bootstrap chunk while background-streaming boss audio stems."
    },
    {
      id: 6,
      title: "Velocity Apex: Drift Circuit",
      category: "arcade",
      catLabel: "Arcade & Physics",
      year: "2026 • v2.0 Live",
      img: "assets/games/game-06.jpg",
      fps: "Adaptive DPR • 60Hz",
      summary: "Sunset coastal arcade street racer featuring responsive thumb-drift physics, slipstream nitro boosts, and stylized forward-lit metallic vehicle shaders.",
      painPoint: "Closed-Loop Thermal & Dynamic DPR Scaler: Dynamically modulates render scale (0.78x–1.0x) to prevent mobile SoC thermal throttling over 25-minute sessions.",
      metrics: { fps: "60.0 FPS", drawCalls: "22 Batched", vram: "136 MB", boot: "2.0 MB (2.1s)" },
      archNotes: "Monitors rolling 95th-percentile GPU frame times via EXT_disjoint_timer_query_webgl2, scaling half-res bloom buffers smoothly before frame drops occur."
    },
    {
      id: 7,
      title: "Emberveil: Card & Crown",
      category: "strategy",
      catLabel: "Strategy & Card",
      year: "2025 • v2.7 Live",
      img: "assets/games/game-07.jpg",
      fps: "Single-Pass UI+Scene",
      summary: "Three-lane animated fantasy deckbuilder where holographic foil spell cards transform seamlessly into skeletal-animated battlefield champions on release.",
      painPoint: "Unified SDF Text & Procedural Foil Uber-Shader: Eliminates DOM/Canvas interleaving thrash by rendering crisp multi-size card typography inside one GPU pass.",
      metrics: { fps: "60.0 FPS", drawCalls: "15 Batched", vram: "104 MB", boot: "1.7 MB (1.8s)" },
      archNotes: "Multi-channel Signed Distance Field (MSDF) font atlases keep card descriptions razor-sharp at arbitrary zoom/tilt angles without re-rasterizing 2D text canvases."
    },
    {
      id: 8,
      title: "Bastion Zero: TD Protocol",
      category: "strategy",
      catLabel: "Strategy & Card",
      year: "2026 • v1.8 Live",
      img: "assets/games/game-08.jpg",
      fps: "1,000+ Projectiles",
      summary: "Isometric sci-fi circuit tower defense with modular cryo, railgun, and chaining Tesla turrets fending off 25 waves of armored swarm crawlers at 2x/4x speed.",
      painPoint: "Off-Main-Thread Worker Spatial Hash Grid: Offloads 1,000+ projectile raycasts and turret target-acquisition loops off the UI render thread.",
      metrics: { fps: "60.0 FPS", drawCalls: "13 Batched", vram: "92 MB", boot: "1.5 MB (1.7s)" },
      archNotes: "Double-buffered Float32Array transform slabs sync turret angles and beam endpoints between the simulation Worker and WebGL2 instanced renderer."
    },
    {
      id: 9,
      title: "Mythos Chef: Midnight Bistro",
      category: "sim",
      catLabel: "Simulation & Puzzle",
      year: "2025 • v2.2 Live",
      img: "assets/games/game-09.jpg",
      fps: "WebAudio Worklet",
      summary: "Chaotic co-op fantasy night-market cooking game with sizzling wok stations, multi-recipe order queues, and low-latency dual-touch gesture controls.",
      painPoint: "Lock-Free WebAudio Worklet Mixer & iOS Silent-Switch Recovery: Solves mobile browser audio unlock delays and multi-sfx polyphony distortion.",
      metrics: { fps: "60.0 FPS", drawCalls: "17 Batched", vram: "98 MB", boot: "1.6 MB (1.8s)" },
      archNotes: "Custom C++/WASM DSP mixer running inside AudioWorkletGlobalScope mixes 24 concurrent positional kitchen SFX stems with <8ms touch-to-audio latency."
    },
    {
      id: 10,
      title: "Verdant Echoes: Spirit Grove",
      category: "action",
      catLabel: "Action & Skeletal RPG",
      year: "2026 • v1.3 Live",
      img: "assets/games/game-10.jpg",
      fps: "2D Raycasted Light",
      summary: "Atmospheric hand-painted 2D metroidvania platformer through bioluminescent forest caverns, combining wall-jump archery with dynamic spirit-lantern shadows.",
      painPoint: "1D Polar Shadow-Map & Normal-Mapped Sprite Pipeline: Delivers real-time volumetric 2D point lighting on mobile GPUs under a 1.8ms fragment budget.",
      metrics: { fps: "60.0 FPS", drawCalls: "18 Batched", vram: "124 MB", boot: "1.9 MB (2.0s)" },
      archNotes: "Packs diffuse + tangent-space normal maps into dual-plane KTX2 atlases so hand-drawn foliage reacts dynamically to moving arrow projectiles."
    },
    {
      id: 11,
      title: "Ironclad Squadron: 194X",
      category: "arcade",
      catLabel: "Arcade & Physics",
      year: "2025 • v3.0 Live",
      img: "assets/games/game-11.jpg",
      fps: "0.0 KB/f GC • 4K Bullets",
      summary: "Widescreen bullet-hell arcade aerial shooter featuring multi-phase sky-dreadnought bosses, geometric Danmaku patterns, and live cabinet telemetry bezels.",
      painPoint: "Zero-GC Struct-of-Arrays Bullet Pool: Sustains 4,120 active glowing projectiles at locked 60 FPS with literally 0.0 KB per-frame JS heap allocation.",
      metrics: { fps: "60.0 FPS", drawCalls: "9 Batched", vram: "78 MB", boot: "1.3 MB (1.5s)" },
      archNotes: "Pre-allocates contiguous typed-array pools (x, y, vx, vy, radius, spriteId) uploaded via gl.bufferSubData each frame with grazed-hitbox sub-stepping."
    },
    {
      id: 12,
      title: "AstroMiner: Deep Core",
      category: "arcade",
      catLabel: "Arcade & Physics",
      year: "2026 • v1.6 Live",
      img: "assets/games/game-12.jpg",
      fps: "Cellular Terrain GPU",
      summary: "Subterranean spider-mech mining and physics exploration game with destructible ore strata, grappling-hook momentum, and dynamic headlamp cave occlusion.",
      painPoint: "Dirty-Rect Bitmask Terrain Chunks & IndexedDB Delta Saves: Streams 2,000m deep destructible worlds while keeping mobile save writes under 4ms.",
      metrics: { fps: "60.0 FPS", drawCalls: "15 Batched", vram: "108 MB", boot: "1.6 MB (1.8s)" },
      archNotes: "Encodes mined subterranean tiles via run-length compressed bitfields and rebuilds greedy-meshed collision contours incrementally only on modified 32x32 chunks."
    }
  ];

  const ENGINE_TABS = [
    {
      num: "Subsystem 01 • Animation R&D",
      title: "GPU Dual-Quaternion 2.5D Skeletal Skinning",
      sub: "600+ deformed characters @ 60 FPS with zero JS GC stalls",
      desc: "Traditional HTML5 engines compute 2D/2.5D Spine & DragonBones vertex deformations on the JavaScript main thread, saturating mobile CPUs at ~65 characters. LuminaCore moves bone-hierarchy blending into WASM SIMD and samples Dual-Quaternion pose textures directly inside the vertex shader.",
      b1Label: "JS Main-Thread CPU Pose Time (500 Rigs)",
      b1Old: "Standard Web Engine: 14.8 ms (Frame Drop)",
      b1New: "LuminaCore WASM+GPU: 0.45 ms (32x Faster)",
      b1Pct: 12,
      b2Label: "Sustained Animated Entities @ 60 FPS (Mid-Tier Mobile)",
      b2Old: "Standard JS Bone Loop: ~70 Entities",
      b2New: "LuminaCore Instanced Skinning: 640+ Entities",
      b2Pct: 92
    },
    {
      num: "Subsystem 02 • Memory & Stability",
      title: "KTX2 / ASTC Hardware VRAM & iOS Jetsam Guard",
      sub: "74% lower GPU memory footprint on iOS WKWebView & Android",
      desc: "Decoding PNG/WebP sprites into RGBA8 textures consumes 4 bytes per pixel in VRAM, triggering abrupt iOS Safari WKWebView 'Jetsam' tab reloads around 280–320 MB. Our asset pipeline compiles multi-resolution KTX2 Basis Universal containers transcoded in Web Workers directly into native ASTC_4x4 (iOS/Android) and BC7 (Desktop).",
      b1Label: "4K Sprite Atlas VRAM Footprint",
      b1Old: "Decoded RGBA8 PNG: 67.1 MB per atlas",
      b1New: "LuminaCore ASTC 4x4 KTX2: 16.8 MB (-75%)",
      b1Pct: 25,
      b2Label: "30-Minute Session Crash-Free Rate (iOS Safari)",
      b2Old: "Uncompressed WebGL Heap: 91.4%",
      b2New: "LuminaCore Memory Budget Guard: 99.86%",
      b2Pct: 99
    },
    {
      num: "Subsystem 03 • Render Pipeline",
      title: "Multi-Atlas Uber-Batching & Async Shader Warmup",
      sub: "Sub-20 draw calls per frame & zero first-hit VFX freeze",
      desc: "Mobile tile-based GPUs suffer severe driver overhead above 80–100 state-switching draw calls, and synchronous GLSL compilation causes 120ms freezes when new boss VFX spawn. LuminaCore binds 8 texture units simultaneously in an instanced uber-shader and pre-warms shader variants asynchronously via KHR_parallel_shader_compile.",
      b1Label: "Average Draw Calls per Combat Frame",
      b1Old: "Naive Sprite/UI Layering: 185 Draw Calls",
      b1New: "LuminaCore Multi-Atlas + MSDF UI: 14 Draw Calls",
      b1Pct: 14,
      b2Label: "First-VFX Shader Compile Hitch",
      b2Old: "On-Demand Compilation: 118 ms Freeze",
      b2New: "Async Parallel Pre-Warm: 0.0 ms Hitch",
      b2Pct: 96
    },
    {
      num: "Subsystem 04 • Network & Audio",
      title: "Sub-2s 4G Progressive Boot & WebAudio Worklet",
      sub: "<1.8 MB initial payload + lock-free 8ms positional audio",
      desc: "Every extra second of HTML5 loading loses 12–18% of mobile web players. LuminaCore splits builds into a <1.8 MB executable + Stage-1 DAG bundle while streaming later chapters into IndexedDB. Audio runs in a dedicated WASM AudioWorklet with automatic iOS touch-unlock and background-tab resume.",
      b1Label: "4G Mobile Cold-Start Time-to-Interactive (TTI)",
      b1Old: "Monolithic HTML5 Bundle (18 MB): 9.4 sec",
      b1New: "LuminaCore DAG Bootstrap (1.6 MB): 1.8 sec",
      b1Pct: 19,
      b2Label: "Touch-to-Audio SFX Latency on Mobile Safari",
      b2Old: "HTMLAudioElement Pool: 68 ms",
      b2New: "LuminaCore AudioWorklet Mixer: 7.5 ms",
      b2Pct: 91
    }
  ];

  const OFFICES = [
    {
      zone: "Zone 01 • Main Studio Floor",
      title: "38-Seat Engine & Game Production Floor",
      desc: "Open collaborative engineering bays in Orlando's Research Parkway corridor where engine architects, technical animators, and gameplay programmers iterate side-by-side on dual-monitor dev kits.",
      img: "assets/office/office-01-production-floor.jpg"
    },
    {
      zone: "Zone 02 • Systems & Render Graph Pod",
      title: "Architecture Pod & Render-Graph Whiteboard Wall",
      desc: "Dedicated systems engineering pod equipped with a full-wall architecture whiteboard for WebGPU pass scheduling, memory budget reviews, and ECS data-layout design.",
      img: "assets/office/office-02-systems-whiteboard.jpg"
    },
    {
      zone: "Zone 03 • Technical Art & Rigging",
      title: "2.5D Skeletal Animation & Shader Authoring Bay",
      desc: "Color-calibrated ultrawide rigging workstation where our technical art team authors deform meshes, normal-mapped sprite sheets, and real-time procedural VFX shaders.",
      img: "assets/office/office-03-animation-rigging-bay.jpg"
    },
    {
      zone: "Zone 04 • Mobile Profiling War Room",
      title: "Frame-Budget & Multi-Device Profiling Table",
      desc: "Hands-on sprint bench where engineers profile live GPU trace captures across iOS Safari WKWebView, Android Chrome, and low-memory mobile test devices.",
      img: "assets/office/office-04-engine-sprint-table.jpg"
    },
    {
      zone: "Zone 05 • Reception & Playtest Suite",
      title: "Studio Entrance & Glass Playtest Conference Room",
      desc: "Sunlit reception foyer leading into our glass-walled weekly build critique room for milestone playtests, partner demos, and cross-discipline sprint reviews.",
      img: "assets/office/office-05-playtest-conference.jpg"
    },
    {
      zone: "Zone 06 • Cross-Discipline Pods",
      title: "Gameplay Design & Audio Integration Pods",
      desc: "Flexible ergonomic breakout bays with acoustic lounge seating at the rear for level-design tuning, combat feel reviews, and WebAudio mix checks.",
      img: "assets/office/office-06-collab-pods.jpg"
    }
  ];

  let activeCategory = "all";
  let searchQuery = "";
  let currentModalGameIdx = 0;

  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(function () {
      t.classList.remove("show");
    }, 2600);
  }

  function copyText(val, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(function () {
        showToast("Copied " + label + ": " + val);
      }).catch(function () {
        fallbackCopy(val, label);
      });
    } else {
      fallbackCopy(val, label);
    }
  }

  function fallbackCopy(val, label) {
    const ta = document.createElement("textarea");
    ta.value = val;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    showToast("Copied " + label + ": " + val);
  }

  function renderGames() {
    const grid = document.getElementById("gamesGrid");
    const countEl = document.getElementById("gamesVisibleCount");
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = GAMES.filter(function (g) {
      const catOk = activeCategory === "all" || g.category === activeCategory;
      const qOk = !q ||
        g.title.toLowerCase().includes(q) ||
        g.catLabel.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.painPoint.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (countEl) {
      countEl.textContent = "Showing " + filtered.length + " of " + GAMES.length + " Web Game Case Studies";
    }

    if (filtered.length === 0) {
      grid.innerHTML = '<div style="grid-column:1/-1;padding:36px;text-align:center;background:var(--bg-surface);border:1px solid var(--border);border-radius:14px;color:var(--text-muted);">No matching game titles found. Click "All Titles (12)" to reset filters.</div>';
      return;
    }

    grid.innerHTML = filtered.map(function (g) {
      return (
        '<article class="game-card" data-game-id="' + g.id + '">' +
          '<div class="game-thumb-wrap">' +
            '<img src="' + g.img + '" alt="' + g.title + ' gameplay screenshot" loading="lazy">' +
            '<span class="game-badge-top">' + g.catLabel + '</span>' +
            '<span class="game-badge-fps mono">' + g.fps + '</span>' +
          '</div>' +
          '<div class="game-body">' +
            '<div class="game-title-row">' +
              '<h3 class="game-title">' + g.title + '</h3>' +
              '<span class="game-year mono">' + g.year + '</span>' +
            '</div>' +
            '<p class="game-summary">' + g.summary + '</p>' +
            '<div class="pain-box">' +
              '<strong>Engine R&amp;D Breakthrough</strong>' +
              g.painPoint +
            '</div>' +
            '<div class="telemetry-row mono">' +
              '<div class="telemetry-metrics">' +
                '<span>VRAM ' + g.metrics.vram + '</span>' +
                '<span>•</span>' +
                '<span>Boot ' + g.metrics.boot + '</span>' +
              '</div>' +
              '<span class="inspect-link">Case Study →</span>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function openGameModalById(id) {
    const idx = GAMES.findIndex(function (g) { return g.id === id; });
    if (idx === -1) return;
    currentModalGameIdx = idx;
    updateGameModal();
    document.getElementById("gameModal").classList.add("open");
  }

  function updateGameModal() {
    const g = GAMES[currentModalGameIdx];
    if (!g) return;
    document.getElementById("modalGameTitle").textContent = g.title + " (" + g.catLabel + ")";
    const img = document.getElementById("modalGameImg");
    img.src = g.img;
    img.alt = g.title;
    document.getElementById("modalGameSummary").textContent = g.summary;
    document.getElementById("modalGamePain").textContent = g.painPoint;
    document.getElementById("modalGameArch").textContent = g.archNotes;
    document.getElementById("mFps").textContent = g.metrics.fps;
    document.getElementById("mDc").textContent = g.metrics.drawCalls;
    document.getElementById("mVram").textContent = g.metrics.vram;
    document.getElementById("mBoot").textContent = g.metrics.boot;
  }

  function renderEngineTab(idx) {
    const d = ENGINE_TABS[idx];
    if (!d) return;
    document.querySelectorAll(".engine-tab-btn").forEach(function (b, i) {
      b.classList.toggle("active", i === idx);
    });
    document.getElementById("engNum").textContent = d.num;
    document.getElementById("engTitle").textContent = d.title;
    document.getElementById("engDesc").textContent = d.desc;
    document.getElementById("b1Label").textContent = d.b1Label;
    document.getElementById("b1Old").textContent = d.b1Old;
    document.getElementById("b1New").textContent = d.b1New;
    document.getElementById("b1Bar").style.width = d.b1Pct + "%";
    document.getElementById("b2Label").textContent = d.b2Label;
    document.getElementById("b2Old").textContent = d.b2Old;
    document.getElementById("b2New").textContent = d.b2New;
    document.getElementById("b2Bar").style.width = d.b2Pct + "%";
  }

  function openOfficeLightbox(idx) {
    const o = OFFICES[idx];
    if (!o) return;
    document.getElementById("officeModalTitle").textContent = o.zone + " — " + o.title;
    const img = document.getElementById("officeModalImg");
    img.src = o.img;
    img.alt = o.title;
    document.getElementById("officeModalDesc").textContent = o.desc;
    document.getElementById("officeModal").classList.add("open");
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderGames();
    renderEngineTab(0);

    // Hero interactive switcher
    document.querySelectorAll(".showcase-thumb").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".showcase-thumb").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        const gid = parseInt(btn.getAttribute("data-hero-id"), 10);
        const g = GAMES.find(function (x) { return x.id === gid; });
        if (g) {
          document.getElementById("heroMainImg").src = g.img;
          document.getElementById("heroMainTitle").textContent = g.title;
          document.getElementById("heroMainStat").textContent = g.fps + " • " + g.metrics.vram + " VRAM";
        }
      });
    });

    // Category filter tabs
    document.querySelectorAll(".filter-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        document.querySelectorAll(".filter-tab").forEach(function (t) { t.classList.remove("active"); });
        tab.classList.add("active");
        activeCategory = tab.getAttribute("data-cat") || "all";
        renderGames();
      });
    });

    // Search filter
    const searchInput = document.getElementById("gameSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        searchQuery = e.target.value || "";
        renderGames();
      });
    }

    // Delegated click on game cards
    document.getElementById("gamesGrid").addEventListener("click", function (e) {
      const card = e.target.closest(".game-card");
      if (card) {
        openGameModalById(parseInt(card.getAttribute("data-game-id"), 10));
      }
    });

    // Modal navigation & close
    document.getElementById("closeGameModal").addEventListener("click", function () {
      document.getElementById("gameModal").classList.remove("open");
    });
    document.getElementById("prevGameBtn").addEventListener("click", function () {
      currentModalGameIdx = (currentModalGameIdx - 1 + GAMES.length) % GAMES.length;
      updateGameModal();
    });
    document.getElementById("nextGameBtn").addEventListener("click", function () {
      currentModalGameIdx = (currentModalGameIdx + 1) % GAMES.length;
      updateGameModal();
    });

    // Engine tabs
    document.querySelectorAll(".engine-tab-btn").forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        renderEngineTab(idx);
      });
    });

    // Office gallery lightbox
    document.querySelectorAll(".office-card").forEach(function (card) {
      card.addEventListener("click", function () {
        openOfficeLightbox(parseInt(card.getAttribute("data-office-idx"), 10));
      });
    });
    document.getElementById("closeOfficeModal").addEventListener("click", function () {
      document.getElementById("officeModal").classList.remove("open");
    });

    // Backdrop click & Escape key close
    ["gameModal", "officeModal"].forEach(function (mid) {
      const el = document.getElementById(mid);
      el.addEventListener("click", function (e) {
        if (e.target === el) el.classList.remove("open");
      });
    });
    document.addEventListener("keydown", function (e) {
      const gm = document.getElementById("gameModal");
      const om = document.getElementById("officeModal");
      if (e.key === "Escape") {
        gm.classList.remove("open");
        om.classList.remove("open");
      } else if (gm.classList.contains("open") && e.key === "ArrowRight") {
        currentModalGameIdx = (currentModalGameIdx + 1) % GAMES.length;
        updateGameModal();
      } else if (gm.classList.contains("open") && e.key === "ArrowLeft") {
        currentModalGameIdx = (currentModalGameIdx - 1 + GAMES.length) % GAMES.length;
        updateGameModal();
      }
    });

    // Copy buttons for Corporate Fact Sheet
    document.querySelectorAll(".copy-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        copyText(btn.getAttribute("data-copy"), btn.getAttribute("data-label"));
      });
    });

    // Mobile menu toggle
    const menuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("open");
      });
      navLinks.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () { navLinks.classList.remove("open"); });
      });
    }

    // Contact form submission state
    const form = document.getElementById("inquiryForm");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("inName").value.trim();
        const email = document.getElementById("inEmail").value.trim();
        const topic = document.getElementById("inTopic").value;
        if (!name || !email) {
          showToast("Please enter your name and work email.");
          return;
        }
        document.getElementById("formSuccessBanner").style.display = "block";
        document.getElementById("formSuccessText").textContent =
          "Thank you, " + name + ". Your " + topic + " inquiry has been routed to Alex Lin's engineering desk (contact@jokeaner.com).";
        form.reset();
        showToast("Inquiry logged for contact@jokeaner.com");
      });
    }
  });
})();
