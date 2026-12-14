"use strict";

const TIME_ZONE = "America/Guayaquil";
const TEST_MODE = false;
const CALENDAR_YEAR = 2026;
const FIRST_DAY = 13;
const LAST_DAY = 25;
const DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;

const welcomeView = document.querySelector(".welcome");
const calendarView = document.querySelector("#calendar-view");
const calendarTitle = document.querySelector("#calendar-title");
const calendarGrid = document.querySelector("#calendar-grid");
const startButton = document.querySelector("#start-button");
const backgroundMusic = document.querySelector("#background-music");
const surpriseDialog = document.querySelector("#surprise-dialog");
const closeDialogButton = document.querySelector("#close-dialog");
const surpriseDate = document.querySelector("#surprise-date");
const surpriseTitle = document.querySelector("#surprise-title");
const surpriseMessage = document.querySelector("#surprise-message");
const openGiftButton = document.querySelector("#open-gift");
const loveLetter = document.querySelector("#love-letter");
const prizeGame = document.querySelector("#prize-game");
const prizeForm = document.querySelector("#prize-form");
const prizeAnswer = document.querySelector("#prize-answer");
const prizeFeedback = document.querySelector("#prize-feedback");
const prizeTicket = document.querySelector("#prize-ticket");
const claimPrizeButton = document.querySelector("#claim-prize");
const claimStatus = document.querySelector("#claim-status");
const prizeCountdown = document.querySelector("#prize-countdown");
const prizeTimeRemaining = document.querySelector("#prize-time-remaining");
const surpriseCountdown = document.querySelector("#surprise-countdown");
const musicDedication = document.querySelector("#music-dedication");
const countdownValues = Object.fromEntries(
	[...surpriseCountdown.querySelectorAll("[data-countdown]")]
		.map((element) => [element.dataset.countdown, element])
);
const SURPRISE_PLACEHOLDER = "Muy pronto encontrarás aquí un detalle hecho con mucho amor. ♡";
const PRIZE_STORAGE_KEY = "advent-calendar-prize-claimed-at-2026";

let countdownIntervalId = null;
let activeCalendarDay = null;
let backgroundMusicStarted = false;

const MUSIC_INITIAL_VOLUME = 0.35;
const MUSIC_TARGET_VOLUME = 0.75;
const MUSIC_FADE_DURATION = 6000;

const guayaquilDateTime = new Intl.DateTimeFormat("en-US", {
	timeZone: TIME_ZONE,
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit",
	second: "2-digit",
	hourCycle: "h23"
});

function getGuayaquilDateParts(date = new Date()) {
	return Object.fromEntries(
		guayaquilDateTime
			.formatToParts(date)
			.filter((part) => part.type !== "literal")
			.map((part) => [part.type, Number(part.value)])
	);
}

function isDayUnlocked(day) {
	return TEST_MODE || Date.now() >= getUnlockTimestamp(day);
}

function getGuayaquilOffset(timestamp) {
	const parts = getGuayaquilDateParts(new Date(timestamp));
	const localTimestamp = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
	return localTimestamp - Math.floor(timestamp / 1000) * 1000;
}

function getUnlockTimestamp(day) {
	const localMidnightAsUtc = Date.UTC(CALENDAR_YEAR, 11, day);
	let timestamp = localMidnightAsUtc;

	for (let attempt = 0; attempt < 3; attempt += 1) {
		timestamp = localMidnightAsUtc - getGuayaquilOffset(timestamp);
	}

	return timestamp;
}

function stopCountdown() {
	if (countdownIntervalId !== null) {
		window.clearInterval(countdownIntervalId);
		countdownIntervalId = null;
	}
}

function updateCountdown(day, unlockTimestamp) {
	const remainingMilliseconds = unlockTimestamp - Date.now();
	const remainingSeconds = Math.max(0, Math.ceil(remainingMilliseconds / 1000));
	const values = {
		days: Math.floor(remainingSeconds / 86400),
		hours: Math.floor((remainingSeconds % 86400) / 3600),
		minutes: Math.floor((remainingSeconds % 3600) / 60),
		seconds: remainingSeconds % 60
	};

	for (const [unit, value] of Object.entries(values)) {
		countdownValues[unit].textContent = String(value).padStart(2, "0");
	}

	if (remainingMilliseconds <= 0) {
		stopCountdown();
		surpriseMessage.textContent = "¡Ya llegó su momento! La sorpresa está desbloqueada. Cierra esta ventana y vuelve a tocar el día. ♡";
		renderCalendar();
		return;
	}

	if (isDayUnlocked(day)) {
		stopCountdown();
		surpriseMessage.textContent = "¡Ya llegó su momento! La sorpresa está desbloqueada. Cierra esta ventana y vuelve a tocar el día. ♡";
		renderCalendar();
	}
}

