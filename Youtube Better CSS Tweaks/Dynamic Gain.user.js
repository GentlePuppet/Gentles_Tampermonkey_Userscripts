// ==UserScript==
// @name         Youtube Gentle's Auto Gain
// @author       GentlePuppet
// @version      5.0.1
// @description  This script automatically boosts quiet YouTube videos or lowers loud videos by automatically adjusting audio gain with smoothing.
// @match        https://www.youtube.com/*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAACQCAYAAADnRuK4AAAFJ0lEQVR42uyd3XHaTBhGn2Vyb9yBU0HoIKID3IFdQaACxxUYKog7MB2IVBBcgekgcgX7XayYT0MkpNUf9u45M8x45Bt79+j9WxDGWiuAtkxYAkAgQCBAIEAgAAQCBAIEAgQCQCBAIEAgQCAABAIEAgQCBAJAIEAgQCBAIEAgAAQCBIJPxZeyi8aYi/5RVppKmp1cLrsmSVcV14skF/pXdjW/30t6r7ienV4z/14bd19KPoRqSi/2LNCJEEnFxifcz63lLIq4G0q4UQSyToRE0jdJNw2iAwzLXtJB0msuV2uxBhMol+aHpAX79SnYStqY+hRbK5Cstf+8fMSxUmoly+tTvlLrUTqUudI6AlnpSdKSmzkI1kZajZLC8oL4haI3yKL89lx91FmgXJ6UwjjognteJVGZK76DxBfkCZpZvseNaSxQXvOQtsInyfe6EY1SWF6pp6xtVMxP2/wuKeyB9YyORnteK1BhsgzxpbKks0ByE2aIk9q9r62BrMRzgOPm+tjWe9dAlrMtqEljdSlsxvpFz6yLQN9Zv+j53roGstJfueMLiJfMSNfeNVB+7oU8MLVnPJhQ/0CXOgiBYDCBSF9Q68I5gb6xblDnAhEIOkWgyjaeFh5OW3nfo4zw5JlyP4xSA9lQI8+fP9JigQ4tqHJiElULf3MjvbxIaep+hs6tfJxP50gS6e1NenoirXVkEnUHtlw6ke7uMKFB/CaFVRXWv365tJYkaNKTQHGmtTR1MpHWOqeweLm7c2ltuWQtOggU9zHGdOoK7Lc30lqNE3EX0U3a/jR1rT9t/5QU1pbFwg0hf/6kPkKgDmnt4YFpNimsh7QW5zS71InS03gZE+aHCe0A/9Z6LT0+SlkWvkLWGgQagiyTVivp+Tk6gaiB+qqPIp1mE4GG4PnZRaTQ0hoRaCQimmYTgYZmv3fRaLcjAkELZrOgp9kINBbFaTYCATi+sAQjsd26WuhwQCDw4HCQ7u/DKKJJYSNynE5//RqsPESgoQh1kEgEGpjdTprPXcqK4XCVCNRzugr9MJUINADrtatzIpTnXATaiyeU1aer+/vg2vIz7H0iUIYhZ9ry21tX68QjT6UT1EA+dc5m41JWxv2FQD4EOkUeUiBusWO6CniK3EcKq6qBXmnLw58ie/JKCmtCRFPkPmAOVGzLI5siD1kD7aNLV5EOAn0qQp8IFMctGPkUuQ+B4qyB4psij14DhZnC4p0i90GpE+eeVM+X7cL/TlS4cq4LoxWBWhcmviELSF9EIBglAr2yblDnAhEIqIHgcjXQuTZ+KvelcwDXRsq82njjwhZpDDLTMoWRxqDWgTqBfrN+0fO7i0BEIDjrQGURfYQzMQroYw3kexZ2ZMsaRsvW1DRSTQTasI7RUrv3tQIZaSf3grjYmQb73vRN9Y+sZ3Q02vNGAuUmrlnTaFibhlmntgsrYqVUUsL6Bp+65qX737ILK3IrZkMhs8/3uDFeAuUt3ZyiOszII2luPM8/vT+Zatzh2pyaKLiax1ueVgIVRFoRjYKJOqvWHvgU0VVYV1j/kLRgTz4FW0kb43nzl7rSh0AlMiVyX1R/I561+BEK44Pc+5p3kvam5fu8RhGoQqppQaTjGODqRC7GA/7ppyjJ+8n11qJ8OIE6RLIi04podtUgyiUfYJOrosN7xfXspOa8eK3ZWCCAwbswAAQCBAIEAgQCBAJAIEAgQCBAIAAEAgQCBAIEAkAgQCBAIEAgAAQCBAIEAgQCBAJAILgI/w0AulLH70WDn3gAAAAASUVORK5CYII=
// @run-at       document-start
// @updateURL    https://github.com/GentlePuppet/Gentles_Tampermonkey_Userscripts/raw/main/Youtube%20Better%20CSS%20Tweaks/Dynamic%20Gain.user.js
// @downloadURL  https://github.com/GentlePuppet/Gentles_Tampermonkey_Userscripts/raw/main/Youtube%20Better%20CSS%20Tweaks/Dynamic%20Gain.user.js
// ==/UserScript==
/* eslint-disable no-lone-blocks, no-multi-spaces */
/* globals $, waitForKeyElements */

