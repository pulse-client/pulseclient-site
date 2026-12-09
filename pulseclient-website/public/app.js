const CATEGORIES = [
	{ id: "HUD", label: "HUD", color: "#38BDF8" },
	{ id: "PERFORMANCE", label: "Performance", color: "#34D399" },
	{ id: "VISUALS", label: "Visuals", color: "#A78BFA" },
	{ id: "UTILITY", label: "Utility", color: "#FBBF24" },
];

const MODULES = [
	// Performance (3)
	{ name: "FPS Booster", cat: "PERFORMANCE", enabled: true, desc: "Lunar/Badlion-style rendering & frame limiter optimizations." },
	{ name: "Particle Optimizer", cat: "PERFORMANCE", enabled: true, desc: "Caps active particles and culls distant/heavy particle effects." },
	{ name: "Fast Math", cat: "PERFORMANCE", enabled: true, desc: "Uses a 65K lookup table for MathHelper sin/cos calculations." },

	// HUD (21)
	{ name: "HUD Theme", cat: "HUD", enabled: true, desc: "Global style, colors, borders, and chroma settings for all HUD widgets." },
	{ name: "Watermark", cat: "HUD", enabled: true, desc: "Displays the Pulse Client v1.2.0 badge, designed MC 1.21.11 version, and frame time." },
	{ name: "FPS Counter", cat: "HUD", enabled: true, desc: "Displays current FPS and optional 1% low FPS." },
	{ name: "CPS Counter", cat: "HUD", enabled: true, desc: "Displays live LMB and RMB clicks per second." },
	{ name: "Keystrokes", cat: "HUD", enabled: true, desc: "Animated WASD, LMB/RMB + CPS, and Spacebar overlay." },
	{ name: "Coordinates", cat: "HUD", enabled: true, desc: "Shows X/Y/Z coordinates, cardinal direction, biome, and dimension link." },
	{ name: "Ping Display", cat: "HUD", enabled: true, desc: "Shows live server latency in milliseconds." },
	{ name: "Compass Bar", cat: "HUD", enabled: false, desc: "Lunar/Badlion-style scrolling directional compass with waypoint pips." },
	{ name: "Armor Status", cat: "HUD", enabled: true, desc: "Displays equipped armor and held items with durability." },
	{ name: "Item Counter", cat: "HUD", enabled: false, desc: "Counts Gapples, Pearls, Totems, and Arrows in your inventory." },
	{ name: "Potion Effects", cat: "HUD", enabled: true, desc: "Displays active potion icons, levels, and countdown timers." },
	{ name: "Speedometer", cat: "HUD", enabled: false, desc: "Displays your movement speed in blocks per second." },
	{ name: "Clock & Session", cat: "HUD", enabled: false, desc: "Displays real-world time and current session playtime." },
	{ name: "Server & Memory", cat: "HUD", enabled: false, desc: "Displays current server address and RAM usage." },
	{ name: "Sprint Status", cat: "HUD", enabled: true, desc: "Displays [Sprinting (Toggled)] or [Sneaking (Toggled)]." },
	{ name: "Health & Absorption", cat: "HUD", enabled: false, desc: "Displays numeric HP, absorption hearts, and a color-coded bar." },
	{ name: "Reach & Combo", cat: "HUD", enabled: true, desc: "Informational display for last hit distance and combo counter." },
	{ name: "Scoreboard Tweaks", cat: "HUD", enabled: true, desc: "Removes red numbers or hides the vanilla scoreboard." },
	{ name: "Hide BossBar", cat: "HUD", enabled: false, desc: "Hides the top boss health bar for a cleaner PvP HUD." },
	{ name: "Custom Crosshair", cat: "HUD", enabled: false, desc: "Replaces the vanilla crosshair with a crisp configurable PvP crosshair." },
	{ name: "Waypoints", cat: "HUD", enabled: true, desc: "Renders on-screen HUD markers for saved client-side waypoints." },

	// Visuals (12)
	{ name: "Fullbright", cat: "VISUALS", enabled: true, desc: "Increases world brightness in caves and night without modifying server light." },
	{ name: "OptiZoom", cat: "VISUALS", enabled: true, desc: "Lunar/OptiFine-style smooth camera zoom with scroll wheel adjustment." },
	{ name: "Clear Fog & Water", cat: "VISUALS", enabled: true, desc: "Removes atmospheric and underwater fog." },
	{ name: "Low Fire", cat: "VISUALS", enabled: true, desc: "Lowers the first-person fire overlay so it doesn't block PvP vision." },
	{ name: "No HurtCam", cat: "VISUALS", enabled: true, desc: "Disables camera tilt/shake when taking damage." },
	{ name: "Static FOV", cat: "VISUALS", enabled: false, desc: "Prevents sprint, speed, and slowness effects from warping your FOV." },
	{ name: "Hit Color", cat: "VISUALS", enabled: false, desc: "Customizes the damage flash tint on entities (Lunar/Badlion style)." },
	{ name: "ViewModel & Low Shield", cat: "VISUALS", enabled: false, desc: "Adjusts held item size/position and lowers shields (Lunar/Feather style)." },
	{ name: "TNT Timer", cat: "VISUALS", enabled: true, desc: "Displays a color-coded countdown timer above primed TNT." },
	{ name: "Nametag Tweaks", cat: "VISUALS", enabled: true, desc: "Shows your own nametag in F5 and adds the Pulse logo next to nametags." },
	{ name: "Time Changer", cat: "VISUALS", enabled: false, desc: "Changes visual sky time and weather client-side." },
	{ name: "Clean View", cat: "VISUALS", enabled: true, desc: "Removes distracting screen overlays like vignette, pumpkin blur, and water tint." },

	// Utility (5)
	{ name: "Toggle Sprint", cat: "UTILITY", enabled: true, desc: "Lunar/Badlion-style toggle sprint and optional toggle sneak." },
	{ name: "Chat Tweaks", cat: "UTILITY", enabled: true, desc: "Transparent chat background, timestamps, and extended chat history." },
	{ name: "AutoGG", cat: "UTILITY", enabled: false, desc: "Automatically sends 'gg' when common match-end messages appear." },
	{ name: "Death Waypoint", cat: "UTILITY", enabled: true, desc: "Logs your death coordinates in chat and saves a Last Death waypoint." },
	{ name: "Auto Respawn", cat: "UTILITY", enabled: false, desc: "Automatically skips the death screen after a short delay." },
	{ name: "Low HP & Durability", cat: "UTILITY", enabled: true, desc: "Alerts via popup and/or chat when your health is low or gear is about to break." },
];