function setSurpriseDate(day) {
	const calendarDay = getCalendarDayNumber(day);
	surpriseDate.textContent = `Día ${calendarDay} · ${day} de diciembre de ${CALENDAR_YEAR}`;
}

function getCalendarDayNumber(day) {
	return day - FIRST_DAY + 1;
}

function resetSurpriseContent() {
	stopCountdown();
	activeCalendarDay = null;
	surpriseDialog.classList.remove("surprise-dialog--wide");
	surpriseDialog.classList.remove("surprise-dialog--music");
	openGiftButton.hidden = true;
	loveLetter.hidden = true;
	prizeGame.hidden = true;
	prizeTicket.hidden = true;
	musicDedication.hidden = true;
	prizeTicket.classList.remove("prize-ticket--unlocked");
	prizeForm.hidden = false;
	prizeForm.querySelector("button[type='submit']").disabled = false;
	prizeAnswer.value = "";
	prizeFeedback.textContent = "";
	claimPrizeButton.hidden = true;
	claimPrizeButton.disabled = false;
	claimStatus.hidden = true;
	claimStatus.textContent = "";
	prizeCountdown.hidden = true;
	prizeTimeRemaining.textContent = "";
	surpriseMessage.hidden = false;
	surpriseMessage.textContent = SURPRISE_PLACEHOLDER;
	surpriseTitle.hidden = false;
	surpriseTitle.textContent = "Una sorpresa para ti";
	surpriseCountdown.hidden = true;
	prizeGame.setAttribute("aria-labelledby", "prize-question");
}

function showUnlockedSurprise(day) {
	resetSurpriseContent();
	setSurpriseDate(day);
	activeCalendarDay = getCalendarDayNumber(day);
	openGiftButton.hidden = activeCalendarDay !== 1 && activeCalendarDay !== 2 && activeCalendarDay !== 3;

	if (activeCalendarDay === 1) {
		surpriseTitle.textContent = "Para ti, mi amor ♡";
		surpriseMessage.textContent = "Preparé una pequeña carta con mucho cariño para ti.";
	} else if (activeCalendarDay === 2) {
		surpriseDialog.classList.add("surprise-dialog--wide");
		surpriseTitle.textContent = "Un premio para ti";
		surpriseMessage.textContent = "Descubre la respuesta y desbloquea tu ticket de premio.";
	} else if (activeCalendarDay === 3) {
		surpriseTitle.textContent = "Una dedicatoria musical";
		surpriseMessage.textContent = "Hay una canción que quería compartir contigo.";
	}

	surpriseDialog.showModal();
}

function showCountdownSurprise(day) {
	resetSurpriseContent();
	setSurpriseDate(day);
	surpriseTitle.textContent = "Tu sorpresa te espera";
	surpriseMessage.textContent = "¡Esta sorpresa todavía está esperando su momento! 🎁";
	surpriseCountdown.hidden = false;
	surpriseDialog.showModal();

	const unlockTimestamp = getUnlockTimestamp(day);
	updateCountdown(day, unlockTimestamp);
	if (unlockTimestamp > Date.now()) {
		countdownIntervalId = window.setInterval(() => updateCountdown(day, unlockTimestamp), 1000);
	}
}

function openDay(day) {
	if (isDayUnlocked(day)) {
		showUnlockedSurprise(day);
	} else {
		showCountdownSurprise(day);
	}
}

function normalizeAnswer(answer) {
	return answer
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLocaleLowerCase("es")
		.trim()
		.replace(/\s+/g, " ")
		.replace(/^en\s+/, "");
}

function getPrizeClaimTimestamp() {
	try {
		const storedTimestamp = window.localStorage.getItem(PRIZE_STORAGE_KEY);
		if (storedTimestamp === null) {
			return { available: true, timestamp: null };
		}

		const timestamp = Number(storedTimestamp);
		return Number.isFinite(timestamp) && timestamp > 0
			? { available: true, timestamp }
			: { available: false, timestamp: null };
	} catch {
		return { available: false, timestamp: null };
	}
}