// Special Thanks to this old extension I found and adapted some of their javascript: https://github.com/Kelvin-Ng/youtube-volume-normalizer

// CSS
const style = () => {const stylesheet = `
    .boost-close {
        cursor: pointer;
        margin-left: 10px;
        user-select: none;
        top: 4px;
        right: 6px;
        position: absolute;
    }
    .boost-switch {
        position: relative;
        display: inline-block;
        width: 46px;
        height: 24px;
        vertical-align: middle;
    }
    .boost-switch input {
        display: none;
    }
    .boost-slider {
        position: absolute;
        cursor: pointer;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: #777;
        transition: 0.3s;
        border-radius: 24px;
    }
    .boost-slider:before {
        position: absolute;
        content: "";
        height: 18px;
        width: 18px;
        left: 3px;
        bottom: 3px;
        background-color: white;
        transition: 0.3s;
        border-radius: 50%;
    }
    .boost-switch input:checked + .boost-slider {
        background-color: #3fa34d;
    }
    .boost-switch input:checked + .boost-slider:before {
        transform: translateX(22px);
    }
    .disable-gain {
        color: white;
        padding: 5px 10px;
        border-radius: 5px;
        opacity: 0.8;
        cursor: pointer;
        border: 1px outset #000
    }
    .disable-gain:hover {
        opacity: 1 !important;
    }
    .boost-config {
        position: absolute;
        background: rgb(from var(--yt-spec-brand-background-solid) r g b / 0.9);
        text-shadow: 0 0 2px rgba(0, 0, 0, .5);
        transition: opacity .1s cubic-bezier(0,0,.2,1);
        color: white;
        padding: 10px;
        border-radius: 6px;
        z-index: 9999;
        font-size: 13px;
        display: none;
        flex-direction:
        column; gap: 8px;
        max-width: 260px;
        border: 1px outset black;
    }
    .boost-container {
        display: inline-block;
        -webkit-box-align: center;
        -webkit-align-items: center;
        align-items: center;
        cursor: pointer;
        min-width: 0;
        line-height: var(--yt-delhi-pill-height, 48px);
        padding: var(--yt-delhi-pill-top-height, 12px) 8px 8px 0px;
        margin-left: -10px;
    }
    .boost-overlay {
        background-color: transparent;
        height: var(--yt-delhi-pill-height, 48px);
        width: fit-content;
        display: inline-block;
        position: relative;
        z-index: 999;
        pointer-events: auto;
        cursor: pointer;
        text-shadow: rgb(0, 0, 0) -1px -1px 2px, rgb(0, 0, 0) 1px -1px 2px, rgb(0, 0, 0) -1px 1px 2px, rgb(0, 0, 0) 1px 1px 2px;
        padding: 0px 8px;
        border-radius: 28px;
    }
    .boost-overlay:hover {
        background-color: var(--yt-spec-overlay-button-secondary,rgba(255,255,255,.1));
    }
`;
const styleTag = document.createElement('style'); styleTag.classList.add("userscriptstyle"); styleTag.id = "Gentles-Auto-Gain-CSS"; styleTag.textContent = stylesheet; document.head.insertAdjacentElement('afterend', styleTag);
}
style()

const debug = false