const state = {
	activeCategory: "HUD",
	cgSearch: "",
	catalogFilter: "ALL",
	catalogSearch: "",
	presetName: "PvP Clean",
	initialWidgetPositions: new Map(),
};

function getModule(name) {
	return MODULES.find((m) => m.name === name);
}

function applyPreset(presetName) {
	state.presetName = presetName;
	if (presetName === "FPS Max") {
		["FPS Booster", "Particle Optimizer", "Fast Math", "Clear Fog & Water", "Clean View"].forEach((n) => {
			const m = getModule(n);
			if (m) m.enabled = true;
		});
	} else if (presetName === "PvP Clean") {
		const enableList = [
			"Watermark", "FPS Counter", "CPS Counter", "Keystrokes", "Ping Display",
			"Armor Status", "Potion Effects", "Sprint Status", "Reach & Combo",
			"Compass Bar", "Item Counter", "Health & Absorption"
		];
		const disableList = ["Coordinates", "Server & Memory"];
		enableList.forEach((n) => { const m = getModule(n); if (m) m.enabled = true; });
		disableList.forEach((n) => { const m = getModule(n); if (m) m.enabled = false; });
	} else if (presetName === "Minimal") {
		MODULES.filter((m) => m.cat === "HUD").forEach((m) => { m.enabled = false; });
		["FPS Counter", "Coordinates"].forEach((n) => { const m = getModule(n); if (m) m.enabled = true; });
	}

	document.querySelectorAll(".preset-btn[data-preset]").forEach((btn) => {
		btn.classList.toggle("active", btn.dataset.preset === presetName);
	});
	const tag = document.getElementById("viewport-preset-tag");
	if (tag) tag.textContent = `Preset: ${presetName}`;

	renderClickGui();
	syncHudViewport();
}