function updatePrizeCountdown(claimedAt) {
	const remainingMilliseconds = claimedAt + DAY_IN_MILLISECONDS - Date.now();
	const remainingSeconds = Math.max(0, Math.ceil(remainingMilliseconds / 1000));
	const hours = Math.floor(remainingSeconds / 3600);
	const minutes = Math.floor((remainingSeconds % 3600) / 60);
	const seconds = remainingSeconds % 60;

	if (remainingMilliseconds <= 0) {
		prizeTimeRemaining.textContent = "Las 24 horas del premio han terminado.";
		stopCountdown();
		return;
	}

	prizeTimeRemaining.textContent = `Tiempo restante: ${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function showPrizeTicket(claimedAt = null) {
	prizeForm.hidden = true;
	prizeTicket.hidden = false;
	prizeGame.setAttribute("aria-labelledby", "ticket-admit");
	prizeTicket.classList.remove("prize-ticket--unlocked");
	window.requestAnimationFrame(() => prizeTicket.classList.add("prize-ticket--unlocked"));
	claimPrizeButton.hidden = claimedAt !== null;
	claimPrizeButton.disabled = false;
	claimStatus.hidden = claimedAt === null;
	prizeCountdown.hidden = claimedAt === null;

	if (claimedAt !== null) {
		claimStatus.textContent = "¡Premio reclamado! ♡ Las 24 horas empezaron a contar.";
		updatePrizeCountdown(claimedAt);
		if (claimedAt + DAY_IN_MILLISECONDS > Date.now()) {
			countdownIntervalId = window.setInterval(() => updatePrizeCountdown(claimedAt), 1000);
		}
	}
}

function openGiftContent() {
	if (activeCalendarDay !== 1 && activeCalendarDay !== 2 && activeCalendarDay !== 3) {
		return;
	}

	openGiftButton.hidden = true;
	surpriseMessage.hidden = true;

	if (activeCalendarDay === 1) {
		loveLetter.hidden = false;
		loveLetter.focus();
		return;
	}

	if (activeCalendarDay === 2) {
		prizeGame.hidden = false;
		prizeGame.setAttribute("aria-labelledby", "prize-question");
		const claim = getPrizeClaimTimestamp();
		if (!claim.available) {
			prizeFeedback.textContent = "No se pudo consultar el estado guardado del premio. Activa el almacenamiento del navegador e inténtalo de nuevo.";
			prizeForm.querySelector("button[type='submit']").disabled = true;
			return;
		}

		if (claim.timestamp !== null) {
			showPrizeTicket(claim.timestamp);
		} else {
			prizeForm.querySelector("button[type='submit']").disabled = false;
			prizeAnswer.focus();
		}
	}

	if (activeCalendarDay === 3) {
		surpriseDialog.classList.add("surprise-dialog--music");
		surpriseTitle.hidden = true;
		musicDedication.hidden = false;
	}
}

function createDayButton(day) {
	const unlocked = isDayUnlocked(day);
	const finalDay = day === LAST_DAY;
	const button = document.createElement("button");
	button.type = "button";
	button.className = `calendar-day ${unlocked ? "calendar-day--open" : "calendar-day--locked"}${finalDay ? " calendar-day--final" : ""}`;
	button.dataset.day = String(day);
	button.setAttribute("aria-haspopup", "dialog");
	button.setAttribute(
		"aria-label",
		`Día ${day} de diciembre${finalDay ? ", día especial" : ""}: ${unlocked ? "desbloqueado, abrir sorpresa" : "bloqueado, ver cuenta regresiva"}`
	);

	if (finalDay) {
		const ribbon = document.createElement("span");
		ribbon.className = "calendar-day__ribbon";
		ribbon.setAttribute("aria-hidden", "true");
		ribbon.textContent = "Final";
		button.append(ribbon);
	}

	const number = document.createElement("span");
	number.className = "calendar-day__number";
	number.textContent = String(day);
	button.append(number);

	const month = document.createElement("span");
	month.className = "calendar-day__month";
	month.textContent = "DIC";
	button.append(month);

	const state = document.createElement("span");
	state.className = "calendar-day__state";
	if (unlocked) {
		const star = document.createElement("span");
		star.className = "calendar-day__star";
		star.setAttribute("aria-hidden", "true");
		star.textContent = "✦";
		state.append(star, document.createTextNode("Abierto"));
	} else {
		const lock = document.createElement("span");
		lock.className = "calendar-day__lock";
		lock.setAttribute("aria-hidden", "true");
		state.append(lock, document.createTextNode("Bloqueado"));
	}
	button.append(state);

	return button;
}

function renderCalendar() {
	const days = [];
	for (let day = FIRST_DAY; day <= LAST_DAY; day += 1) {
		days.push(createDayButton(day));
	}
	calendarGrid.replaceChildren(...days);
}

function syncView() {
	const showCalendar = window.location.hash === "#calendario";
	welcomeView.hidden = showCalendar;
	calendarView.hidden = !showCalendar;

	if (showCalendar) {
		renderCalendar();
		calendarTitle.focus({ preventScroll: true });
	}
}

function millisecondsUntilGuayaquilMidnight() {
	const now = new Date();
	const parts = getGuayaquilDateParts(now);
	const elapsedToday = ((parts.hour * 60 + parts.minute) * 60 + parts.second) * 1000 + now.getMilliseconds();
	return DAY_IN_MILLISECONDS - elapsedToday;
}

function scheduleMidnightRefresh() {
	window.setTimeout(() => {
		renderCalendar();
		scheduleMidnightRefresh();
	}, millisecondsUntilGuayaquilMidnight() + 50);
}

function fadeInBackgroundMusic() {
	const fadeStartedAt = window.performance.now();

	function updateVolume(timestamp) {
		const progress = Math.min((timestamp - fadeStartedAt) / MUSIC_FADE_DURATION, 1);
		backgroundMusic.volume = MUSIC_INITIAL_VOLUME + (MUSIC_TARGET_VOLUME - MUSIC_INITIAL_VOLUME) * progress;

		if (progress < 1) {
			window.requestAnimationFrame(updateVolume);
		}
	}

	window.requestAnimationFrame(updateVolume);
}

function startBackgroundMusic() {
	if (backgroundMusicStarted) {
		return;
	}

	backgroundMusic.volume = MUSIC_INITIAL_VOLUME;
	let playback;
	try {
		playback = backgroundMusic.play();
	} catch (error) {
		console.error("No se pudo iniciar la música de fondo.", error);
		return;
	}

	backgroundMusicStarted = true;
	if (playback && typeof playback.then === "function") {
		playback.then(fadeInBackgroundMusic).catch((error) => {
			backgroundMusicStarted = false;
			backgroundMusic.volume = MUSIC_INITIAL_VOLUME;
			console.error("No se pudo iniciar la música de fondo.", error);
		});
	} else {
		fadeInBackgroundMusic();
	}
}

backgroundMusic.addEventListener("error", () => {
	console.error("No se pudo cargar la música de fondo.", backgroundMusic.error);
});

startButton.addEventListener("click", () => {
	startBackgroundMusic();
	if (window.location.hash !== "#calendario") {
		window.location.hash = "calendario";
	}
});

calendarGrid.addEventListener("click", (event) => {
	const dayButton = event.target.closest("button[data-day]");
	if (!dayButton) {
		return;
	}

	openDay(Number(dayButton.dataset.day));
});

closeDialogButton.addEventListener("click", () => surpriseDialog.close());
openGiftButton.addEventListener("click", openGiftContent);
prizeForm.addEventListener("submit", (event) => {
	event.preventDefault();
	const answer = normalizeAnswer(prizeAnswer.value);

	if (answer === "la piazza" || answer === "gran piazza") {
		prizeFeedback.textContent = "¡Correcto! Tu premio se está desbloqueando…";
		showPrizeTicket();
		return;
	}

	prizeFeedback.textContent = "Casi, mi amor. ¡Inténtalo de nuevo! ♡";
	prizeAnswer.focus();
});
claimPrizeButton.addEventListener("click", () => {
	const claim = getPrizeClaimTimestamp();
	if (!claim.available) {
		claimStatus.hidden = false;
		claimStatus.textContent = "No se pudo guardar el reclamo. Activa el almacenamiento del navegador e inténtalo de nuevo.";
		return;
	}

	if (claim.timestamp !== null) {
		showPrizeTicket(claim.timestamp);
		return;
	}

	const claimedAt = Date.now();
	try {
		window.localStorage.setItem(PRIZE_STORAGE_KEY, String(claimedAt));
	} catch {
		claimStatus.hidden = false;
		claimStatus.textContent = "No se pudo guardar el reclamo. Activa el almacenamiento del navegador e inténtalo de nuevo.";
		return;
	}

	claimPrizeButton.disabled = true;
	showPrizeTicket(claimedAt);
});
surpriseDialog.addEventListener("close", stopCountdown);
surpriseDialog.addEventListener("click", (event) => {
	if (event.target === surpriseDialog) {
		surpriseDialog.close();
	}
});
window.addEventListener("hashchange", syncView);

renderCalendar();
syncView();
scheduleMidnightRefresh();