const config = {
    targetLoudnessDb: -3,         // Desired loudness level in dB (higher = louder)
    maxGain: 2,                   // Maximum gain multiplier allowed
    gainSmoothingTime: 0.5,       // Seconds for smoothing gain changes
    compressorEnabled: false,     // Choose whether to enable/disable the compressor (true/false)
    ignoreDRC: false,             // Choose whether to ignore youtube's DRC (Dynamic Range Compression)
    compressorThreshold: -2,      // dB, just under full scale
    compressorKnee: 0,            // Softness of transition into compression; use 3–6 for something gentler
    compressorRatio: 20,          // Compression ratio. Larger = stronger compression; max the node allows, so it behaves like a limiter
    compressorAttack: 0.003,      // How quickly the compressor reacts
    compressorRelease: 0.25,      // How quickly the compressor stops compressing
    attemptsongCheck: false,      // Experimental feature to disable autogain on songs
};

const audioCtx = new AudioContext();
const gainNode = audioCtx.createGain();
const compressor = audioCtx.createDynamicsCompressor();

let video = null;
let currentSource = null;
let currentVideo = null;
let gainDisabled = false;
let musicDetected = false;
let musicOverride = false;
let checkMusic = true;

//==================================================
// --------------- HELPER FUNCTIONS ---------------
//==================================================

// Sets the compressor settings from the config
function applyCompressorConfig() {
    compressor.threshold.value = config.compressorThreshold;
    compressor.knee.value      = config.compressorKnee;
    compressor.ratio.value     = config.compressorRatio;
    compressor.attack.value    = config.compressorAttack;
    compressor.release.value   = config.compressorRelease;
}

// Reconnects the audio
function connectGraph() {
    gainNode.disconnect();
    compressor.disconnect();

    if (config.compressorEnabled) {
        applyCompressorConfig();
        gainNode.connect(compressor);
        compressor.connect(audioCtx.destination);
    } else {
        gainNode.connect(audioCtx.destination);
    }
}

// Get the volume from the stats for nerds
async function fastLoudnessRead() {
    if (debug) console.log("🔊 AutoGain: OpenStatsPanel")
    const player = document.querySelector("#movie_player");

    if (!player || typeof player.getStatsForNerds !== "function") {
        return null;
    }

    const stats = player.getStatsForNerds();
    if (!stats) {gainNode.gain.value = 1; return null;}

    const vol = stats.volume ?? "";
    const match = vol.match(
        /(?:content loudness\s*|cont\.?)(-?\d+(?:\.\d+)?)\s*dB/i
    );

    if (!match) return null;

    const dB = parseFloat(match[1]);

    // Respect your DRC setting
    const hasDRC = vol.includes("DRC");
    if (hasDRC && !config.ignoreDRC) {
        gainNode.gain.value = 1;
        return "DRC";
    }
    if (debug) console.log("🔊 AutoGain: Return DB: " + dB)

    return dB;
}

// Wait for the video to exist before continuing
async function waitForElement(selector) {
    if (debug) console.log("🔊 AutoGain: Wait for '" + selector + "'")
    for (let i = 0; i < 100; i++) {
        const v = document.querySelector(selector)
        if (v) return v;
        await new Promise(r => setTimeout(r, 250));
    }
    return null;
}

// Cookie utilities for saving/loading config settings
function saveConfigToCookie() {
    document.cookie = `gainConfig=${encodeURIComponent(JSON.stringify(config))}; path=/; max-age=31536000`;
}
function loadConfigFromCookie() {
    if (debug) console.log("🔊 AutoGain: Load config from cookie (2)")
    const match = document.cookie.match(/(?:^|; )gainConfig=([^;]*)/);
    if (match) {
        try {
            const saved = JSON.parse(decodeURIComponent(match[1]));
            Object.assign(config, saved); // Merge saved values into config
        } catch (e) {
            console.warn('Failed to load config from cookie:', e);
        }
    }
}

let gainUpdateTimeout;
function debounceGainUpdate(a = 0) {
    clearTimeout(gainUpdateTimeout);
    gainUpdateTimeout = setTimeout(() => {updateGainFromStats(true, null, null, a)}, 1000);
}

//==================================================
// --------------- HELPER FUNCTIONS ---------------
//==================================================

// Listen for dynamic navigation changes (SPA routing)
window.addEventListener("yt-page-data-updated", initOnWatchPage);

// Also run on initial load in case it's already on a video
initOnWatchPage();