function renderClickGui() {
	const catsEl = document.getElementById("cg-cats");
	const listEl = document.getElementById("cg-module-list");
	const countEl = document.getElementById("cg-enabled-count");
	if (!catsEl || !listEl) return;

	catsEl.innerHTML = "";
	CATEGORIES.forEach((c) => {
		const count = MODULES.filter((m) => m.cat === c.id).length;
		const btn = document.createElement("button");
		btn.type = "button";
		btn.className = `cg-cat-btn${state.activeCategory === c.id ? " active" : ""}`;
		btn.innerHTML = `<span>${c.label}</span><span>${count}</span>`;
		btn.addEventListener("click", () => {
			state.activeCategory = c.id;
			renderClickGui();
		});
		catsEl.appendChild(btn);
	});

	const query = state.cgSearch.trim().toLowerCase();
	const filtered = MODULES.filter((m) => {
		if (query) {
			return m.name.toLowerCase().includes(query) || m.desc.toLowerCase().includes(query);
		}
		return m.cat === state.activeCategory;
	});

	listEl.innerHTML = "";
	filtered.forEach((m) => {
		const card = document.createElement("button");
		card.type = "button";
		card.className = `cg-mod-card${m.enabled ? " enabled" : ""}`;
		card.innerHTML = `
			<div class="cg-mod-top">
				<span class="cg-mod-name">${m.name}</span>
				<span class="cg-pill" aria-hidden="true"></span>
			</div>
			<div class="cg-mod-desc">${m.desc}</div>
		`;
		card.addEventListener("click", () => {
			m.enabled = !m.enabled;
			const tip = document.getElementById("cg-tip");
			if (tip) tip.textContent = `${m.name}: ${m.enabled ? "Enabled" : "Disabled"}`;
			renderClickGui();
			syncHudViewport();
		});
		listEl.appendChild(card);
	});

	if (countEl) {
		const active = MODULES.filter((m) => m.enabled).length;
		countEl.textContent = `${active} / ${MODULES.length} active`;
	}
}

function syncHudViewport() {
	document.querySelectorAll(".hud-widget[data-module]").forEach((widget) => {
		const mod = getModule(widget.dataset.module);
		widget.classList.toggle("hidden", !mod || !mod.enabled);
	});

	const crosshair = document.getElementById("hud-crosshair");
	const customCrosshair = getModule("Custom Crosshair");
	if (crosshair && customCrosshair) {
		crosshair.classList.toggle("custom", customCrosshair.enabled);
	}

	const nametag = document.getElementById("nametag-preview");
	const ntMod = getModule("Nametag Tweaks");
	if (nametag && ntMod) {
		nametag.classList.toggle("no-logo", !ntMod.enabled);
	}
}

function renderCatalog() {
	const grid = document.getElementById("modules-grid");
	if (!grid) return;

	const q = state.catalogSearch.trim().toLowerCase();
	const items = MODULES.filter((m) => {
		const catOk = state.catalogFilter === "ALL" || m.cat === state.catalogFilter;
		const textOk = !q || m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q);
		return catOk && textOk;
	});

	grid.innerHTML = "";
	if (items.length === 0) {
		grid.innerHTML = `<div class="module-item"><h3>No modules matched</h3><p>Try clearing your filter or search query.</p></div>`;
		return;
	}

	items.forEach((m) => {
		const el = document.createElement("article");
		el.className = "module-item";
		el.innerHTML = `
			<div class="module-item-head">
				<h3>${m.name}</h3>
				<span class="cat-tag cat-${m.cat}">${m.cat}</span>
			</div>
			<p>${m.desc}</p>
		`;
		grid.appendChild(el);
	});
}