async function initOnWatchPage() {
    if (!location.pathname.startsWith("/watch")) return;

    if (window.hasRunGainScript) {return;} // Prevent duplicate runs
    if (debug) console.log("🔊 AutoGain: Begin Init (1)")
    window.hasRunGainScript = true;

    loadConfigFromCookie();
    if (!await waitForElement('.ytp-left-controls')) { window.hasRunGainScript = false; return; }
    createOverlay();
    await boostAudio();
    updateGainFromStats(null, null, null, "initOnWatchPage");

    // Add an eventlister to the page so the final step is re-run everytime the page changes (new video loads) so the gain can be adjusted (for the new video)
    window.addEventListener("yt-page-data-updated", () => debounceGainUpdate("yt-page-data-updated"));
}

// Create the gain overlay
function createOverlay() {
    let container = document.querySelector('.boost-container');
    let overlay = document.querySelector('.boost-overlay');

    if (debug) console.log("🔊 AutoGain: Begin createOverlay (3)")
    if (!overlay) {
        if (container) container.remove()
        container = document.createElement("div");
        container.className = "boost-container";
        overlay = document.createElement("div");
        overlay.className = "boost-overlay";
        document.querySelector('.ytp-left-controls')?.appendChild(container);
        document.querySelector('.boost-container')?.appendChild(overlay);
    }

    // Create text update function for the overlay
    overlay.setOverlayText = (function() {
        let lastText = '';
        return function(text) {
            if (text === lastText) return;
            lastText = text;
            requestAnimationFrame(() => {
                this.textContent = text;
            });
        };
    })();

    // Create the hidden config panel
    if (debug) console.log("🔊 AutoGain: Begin configbox (4)")
    let configBox = document.createElement("div");
    configBox.className = "boost-config";
    configBox.style.cssText = 'display: none;';
    document.body.appendChild(configBox);


    // Hidden container for compressor tuning
    let compressorSettingsBox = document.createElement("div");
    compressorSettingsBox.style.display = "none";
    compressorSettingsBox.style.marginLeft = "20px";
    compressorSettingsBox.style.padding = "6px 0 0 0";
    compressorSettingsBox.style.borderLeft = "1px solid #555";
    compressorSettingsBox.style.paddingLeft = "10px";
    compressorSettingsBox.style.display = config.compressorEnabled ? "block" : "none";

    let headerRow = document.createElement('div'); headerRow.style.display = 'flex'; headerRow.style.justifyContent = 'space-between'; headerRow.style.alignItems = 'center';
    let headerTitle = document.createElement('div'); headerTitle.textContent = 'Gain Settings'; headerTitle.style.fontWeight = 'bold';
    let closeButton = document.createElement('div'); closeButton.className = "boost-close"; closeButton.title = "Close settings and Update gain"; closeButton.textContent = '[✕]'; closeButton.style.cursor = 'pointer'; closeButton.style.marginLeft = '10px'; closeButton.style.userSelect = 'none'; 

    headerRow.appendChild(headerTitle); headerRow.appendChild(closeButton); configBox.appendChild(headerRow);

    closeButton.addEventListener("click", () => {configBox.style.display = "none"; updateGainFromStats(null, null, null, "Closing-Config")}); configBox.addEventListener("click", e => {e.stopPropagation();});

    // Utility: Create labeled input row
    function createInput(labelText, key, type = 'number', step = 'any', tooltip = '', onChange = null) {
        let container = document.createElement('div');
        container.style.display = 'flex';
        container.style.alignItems = 'center';
        container.style.justifyContent = 'space-between';

        let label = document.createElement('label');
        label.textContent = labelText;
        label.style.marginRight = "10px";
        label.style.flex = "1";
        label.title = tooltip;

        if (type === 'checkbox') {
            // Create toggle switch
            let toggleContainer = document.createElement('label');
            toggleContainer.className = 'boost-switch';
            toggleContainer.title = tooltip;

            let input = document.createElement('input');
            input.type = 'checkbox';
            input.checked = config[key];

            let slider = document.createElement('span');
            slider.className = 'boost-slider';

            input.addEventListener('change', () => {
                config[key] = input.checked;
                if (onChange) onChange(input.checked);
                saveConfigToCookie();
                if (debug) console.log(`Config updated: ${key} = ${input.checked}`);
            });

            toggleContainer.appendChild(input);
            toggleContainer.appendChild(slider);
            container.appendChild(label);
            container.appendChild(toggleContainer);

        } else {
            // Regular number input
            let input = document.createElement('input');
            input.type = type;
            input.value = config[key];
            input.step = step;
            input.style.width = "80px";
            input.style.color = "#fff";
            input.style.backgroundColor = "var(--yt-spec-brand-background-primary)";
            input.style.borderRadius = "5px";
            input.style.border = "1px inset #000";
            input.style.padding = "3px";
            input.title = tooltip;

            input.addEventListener('change', () => {
                let value = parseFloat(input.value);
                if (!isNaN(value)) {
                    config[key] = value;
                    if (onChange) onChange(value);
                    saveConfigToCookie();
                } else {
                    input.value = config[key];
                }
            });

            container.appendChild(label);
            container.appendChild(input);
        }

        return container;
    }
    function syncGainButton() {
        let label, bg, border;
        if (gainDisabled) {
            label = "Enable Gain (Current Video)";
            bg = "#008b0c"; border = "inset";
        } else if (musicDetected) {
            label = "Disable Music Check to Enable Gain";
            bg = "#008b0c"; border = "inset";
        } else {
            label = "Disable Gain (Current Video)";
            bg = "#8b0000"; border = "outset";
        }
        disableGainBtn.textContent = label;
        disableGainBtn.style.backgroundColor = bg;
        disableGainBtn.style.borderStyle = border;
    }

    // Add input fields to the config box
    configBox.appendChild(createInput("Target Loudness (dB):", "targetLoudnessDb", 'number', 'any',
                                      "Target loudness level (in decibels) you'd like videos normalized to."))

    configBox.appendChild(createInput("Max Gain:", "maxGain", 'number', 'any',
                                      "Maximum allowed volume boost multiplier.\nPrevents very quiet videos from becoming excessively loud."))

    configBox.appendChild(createInput("Smoothing Time (s):", "gainSmoothingTime", 'number', 'any',
                                      "Time in seconds to smoothly transition gain changes.\nAvoids sudden volume jumps when adjusting the gain."))

    configBox.appendChild(createInput("Ignore Stable Volume", "ignoreDRC", "checkbox", '',
                                      "Ignore YouTube's built-in Dynamic Range Compression when available.\nIgnoring tends to make videos louder than expected when Stable Volume is enabled.\nRecommend just turning Stable Volume off instead of using this, but it's your choice."))

    configBox.appendChild(createInput("Disable for Music", "attemptsongCheck", "checkbox", '',
                                      "Attempts to check if the current video is music and disables the autogain.\nAutogain is funky on music videos and doesn't work too well, so this is an attempt disabling it automatically for music.",
                                      async () => {
                                            await updateGainFromStats(false, true);
                                            syncGainButton();
                                        }))

    configBox.appendChild(createInput("Enable Compressor", "compressorEnabled", "checkbox", '',
                                      "Enable a dynamic range compressor to even out loud and soft parts.\nUseful for videos with inconsistent audio.\nEnable to tweak the compressor settings.",
                                      () => {
                                            compressorSettingsBox.style.display = config.compressorEnabled ? "block" : "none";
                                            connectGraph();

                                            let rect = overlay.getBoundingClientRect();
                                            configBox.style.left = `${rect.left + (rect.width - configBox.offsetWidth) / 2}px`;
                                            configBox.style.top  = `${window.scrollY + rect.top - configBox.offsetHeight - 20}px`;
                                        }));

    configBox.appendChild(compressorSettingsBox);
    compressorSettingsBox.appendChild(createInput("Threshold (dB):", "compressorThreshold", 'number', 'any', "Level in dBFS above which compression starts.\nAbout -2 acts as a peak limiter; -24 to -18 gives real compression.",
                                                                                                                                                                  () => applyCompressorConfig()));
    compressorSettingsBox.appendChild(createInput("Knee (dB):",      "compressorKnee",      'number', 'any', "Softness of transition into compression.",          () => applyCompressorConfig()));
    compressorSettingsBox.appendChild(createInput("Ratio:",          "compressorRatio",     'number', 'any', "Compression ratio. Larger = stronger compression.", () => applyCompressorConfig()));
    compressorSettingsBox.appendChild(createInput("Attack (s):",     "compressorAttack",    'number', 'any', "How quickly the compressor reacts.",                () => applyCompressorConfig()));
    compressorSettingsBox.appendChild(createInput("Release (s):",    "compressorRelease",   'number', 'any', "How quickly the compressor stops compressing.",     () => applyCompressorConfig()));


    // Toggle to Disable Gain for the current video
    let disableGainBtn = document.createElement('button');
    disableGainBtn.className = "disable-gain";
    syncGainButton();

    disableGainBtn.addEventListener('click', async () => {
        if (gainDisabled || musicDetected) {
            gainDisabled = false;
            musicOverride = true;
            await updateGainFromStats(false, true, true);
        } else {
            gainDisabled = true;
            gainNode.gain.value = 1;
            overlay.setOverlayText("🔇 Gain Disabled");
        }
        syncGainButton();
    });
    configBox.appendChild(disableGainBtn);

    // Toggle box visibility when clicking the overlay
    overlay.addEventListener("click", () => {
        if (configBox.style.display === "none") {
            configBox.style.display = "flex";
            let rect = overlay.getBoundingClientRect();
            let left = rect.left + (rect.width - configBox.offsetWidth) / 2
            configBox.style.left = `${left}px`;
            configBox.style.top = `${window.scrollY + rect.top - configBox.offsetHeight - 20}px`;
            syncGainButton();
        } else {
            configBox.style.display = "none";
            updateGainFromStats(false, true)
        }
    });

    // Set the overlay text
    overlay.setOverlayText(`🔊 Gain: Initialized...`);
}

// Main logic to hook into the video and apply audio gain dynamically
async function boostAudio() {
    if (debug) console.log("🔊 AutoGain: Begin boostAudio")

    // A short break to check for the video element
    video = await waitForElement('#movie_player video');
    if (!video) return;

    video.addEventListener("loadeddata", () => debounceGainUpdate("loadeddata"));
    video.addEventListener('play', () => { if (audioCtx.state === 'suspended') audioCtx.resume(); });

    // Runs everytime the video seeks, which resets the gain (not ideal if you disabled it for the video)
    // video.addEventListener("canplay", () => debounceGainUpdate("canplay"));

    // Save the found video as the current video to adjust the gain for
    currentVideo = video;
    gainDisabled = false;

    // Wait for video to play or be ready to play
    if (video.readyState < 1) {
        await new Promise(resolve => video.addEventListener("loadeddata", resolve, { once: true }));
    }

    await setupAudioGraph(currentVideo)
}

// Create the audio Nodes
const sources = new WeakMap(); // one MediaElementSource per <video>, ever
async function setupAudioGraph(video) {
    gainNode.gain.value = 1;

    let source = sources.get(video);
    if (!source) {
        source = audioCtx.createMediaElementSource(video);
        sources.set(video, source);
    }
    if (currentSource && currentSource !== source) currentSource.disconnect();

    source.connect(gainNode);   // connecting the same pair twice is a harmless no-op
    currentSource = source;

    connectGraph();
}