function setupDraggableWidgets() {
	const viewport = document.getElementById("hud-viewport");
	if (!viewport) return;

	document.querySelectorAll(".hud-widget[data-module]").forEach((widget) => {
		state.initialWidgetPositions.set(widget, {
			left: widget.style.left,
			top: widget.style.top,
			transform: widget.style.transform || "",
		});

		let dragging = false;
		let offsetX = 0;
		let offsetY = 0;

		widget.addEventListener("pointerdown", (e) => {
			dragging = true;
			widget.setPointerCapture(e.pointerId);
			const vpRect = viewport.getBoundingClientRect();
			const wRect = widget.getBoundingClientRect();
			widget.style.transform = "";
			offsetX = e.clientX - wRect.left;
			offsetY = e.clientY - wRect.top;
			const leftPct = ((wRect.left - vpRect.left) / vpRect.width) * 100;
			const topPct = ((wRect.top - vpRect.top) / vpRect.height) * 100;
			widget.style.left = `${leftPct.toFixed(1)}%`;
			widget.style.top = `${topPct.toFixed(1)}%`;
			e.stopPropagation();
		});

		widget.addEventListener("pointermove", (e) => {
			if (!dragging) return;
			const vpRect = viewport.getBoundingClientRect();
			const wRect = widget.getBoundingClientRect();
			let x = e.clientX - vpRect.left - offsetX;
			let y = e.clientY - vpRect.top - offsetY;
			x = Math.max(4, Math.min(vpRect.width - wRect.width - 4, x));
			y = Math.max(32, Math.min(vpRect.height - wRect.height - 4, y));
			widget.style.left = `${((x / vpRect.width) * 100).toFixed(1)}%`;
			widget.style.top = `${((y / vpRect.height) * 100).toFixed(1)}%`;
		});

		widget.addEventListener("pointerup", () => {
			dragging = false;
		});
	});

	const resetBtn = document.getElementById("reset-hud-btn");
	if (resetBtn) {
		resetBtn.addEventListener("click", () => {
			state.initialWidgetPositions.forEach((pos, widget) => {
				widget.style.left = pos.left;
				widget.style.top = pos.top;
				widget.style.transform = pos.transform;
			});
		});
	}
}

function setupLiveTelemetryAndInput() {
	const barsEl = document.getElementById("fps-bars");
	const simFpsEl = document.getElementById("sim-fps");
	const simLowEl = document.getElementById("sim-low");
	const simFrameEl = document.getElementById("sim-frametime");
	const cgFpsEl = document.getElementById("cg-fps-badge");
	const hwFpsEl = document.getElementById("hw-fps");
	const hwWmEl = document.getElementById("hw-watermark");

	if (barsEl) {
		for (let i = 0; i < 24; i += 1) {
			const bar = document.createElement("div");
			bar.className = "fps-bar";
			bar.style.height = `${55 + Math.round(Math.random() * 40)}%`;
			barsEl.appendChild(bar);
		}

		setInterval(() => {
			const boost = getModule("FPS Booster")?.enabled ? 95 : 0;
			const fastMath = getModule("Fast Math")?.enabled ? 35 : 0;
			const base = 240 + boost + fastMath;
			const fps = base + Math.round((Math.random() - 0.5) * 28);
			const low = Math.round(fps * 0.66);
			const ms = (1000 / Math.max(1, fps)).toFixed(1);

			if (simFpsEl) simFpsEl.textContent = String(fps);
			if (simLowEl) simLowEl.textContent = String(low);
			if (simFrameEl) simFrameEl.textContent = `${ms} ms frame time`;
			if (cgFpsEl) cgFpsEl.textContent = `${fps} FPS | 1% ${low}`;
			if (hwFpsEl) hwFpsEl.textContent = `${fps} FPS`;
			if (hwWmEl) hwWmEl.textContent = `Pulse Client 1.2.0 • MC 1.21.11 • ${ms}ms`;

			const bars = barsEl.children;
			for (let i = 0; i < bars.length - 1; i += 1) {
				bars[i].style.height = bars[i + 1].style.height;
			}
			const pct = Math.max(25, Math.min(100, Math.round((fps / 440) * 100)));
			bars[bars.length - 1].style.height = `${pct}%`;
		}, 900);
	}

	// Interactive Keystrokes & CPS inside HUD Viewport
	const viewport = document.getElementById("hud-viewport");
	const lmbTimestamps = [];
	const rmbTimestamps = [];

	function updateCpsDisplay() {
		const now = Date.now();
		while (lmbTimestamps.length && now - lmbTimestamps[0] > 1000) lmbTimestamps.shift();
		while (rmbTimestamps.length && now - rmbTimestamps[0] > 1000) rmbTimestamps.shift();
		const lmb = lmbTimestamps.length || 12;
		const rmb = rmbTimestamps.length || 8;
		const hwCps = document.getElementById("hw-cps");
		const ksLmb = document.getElementById("ks-lmb");
		const ksRmb = document.getElementById("ks-rmb");
		if (hwCps) hwCps.textContent = `${lmb} | ${rmb} CPS`;
		if (ksLmb) ksLmb.textContent = String(lmb);
		if (ksRmb) ksRmb.textContent = String(rmb);
	}
	setInterval(updateCpsDisplay, 150);

	if (viewport) {
		viewport.addEventListener("contextmenu", (e) => e.preventDefault());
		viewport.addEventListener("mousedown", (e) => {
			if (e.target.closest(".hud-widget")) return;
			const btnEl = document.querySelector(`.ks-mouse[data-mouse="${e.button}"]`);
			if (btnEl) btnEl.classList.add("pressed");
			if (e.button === 0) lmbTimestamps.push(Date.now());
			if (e.button === 2) rmbTimestamps.push(Date.now());
			updateCpsDisplay();
		});
		window.addEventListener("mouseup", (e) => {
			const btnEl = document.querySelector(`.ks-mouse[data-mouse="${e.button}"]`);
			if (btnEl) btnEl.classList.remove("pressed");
		});
		viewport.addEventListener("keydown", (e) => {
			const keyEl = document.querySelector(`[data-key="${e.code}"]`);
			if (keyEl) {
				keyEl.classList.add("pressed");
				if (e.code === "Space") e.preventDefault();
			}
		});
		viewport.addEventListener("keyup", (e) => {
			const keyEl = document.querySelector(`[data-key="${e.code}"]`);
			if (keyEl) keyEl.classList.remove("pressed");
		});
	}
}