// Experimental Song Check Function
async function attemptSongCheck() {
    if (debug) console.log("🔊 AutoGain: Checking for Song")
    let details = document.getElementById('movie_player')?.getPlayerResponse()?.videoDetails;
    if (!details) return false;

    // Inital quick check using youtube's catagory system.
    if (document.getElementById('movie_player')?.getPlayerResponse()?.microformat?.playerMicroformatRenderer?.category === "Music") {
        console.log("%c🔊 AutoGain: Marked as Music: " + details.videoId, "font-weight: bold; color: lightgreen; font-size: 14px;");
        gainDisabled = false
        gainNode.gain.value = 1;
        return true;
    }

    // If it's music and not marked as music by youtube, then this is the secondary backup check.
    let title = (details.title || '').toLowerCase();
    let description = (details.shortDescription || '').toLowerCase();
    let keywords = details.keywords || [];

    let matches = 0;
    let matchDetails = [];

    // Check title.
    if (debug) console.log("🔊 AutoGain Songcheck: Checking Title:\n" + title)
    const titleTerms = ['song', 'music', 'rap'];
    let titleMatches = titleTerms.filter(term => {const regex = new RegExp(`\\b${term}\\b`, 'i'); return regex.test(title);});
    if (titleMatches.length > 0) {
        matches += titleMatches.length;
        titleMatches.forEach(term => {matchDetails.push(`T: "${term}"`)});
    }

    // Check description.
    if (debug) console.log("🔊 AutoGain Songcheck: Checking Description:\n" + description);
    const descriptionTerms = ['vocals', 'soundcloud', 'spotify', 'song', 'music', 'rap', 'instrumental'];
    let descriptionMatches = descriptionTerms.filter(term => {const regex = new RegExp(`\\b${term}\\b`, 'i'); return regex.test(description);});
    if (descriptionMatches.length > 0) {
        matches += descriptionMatches.length;
        descriptionMatches.forEach(term => {matchDetails.push(`D: "${term}"`)});
    }

    // Check keywords.
    if (debug) console.log("🔊 AutoGain Songcheck: Checking Keywords:\n" + keywords)
    let keywordMatches = keywords.filter(keyword =>keyword.toLowerCase().includes('song') || keyword.toLowerCase().includes('music'));
    if (keywordMatches.length > 0) {
        matches += keywordMatches.length;
        keywordMatches.forEach(keyword => {matchDetails.push(`K: "${keyword}"`)});
    }

    // Negative check: subtract 1 if "podcast" appears in the description
    if (/\bpodcast\b/i.test(description)) {
        matches -= 1;
        matchDetails.push('NEG: "podcast"');
    }

    console.log("%c🔊 AutoGain: Song check for: " + details.videoId + ` %c[${matches} matches]\n    ${matchDetails.length ? matchDetails.join(', ') : ''}`, "font-weight: bold; color: lightgreen; font-size: 14px;", "color: lightblue; font-size: 12px;");

    if (matches >= 3) {
        gainDisabled = false
        gainNode.gain.value = 1;
    }

    return matches >= 3;
}

// Updates the gain
async function updateGainFromStats(resetgain = false, smoothing = false, skipsongcheck = false, caller = null) {
    if (debug) console.log("🔊 AutoGain: Begin updateGain", {resetgain, smoothing, skipsongcheck, caller})

    let container = document.querySelector('.boost-container');
    let overlay = document.querySelector('.boost-overlay');
    if (!overlay) return;

    if (resetgain) {gainDisabled = false; musicOverride = false;}
    if (debug) console.log("🔊 AutoGain:", {gainDisabled, checkMusic, musicOverride})

    checkMusic = !skipsongcheck;
    musicDetected = false;
    if (checkMusic && config.attemptsongCheck && !musicOverride) {
        musicDetected = await attemptSongCheck();
        if (musicDetected) {
            overlay.setOverlayText("🔇 Music Detected");
            return;
        }
    }

    if (gainDisabled) {
        overlay.setOverlayText("🔇 Gain Disabled");
        return;
    }

    // Reset the overlay text
    overlay.setOverlayText(`🔊 Gain: Loading...`);
    if (debug) console.log("🔊 AutoGain: Gain Loading")

    // Open the stats for nerds and get the content loudness dB level
    if (debug) console.log("🔊 AutoGain: Await DB")

    // Get DB level from Stats For Nerds
    let dB = null;
    for (let i = 0; i < 4 && dB == null; i++) {
        dB = await fastLoudnessRead();
        if (dB == null) await new Promise(r => setTimeout(r, 500));
    }
    if (debug) console.log("🔊 AutoGain: Got dB: " + dB)

    // If the previous function returns null, then stop
    if (dB == null) {
        gainNode.gain.setTargetAtTime(1, audioCtx.currentTime, 0);
        overlay.setOverlayText("🔊 Gain: No Gain (Couldn't read DB)");
        return;
    }
    if (dB == "DRC") {overlay.setOverlayText(`🔊 Gain: Stable Volume Active`); return;}

    // Display the raw loudness on the overlay (This all happens so fast that you'll likely never see this)
    overlay.setOverlayText(`🔊 Gain: Content Loudness: ${dB} dB`);

    // Do the adjustment math
    let gainTarget = Math.pow(10, (config.targetLoudnessDb - dB) / 20);
    gainTarget = Math.min(gainTarget, config.maxGain);
    if (debug) console.log("🔊 AutoGain: Target Gain: " + gainTarget)

    // Apply the new adjusted gain smoothly over time
    if (smoothing) {
        gainNode.gain.setTargetAtTime(gainTarget, audioCtx.currentTime, config.gainSmoothingTime);
    } else {
        gainNode.gain.setTargetAtTime(gainTarget, audioCtx.currentTime, 0);
    }

    // Check if the adjusted gain to show if gain is being increased or decreased
    const appliedDb = 20 * Math.log10(gainTarget);   // after the maxGain clamp
    const sign = appliedDb > 0 ? '+' : '';
    if (debug) console.log("🔊 AutoGain: Gain " + sign)
    overlay.setOverlayText(Math.abs(appliedDb) < 0.005
                           ? `🔊 Gain: No Gain`
                           : `🔊 Gain: ${sign}${appliedDb.toFixed(2)} dB`);
}