async function hydrateBuildInfo() {
	try {
		const res = await fetch("/api/info");
		if (!res.ok) return;
		const info = await res.json();
		const sizeEl = document.getElementById("hero-jar-size");
		if (sizeEl && info.jarSizeBytes) {
			sizeEl.textContent = `${Math.round(info.jarSizeBytes / 1024)} KB`;
		}
	} catch {
		// Keep default static label if offline
	}
}

document.addEventListener("DOMContentLoaded", () => {
	const cgSearch = document.getElementById("cg-search");
	if (cgSearch) {
		cgSearch.addEventListener("input", (e) => {
			state.cgSearch = e.target.value;
			renderClickGui();
		});
	}

	document.querySelectorAll(".preset-btn[data-preset]").forEach((btn) => {
		btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
	});

	document.querySelectorAll(".mode-btn[data-studio-mode]").forEach((btn) => {
		btn.addEventListener("click", () => {
			document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
			btn.classList.add("active");
			const grid = document.getElementById("studio-grid");
			if (grid) {
				grid.classList.toggle("hud-only", btn.dataset.studioMode === "hud");
			}
		});
	});

	document.querySelectorAll("#catalog-filters .filter-pill").forEach((pill) => {
		pill.addEventListener("click", () => {
			document.querySelectorAll("#catalog-filters .filter-pill").forEach((p) => p.classList.remove("active"));
			pill.classList.add("active");
			state.catalogFilter = pill.dataset.cat;
			renderCatalog();
		});
	});

	const catalogSearch = document.getElementById("catalog-search");
	if (catalogSearch) {
		catalogSearch.addEventListener("input", (e) => {
			state.catalogSearch = e.target.value;
			renderCatalog();
		});
	}

	document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
		btn.addEventListener("click", async () => {
			try {
				await navigator.clipboard.writeText(btn.dataset.copy);
				const prev = btn.textContent;
				btn.textContent = "Copied!";
				setTimeout(() => { btn.textContent = prev; }, 1200);
			} catch {
				// Ignore clipboard errors in restricted contexts
			}
		});
	});

	const testAlertBtn = document.getElementById("test-alert-btn");
	const hudToast = document.getElementById("hud-toast");
	const hudToastTitle = document.getElementById("hud-toast-title");
	const hudToastSub = document.getElementById("hud-toast-sub");
	let alertToggle = false;
	let toastTimer = null;
	if (testAlertBtn && hudToast && hudToastTitle && hudToastSub) {
		testAlertBtn.addEventListener("click", () => {
			alertToggle = !alertToggle;
			hudToast.classList.toggle("warn", !alertToggle);
			hudToastTitle.textContent = alertToggle ? "LOW HEALTH!" : "ITEM ABOUT TO BREAK!";
			hudToastSub.textContent = alertToggle ? "4.0 HP remaining" : "Diamond Chestplate • 14 uses left (3%)";
			hudToast.classList.remove("hidden");
			if (toastTimer) clearTimeout(toastTimer);
			toastTimer = setTimeout(() => hudToast.classList.add("hidden"), 2600);
		});
	}

	setupDraggableWidgets();
	applyPreset("PvP Clean");
	renderCatalog();
	setupLiveTelemetryAndInput();
	hydrateBuildInfo();
});
