"use strict";

const TIME_ZONE = "America/Guayaquil";
const TEST_MODE = false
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
const loveCards = document.querySelector("#love-cards");
const loveCardsGrid = document.querySelector("#love-cards-grid");
const loveCardsStatus = document.querySelector("#love-cards-status");
const loveCardsFinal = document.querySelector("#love-cards-final");
const blindDate = document.querySelector("#blind-date");
const blindDateForm = document.querySelector("#blind-date-form");
const blindDateAnswer = document.querySelector("#blind-date-answer");
const blindDateFeedback = document.querySelector("#blind-date-feedback");
const blindDateGifts = document.querySelector("#blind-date-gifts");
const blindDatePrize = document.querySelector("#blind-date-prize");
const christmasRun = document.querySelector("#christmas-run");
const christmasRunScene = document.querySelector("#christmas-run-scene");
const christmasRunPlayer = document.querySelector("#christmas-run-player");
const christmasRunScore = document.querySelector("#christmas-run-score");
const christmasRunRecord = document.querySelector("#christmas-run-record");
const christmasRunFinalScore = document.querySelector("#christmas-run-final-score");
const christmasRunStartScreen = document.querySelector("#christmas-run-start-screen");
const christmasRunGameOver = document.querySelector("#christmas-run-game-over");
const christmasRunStartButton = document.querySelector("#christmas-run-start");
const christmasRunRetryButton = document.querySelector("#christmas-run-retry");
const christmasRunMilestone = document.querySelector("#christmas-run-milestone");
const christmasRunStatus = document.querySelector("#christmas-run-status");
const christmasRunObstacles = [...christmasRun.querySelectorAll("[data-obstacle]")].map((element) => ({
	element,
	x: 0,
	width: 0,
	height: 0,
	bottom: 0,
	active: false
}));
const countdownValues = Object.fromEntries(
	[...surpriseCountdown.querySelectorAll("[data-countdown]")]
		.map((element) => [element.dataset.countdown, element])
);
const SURPRISE_PLACEHOLDER = "Muy pronto encontrarás aquí un detalle hecho con mucho amor. ♡";
const PRIZE_STORAGE_KEY = "advent-calendar-prize-claimed-at-2026";
const LOVE_CARDS_STORAGE_KEY = "advent-calendar-day-4-discovered-cards-2026";
const BLIND_DATE_STORAGE_KEY = "advent-calendar-day-5-blind-date-2026";
const CHRISTMAS_RUN_RECORD_KEY = "advent-calendar-day-6-christmas-run-record-2026";
const CHRISTMAS_RUN_SPRITE_PATHS = [
	"public/images/sprites/images/Sin-título-1_01.png",
	"public/images/sprites/images/Sin-título-1_02.png",
	"public/images/sprites/images/Sin-título-1_03.png",
	"public/images/sprites/images/Sin-título-1_04.png",
	"public/images/sprites/images/Sin-título-1_05.png",
	"public/images/sprites/images/Sin-título-1_06.png",
	"public/images/sprites/images/Sin-título-1_07.png",
	"public/images/sprites/images/Sin-título-1_08.png",
	"public/images/sprites/images/Sin-título-1_09.png",
	"public/images/sprites/images/Sin-título-1_10.png",
	"public/images/sprites/images/Sin-título-1_11.png",
	"public/images/sprites/images/Sin-título-1_12.png",
	"public/images/sprites/images/Sin-título-1_13.png",
	"public/images/sprites/images/Sin-título-1_14.png",
	"public/images/sprites/images/Sin-título-1_15.png",
	"public/images/sprites/images/Sin-título-1_16.png",
	"public/images/sprites/images/Sin-título-1_17.png",
	"public/images/sprites/images/Sin-título-1_18.png"
];
const CHRISTMAS_RUN_FRAMES = {
	run: CHRISTMAS_RUN_SPRITE_PATHS.slice(0, 6),
	jump: CHRISTMAS_RUN_SPRITE_PATHS.slice(6, 12),
	crash: CHRISTMAS_RUN_SPRITE_PATHS.slice(12, 18)
};
const CHRISTMAS_RUN_VISIBLE_BOUNDS = new Map([
	[CHRISTMAS_RUN_SPRITE_PATHS[0], { top: 80, bottom: 46 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[1], { top: 82, bottom: 49 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[2], { top: 82, bottom: 54 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[3], { top: 78, bottom: 56 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[4], { top: 78, bottom: 52 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[5], { top: 80, bottom: 50 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[6], { top: 101, bottom: 48 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[7], { top: 89, bottom: 49 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[8], { top: 61, bottom: 90 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[9], { top: 25, bottom: 114 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[10], { top: 65, bottom: 83 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[11], { top: 117, bottom: 27 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[12], { top: 32, bottom: 82 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[13], { top: 61, bottom: 79 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[14], { top: 55, bottom: 66 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[15], { top: 90, bottom: 81 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[16], { top: 98, bottom: 71 }],
	[CHRISTMAS_RUN_SPRITE_PATHS[17], { top: 149, bottom: 70 }]
]);
const CHRISTMAS_RUN_SPRITES = new Map(
	CHRISTMAS_RUN_SPRITE_PATHS.map((path) => {
		const image = new Image();
		image.decoding = "async";
		return [path, image];
	})
);
const LOVE_CARD_DEDICATIONS = [
	{
		title: "Tu cabello",
		message: "Me encanta tu cabello ondulado y ese color naranja tan bonito. Es una de esas cosas que te hacen tan tú, y que siempre me encanta mirar."
	},
	{
		title: "Tu forma de ser",
		message: "Me encanta tu personalidad, tu humor y esa manera tan tuya de hacerme reír. Contigo hasta los momentos más sencillos pueden convertirse en momentos especiales."
	},
	{
		title: "Tus ojitos",
		message: "Me encantan tus ojos, pero sobre todo cómo me miras y cómo se te achinan. No sé si te das cuenta, pero hay algo en esa mirada que me tiene completamente enamorado."
	},
	{
		title: "Tus abrazos",
		message: "Me encanta cuando me abrazas. Hay algo en estar entre tus brazos que me hace sentir tranquilo, querido y justo donde quiero estar."
	},
	{
		title: "Tus detalles",
		message: "Me encanta lo detallista que eres y cómo te preocupas por esas pequeñas cosas. Son gestos que quizás parecen simples, pero que para mí significan muchísimo."
	},
	{
		title: "Tu esfuerzo",
		message: "Admiro mucho lo mucho que te esfuerzas. Me gusta verte dar lo mejor de ti, perseguir lo que quieres y ponerle corazón a las cosas que haces."
	},
	{
		title: "Simplemente tú",
		message: "Y, por encima de todo, amo tu forma de ser. No quisiera que fueras diferente, porque precisamente todas esas pequeñas cosas que te hacen ser tú son las que me hacen elegirte y enamorarme cada día."
	}
];

let countdownIntervalId = null;
let activeCalendarDay = null;
let backgroundMusicStarted = false;
const discoveredLoveCards = new Set();
const christmasRunGame = {
	state: "ready",
	score: 0,
	record: 0,
	persistedRecord: 0,
	distance: 0,
	speed: 310,
	sceneWidth: 0,
	sceneHeight: 0,
	playerX: 0,
	playerWidth: 0,
	playerHeight: 0,
	playerBottom: 0,
	jumpHeight: 0,
	jumpElapsed: 0,
	runElapsed: 0,
	spawnTimer: 1.05,
	nextObstacle: 0,
	crashElapsed: 0,
	lastFrame: null,
	currentSprite: "",
	animationId: null,
	milestoneShown: false,
	milestoneTimeoutId: null,
	spritesReady: false,
	recordLoaded: false
};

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

function setChristmasRunSprite(path) {
	if (christmasRunGame.currentSprite === path) {
		return;
	}

	christmasRunPlayer.src = path;
	christmasRunGame.currentSprite = path;
}

function preloadChristmasRunSprites() {
	const requests = CHRISTMAS_RUN_SPRITE_PATHS.map((path) => {
		const image = CHRISTMAS_RUN_SPRITES.get(path);
		return new Promise((resolve) => {
			image.addEventListener("load", () => resolve({ path, loaded: true }), { once: true });
			image.addEventListener("error", () => resolve({ path, loaded: false }), { once: true });
			image.src = path;

			if (image.complete) {
				resolve({ path, loaded: image.naturalWidth > 0 });
			}
		});
	});

	Promise.all(requests).then((results) => {
		const failedSprites = results.filter((result) => !result.loaded).map((result) => result.path);
		christmasRunGame.spritesReady = failedSprites.length === 0;
		christmasRunStartButton.disabled = !christmasRunGame.spritesReady;

		if (failedSprites.length > 0) {
			console.error("No se pudieron cargar los sprites del juego.", failedSprites);
			christmasRunStatus.textContent = `No se pudieron cargar estos sprites: ${failedSprites.join(", ")}`;
			return;
		}

		if (christmasRunStatus.textContent === "Cargando los 18 sprites…") {
			christmasRunStatus.textContent = "";
		}
		setChristmasRunSprite(CHRISTMAS_RUN_FRAMES.run[0]);
	});
}

function updateChristmasRunRecordDisplay() {
	christmasRunRecord.value = String(christmasRunGame.record);
	christmasRunRecord.textContent = String(christmasRunGame.record);
}

function loadChristmasRunRecord() {
	if (christmasRunGame.recordLoaded) {
		return;
	}

	christmasRunGame.recordLoaded = true;
	try {
		const savedRecord = window.localStorage.getItem(CHRISTMAS_RUN_RECORD_KEY);
		if (savedRecord !== null) {
			const record = Number(savedRecord);
			if (!Number.isSafeInteger(record) || record < 0) {
				throw new Error("El récord guardado no es un número entero válido.");
			}
			christmasRunGame.record = record;
			christmasRunGame.persistedRecord = record;
		}
		updateChristmasRunRecordDisplay();
	} catch (error) {
		console.error("No se pudo leer el récord del día 6.", error);
		christmasRunStatus.textContent = "No se pudo leer el récord guardado. Puedes jugar, pero quizá no se conserve tu puntuación.";
	}
}

function saveChristmasRunRecord() {
	try {
		window.localStorage.setItem(CHRISTMAS_RUN_RECORD_KEY, String(christmasRunGame.record));
		christmasRunGame.persistedRecord = christmasRunGame.record;
		return true;
	} catch (error) {
		console.error("No se pudo guardar el récord del día 6.", error);
		christmasRunStatus.textContent = "No se pudo guardar el récord. Activa el almacenamiento del navegador e inténtalo de nuevo.";
		return false;
	}
}

function stopChristmasRunLoop() {
	if (christmasRunGame.animationId !== null) {
		window.cancelAnimationFrame(christmasRunGame.animationId);
		christmasRunGame.animationId = null;
	}
	christmasRunGame.lastFrame = null;
}

function resetChristmasRun() {
	stopChristmasRunLoop();
	if (christmasRunGame.milestoneTimeoutId !== null) {
		window.clearTimeout(christmasRunGame.milestoneTimeoutId);
		christmasRunGame.milestoneTimeoutId = null;
	}

	christmasRunGame.state = "ready";
	christmasRunGame.score = 0;
	christmasRunGame.distance = 0;
	christmasRunGame.speed = 310;
	christmasRunGame.jumpHeight = 0;
	christmasRunGame.jumpElapsed = -1;
	christmasRunGame.runElapsed = 0;
	christmasRunGame.spawnTimer = 1.05;
	christmasRunGame.nextObstacle = 0;
	christmasRunGame.crashElapsed = 0;
	christmasRunGame.milestoneShown = false;
	christmasRunScore.value = "0";
	christmasRunScore.textContent = "0";
	christmasRunFinalScore.value = "0";
	christmasRunFinalScore.textContent = "0";
	christmasRunStartScreen.hidden = false;
	christmasRunGameOver.hidden = true;
	christmasRunMilestone.hidden = true;
	christmasRunStartButton.disabled = !christmasRunGame.spritesReady;
	christmasRunScene.classList.remove("christmas-run__scene--running");
	christmasRunScene.style.setProperty("--ground-shift", "0px");
	christmasRunPlayer.style.transform = "translate3d(0, 0, 0)";
	christmasRunObstacles.forEach((obstacle) => {
		obstacle.active = false;
		obstacle.element.hidden = true;
		obstacle.element.style.transform = "translate3d(0, 0, 0)";
	});
	setChristmasRunSprite(CHRISTMAS_RUN_FRAMES.run[0]);
	updateChristmasRunRecordDisplay();
}

function updateChristmasRunMetrics() {
	christmasRunGame.sceneWidth = christmasRunScene.clientWidth;
	christmasRunGame.sceneHeight = christmasRunScene.clientHeight;
	christmasRunGame.playerWidth = christmasRunPlayer.offsetWidth;
	christmasRunGame.playerHeight = christmasRunPlayer.offsetHeight;
	christmasRunGame.playerX = Number.parseFloat(window.getComputedStyle(christmasRunPlayer).left) || 0;
	christmasRunGame.playerBottom = Number.parseFloat(window.getComputedStyle(christmasRunPlayer).bottom) || 0;
}

function startChristmasRun() {
	if (activeCalendarDay !== 6 || !surpriseDialog.open || christmasRun.hidden) {
		return;
	}
	if (!christmasRunGame.spritesReady) {
		christmasRunStatus.textContent = "Espera a que se carguen todos los sprites antes de jugar.";
		return;
	}

	resetChristmasRun();
	updateChristmasRunMetrics();
	if (christmasRunGame.sceneWidth === 0 || christmasRunGame.sceneHeight === 0 || christmasRunGame.playerWidth === 0) {
		christmasRunStatus.textContent = "No se pudo medir el área de juego. Cierra y vuelve a abrir el regalo del Día 6.";
		return;
	}

	christmasRunGame.state = "running";
	christmasRunGame.spawnTimer = 1.05;
	christmasRunStartScreen.hidden = true;
	christmasRunScene.classList.add("christmas-run__scene--running");
	christmasRunScene.focus({ preventScroll: true });
	christmasRunGame.animationId = window.requestAnimationFrame(updateChristmasRun);
}

function spawnChristmasRunObstacle() {
	const obstacle = christmasRunObstacles.find((item) => !item.active);
	if (!obstacle) {
		christmasRunGame.spawnTimer = 0.25;
		return;
	}

	obstacle.active = true;
	obstacle.element.hidden = false;
	obstacle.width = obstacle.element.offsetWidth;
	obstacle.height = obstacle.element.offsetHeight;
	obstacle.bottom = Number.parseFloat(window.getComputedStyle(obstacle.element).bottom) || 0;
	obstacle.x = christmasRunGame.sceneWidth + 12;
	obstacle.element.style.transform = `translate3d(${obstacle.x}px, 0, 0)`;
	christmasRunGame.nextObstacle += 1;
}

function hasChristmasRunCollision(obstacle) {
	const playerLeft = christmasRunGame.playerX + christmasRunGame.playerWidth * 0.2;
	const playerRight = christmasRunGame.playerX + christmasRunGame.playerWidth * 0.8;
	const sprite = CHRISTMAS_RUN_SPRITES.get(christmasRunGame.currentSprite);
	const visibleBounds = CHRISTMAS_RUN_VISIBLE_BOUNDS.get(christmasRunGame.currentSprite);
	const spriteScale = christmasRunGame.playerHeight / sprite.naturalHeight;
	const playerBottom = christmasRunGame.sceneHeight
		- christmasRunGame.playerBottom
		- christmasRunGame.jumpHeight
		- visibleBounds.bottom * spriteScale;
	const playerTop = christmasRunGame.sceneHeight
		- christmasRunGame.playerBottom
		- christmasRunGame.jumpHeight
		- christmasRunGame.playerHeight
		+ visibleBounds.top * spriteScale;
	const obstacleLeft = obstacle.x + obstacle.width * 0.12;
	const obstacleRight = obstacle.x + obstacle.width * 0.88;
	const obstacleTop = christmasRunGame.sceneHeight - obstacle.bottom - obstacle.height;
	const obstacleBottom = christmasRunGame.sceneHeight - obstacle.bottom;

	return playerRight > obstacleLeft
		&& playerLeft < obstacleRight
		&& playerBottom > obstacleTop + 7
		&& playerTop < obstacleBottom - 7;
}

function beginChristmasRunCrash() {
	christmasRunGame.state = "crashing";
	christmasRunGame.crashElapsed = 0;
	christmasRunGame.jumpHeight = 0;
	christmasRunGame.jumpElapsed = -1;
	christmasRunPlayer.style.transform = "translate3d(0, 0, 0)";
	setChristmasRunSprite(CHRISTMAS_RUN_FRAMES.crash[0]);
	saveChristmasRunRecord();
}

function finishChristmasRunCrash() {
	christmasRunGame.state = "gameover";
	christmasRunScene.classList.remove("christmas-run__scene--running");
	christmasRunFinalScore.value = String(christmasRunGame.score);
	christmasRunFinalScore.textContent = String(christmasRunGame.score);
	christmasRunGameOver.hidden = false;
	christmasRunRetryButton.focus({ preventScroll: true });
}

function updateChristmasRun(timestamp) {
	if (activeCalendarDay !== 6 || !surpriseDialog.open || christmasRun.hidden) {
		stopChristmasRunLoop();
		return;
	}

	const game = christmasRunGame;
	const delta = game.lastFrame === null ? 0 : Math.min((timestamp - game.lastFrame) / 1000, 0.05);
	game.lastFrame = timestamp;

	if (game.state === "running") {
		game.distance += game.speed * delta;
		game.score = Math.floor(game.distance / 130);
		game.speed = Math.min(520, 310 + game.score * 1.35);
		christmasRunScore.value = String(game.score);
		christmasRunScore.textContent = String(game.score);

		if (game.score > game.record) {
			game.record = game.score;
			updateChristmasRunRecordDisplay();
			if (game.record - game.persistedRecord >= 5) {
				saveChristmasRunRecord();
			}
		}

		if (game.score >= 100 && !game.milestoneShown) {
			game.milestoneShown = true;
			christmasRunMilestone.hidden = false;
			game.milestoneTimeoutId = window.setTimeout(() => {
				christmasRunMilestone.hidden = true;
				game.milestoneTimeoutId = null;
			}, 4000);
		}

		game.runElapsed += delta;
		if (game.jumpElapsed >= 0) {
			game.jumpElapsed += delta;
			const jumpDuration = 0.7;
			const ascentDuration = 0.31;
			const descentDuration = jumpDuration - ascentDuration;
			const progress = Math.min(game.jumpElapsed / jumpDuration, 1);
			const peak = Math.min(109, game.sceneHeight * 0.43);
			const initialVelocity = 2 * peak / ascentDuration;
			if (game.jumpElapsed <= ascentDuration) {
				const gravity = initialVelocity / ascentDuration;
				game.jumpHeight = Math.max(0, initialVelocity * game.jumpElapsed - 0.5 * gravity * game.jumpElapsed ** 2);
			} else {
				const fallElapsed = game.jumpElapsed - ascentDuration;
				const gravity = 2 * peak / descentDuration ** 2;
				game.jumpHeight = Math.max(0, peak - 0.5 * gravity * fallElapsed ** 2);
			}
			const jumpFrame = Math.min(5, Math.floor(progress * 6));
			setChristmasRunSprite(CHRISTMAS_RUN_FRAMES.jump[jumpFrame]);
			christmasRunPlayer.style.transform = `translate3d(0, ${-game.jumpHeight}px, 0)`;
			if (progress >= 1) {
				game.jumpElapsed = -1;
				game.jumpHeight = 0;
				christmasRunPlayer.style.transform = "translate3d(0, 0, 0)";
			}
		} else {
			const runFrame = Math.floor(game.runElapsed / 0.11) % CHRISTMAS_RUN_FRAMES.run.length;
			setChristmasRunSprite(CHRISTMAS_RUN_FRAMES.run[runFrame]);
		}

		game.spawnTimer -= delta;
		if (game.spawnTimer <= 0) {
			spawnChristmasRunObstacle();
			if (game.spawnTimer <= 0) {
				game.spawnTimer = 1.05 + Math.random() * 0.55;
			}
		}

		christmasRunScene.style.setProperty("--ground-shift", `${-(game.distance % 120)}px`);
		for (const obstacle of christmasRunObstacles) {
			if (!obstacle.active) {
				continue;
			}

			obstacle.x -= game.speed * delta;
			obstacle.element.style.transform = `translate3d(${obstacle.x}px, 0, 0)`;
			if (hasChristmasRunCollision(obstacle)) {
				beginChristmasRunCrash();
				break;
			}
			if (obstacle.x + obstacle.width < -8) {
				obstacle.active = false;
				obstacle.element.hidden = true;
				game.spawnTimer = 1.05 + Math.random() * 0.55;
			}
		}
	}

	if (game.state === "crashing") {
		game.crashElapsed += delta;
		const frame = Math.min(5, Math.floor(game.crashElapsed / 0.115));
		setChristmasRunSprite(CHRISTMAS_RUN_FRAMES.crash[frame]);
		if (game.crashElapsed >= CHRISTMAS_RUN_FRAMES.crash.length * 0.115) {
			finishChristmasRunCrash();
		}
	}

	if (game.state === "running" || game.state === "crashing") {
		game.animationId = window.requestAnimationFrame(updateChristmasRun);
	} else {
		game.animationId = null;
	}
}

function jumpChristmasRun() {
	if (christmasRunGame.state !== "running" || christmasRunGame.jumpElapsed >= 0) {
		return;
	}
	christmasRunGame.jumpElapsed = 0;
	christmasRunGame.jumpHeight = 0;
	setChristmasRunSprite(CHRISTMAS_RUN_FRAMES.jump[0]);
}

function resetSurpriseContent() {
	stopCountdown();
	stopChristmasRunLoop();
	activeCalendarDay = null;
	surpriseDialog.classList.remove("surprise-dialog--wide");
	surpriseDialog.classList.remove("surprise-dialog--music");
	surpriseDialog.classList.remove("surprise-dialog--love-cards");
	surpriseDialog.classList.remove("surprise-dialog--blind-date");
	surpriseDialog.classList.remove("surprise-dialog--christmas-run");
	christmasRun.hidden = true;
	resetChristmasRun();
	openGiftButton.hidden = true;
	loveLetter.hidden = true;
	prizeGame.hidden = true;
	prizeTicket.hidden = true;
	blindDate.hidden = true;
	blindDateForm.hidden = false;
	blindDateAnswer.value = "";
	blindDateFeedback.textContent = "";
	blindDateGifts.hidden = true;
	blindDatePrize.hidden = true;
	blindDateGifts.classList.remove("blind-date__gifts--chosen");
	blindDateGifts.classList.remove("blind-date__gifts--visible");
	blindDatePrize.classList.remove("blind-date__prize--visible");
	blindDateAnswer.disabled = false;
	blindDateForm.querySelector("button[type='submit']").disabled = false;
	blindDateGifts.querySelectorAll(".blind-date__gift").forEach((gift) => {
		gift.disabled = false;
		gift.classList.remove("blind-date__gift--opening", "blind-date__gift--chosen", "blind-date__gift--leaving");
		gift.hidden = false;
	});
	musicDedication.hidden = true;
	loveCards.hidden = true;
	loveCardsGrid.replaceChildren();
	loveCardsStatus.hidden = true;
	loveCardsStatus.textContent = "";
	loveCardsFinal.hidden = true;
	loveCardsFinal.classList.remove("love-cards__final--visible");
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
	openGiftButton.hidden = activeCalendarDay !== 1 && activeCalendarDay !== 2 && activeCalendarDay !== 3 && activeCalendarDay !== 4 && activeCalendarDay !== 5 && activeCalendarDay !== 6;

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
	} else if (activeCalendarDay === 4) {
		surpriseDialog.classList.add("surprise-dialog--love-cards");
		surpriseTitle.textContent = "7 cosas que amo de ti ♡";
		surpriseMessage.textContent = "Preparé siete pequeñas dedicatorias para ti.";
	} else if (activeCalendarDay === 5) {
		surpriseDialog.classList.add("surprise-dialog--blind-date");
		surpriseTitle.textContent = "Una sorpresa para ti";
		surpriseMessage.textContent = "Hay un pequeño misterio que debes descubrir antes de elegir.";
	} else if (activeCalendarDay === 6) {
		surpriseTitle.textContent = "Pompompurin's Christmas Run";
		surpriseMessage.textContent = "¡Prepárate para una carrera navideña llena de sorpresas!";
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

function loadDiscoveredLoveCards() {
	try {
		const storedCards = window.localStorage.getItem(LOVE_CARDS_STORAGE_KEY);
		if (storedCards === null) {
			return true;
		}

		const cardIds = JSON.parse(storedCards);
		if (!Array.isArray(cardIds) || cardIds.some((id) => !Number.isInteger(id) || id < 1 || id > LOVE_CARD_DEDICATIONS.length)) {
			throw new Error("El progreso guardado de las tarjetas no tiene un formato válido.");
		}

		cardIds.forEach((id) => discoveredLoveCards.add(id));
		return true;
	} catch (error) {
		console.error("No se pudo leer el progreso de las tarjetas del día 4.", error);
		return false;
	}
}

function saveDiscoveredLoveCards() {
	try {
		window.localStorage.setItem(LOVE_CARDS_STORAGE_KEY, JSON.stringify([...discoveredLoveCards].sort((a, b) => a - b)));
		return true;
	} catch (error) {
		console.error("No se pudo guardar el progreso de las tarjetas del día 4.", error);
		return false;
	}
}

function createLoveCard(card, index) {
	const cardId = index + 1;
	const opened = discoveredLoveCards.has(cardId);
	const article = document.createElement("article");
	article.className = `love-cards__card${opened ? " love-cards__card--opened" : ""}`;

	const button = document.createElement("button");
	button.className = "love-cards__trigger";
	button.type = "button";
	button.dataset.loveCard = String(cardId);
	button.setAttribute("aria-expanded", String(opened));
	button.setAttribute("aria-controls", `love-card-message-${cardId}`);

	const number = document.createElement("span");
	number.className = "love-cards__number";
	number.textContent = String(cardId).padStart(2, "0");

	const title = document.createElement("span");
	title.className = "love-cards__title";
	title.textContent = card.title;

	const heart = document.createElement("span");
	heart.className = "love-cards__heart";
	heart.setAttribute("aria-hidden", "true");
	heart.textContent = opened ? "♥" : "♡";

	button.append(number, title, heart);

	const message = document.createElement("p");
	message.className = "love-cards__message";
	message.id = `love-card-message-${cardId}`;
	message.hidden = !opened;
	message.textContent = card.message;
	article.append(button, message);

	return article;
}

function showLoveCards() {
	surpriseMessage.hidden = true;
	loveCards.hidden = false;
	loveCardsStatus.hidden = loadDiscoveredLoveCards();
	if (!loveCardsStatus.hidden) {
		loveCardsStatus.textContent = "No se pudo leer el progreso guardado. Las tarjetas se podrán abrir, pero quizá no se conserve el progreso.";
	}

	loveCardsGrid.replaceChildren(...LOVE_CARD_DEDICATIONS.map(createLoveCard));
	loveCardsFinal.hidden = discoveredLoveCards.size < LOVE_CARD_DEDICATIONS.length;
	if (!loveCardsFinal.hidden) {
		window.requestAnimationFrame(() => loveCardsFinal.classList.add("love-cards__final--visible"));
	}
}

function isBlindDateAnswerCorrect(answer) {
	const normalized = normalizeAnswer(answer).replace(/[^\w\s/.-]/g, "");

	if (normalized.includes("11") && normalized.includes("abril")) {
		return true;
	}

	if (normalized.includes("sabado") || normalized.includes("saturday")) {
		return true;
	}

	return /(?:^|\D)11(?:\s*[-/.]\s*)(?:04|4)(?:\s*[-/.]\s*2026)?(?:\D|$)/.test(normalized);
}

function loadBlindDateProgress() {
	try {
		const stored = window.localStorage.getItem(BLIND_DATE_STORAGE_KEY);
		if (stored === null) {
			return { available: true, answered: false, selectedGift: null };
		}

		const progress = JSON.parse(stored);
		const validGift = progress.selectedGift !== null && Number.isInteger(progress.selectedGift) && progress.selectedGift >= 1 && progress.selectedGift <= 3;
		if (typeof progress.answered !== "boolean" || (progress.selectedGift !== null && !validGift)) {
			throw new Error("El progreso guardado del día 5 no tiene un formato válido.");
		}

		return { available: true, answered: progress.answered, selectedGift: progress.selectedGift };
	} catch (error) {
		console.error("No se pudo leer el progreso del día 5.", error);
		return { available: false, answered: false, selectedGift: null };
	}
}

function saveBlindDateProgress(answered, selectedGift) {
	try {
		window.localStorage.setItem(BLIND_DATE_STORAGE_KEY, JSON.stringify({ answered, selectedGift }));
		return true;
	} catch (error) {
		console.error("No se pudo guardar el progreso del día 5.", error);
		return false;
	}
}

function revealBlindDatePrize() {
	surpriseTitle.textContent = "¡UNA CITA A CIEGAS! ♡";
	blindDateGifts.classList.add("blind-date__gifts--chosen");
	blindDatePrize.hidden = false;
	window.requestAnimationFrame(() => blindDatePrize.classList.add("blind-date__prize--visible"));
	blindDatePrize.focus({ preventScroll: true });
}

function showBlindDateGifts(progress) {
	blindDateForm.hidden = true;
	blindDateGifts.hidden = false;

	if (progress.selectedGift !== null) {
		blindDateGifts.querySelectorAll(".blind-date__gift").forEach((gift) => {
			gift.disabled = true;
			if (Number(gift.dataset.gift) !== progress.selectedGift) {
				gift.hidden = true;
			} else {
				gift.classList.add("blind-date__gift--chosen");
			}
		});
		revealBlindDatePrize();
	} else {
		surpriseTitle.textContent = "Elige tu sorpresa ♡";
		window.requestAnimationFrame(() => blindDateGifts.classList.add("blind-date__gifts--visible"));
	}
}

function openGiftContent() {
	if (activeCalendarDay !== 1 && activeCalendarDay !== 2 && activeCalendarDay !== 3 && activeCalendarDay !== 4 && activeCalendarDay !== 5 && activeCalendarDay !== 6) {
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

	if (activeCalendarDay === 4) {
		showLoveCards();
	}

	if (activeCalendarDay === 5) {
		surpriseMessage.hidden = true;
		blindDate.hidden = false;
		const progress = loadBlindDateProgress();
		if (!progress.available) {
			blindDateFeedback.textContent = "No se pudo consultar el progreso guardado. Activa el almacenamiento del navegador e inténtalo de nuevo.";
			blindDateForm.hidden = false;
			blindDateAnswer.disabled = true;
			blindDateForm.querySelector("button[type='submit']").disabled = true;
			return;
		}

		if (progress.answered) {
			showBlindDateGifts(progress);
		} else {
			blindDateAnswer.focus();
		}
	}

	if (activeCalendarDay === 6) {
		surpriseDialog.classList.add("surprise-dialog--christmas-run");
		surpriseTitle.hidden = true;
		christmasRun.hidden = false;
		loadChristmasRunRecord();
		resetChristmasRun();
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
christmasRunStartButton.addEventListener("click", startChristmasRun);
christmasRunRetryButton.addEventListener("click", startChristmasRun);
christmasRunScene.addEventListener("pointerdown", (event) => {
	if (!event.isPrimary || event.button !== 0 || christmasRunGame.state !== "running") {
		return;
	}
	event.preventDefault();
	jumpChristmasRun();
});
window.addEventListener("keydown", (event) => {
	if (
		event.code === "Space"
		&& !event.repeat
		&& !event.altKey
		&& !event.ctrlKey
		&& !event.metaKey
		&& activeCalendarDay === 6
		&& surpriseDialog.open
		&& christmasRunGame.state === "running"
	) {
		event.preventDefault();
		jumpChristmasRun();
	}
});
window.addEventListener("resize", () => {
	if (christmasRunGame.state === "running" && !christmasRun.hidden) {
		updateChristmasRunMetrics();
	}
});
loveCardsGrid.addEventListener("click", (event) => {
	const button = event.target.closest("button[data-love-card]");
	if (!button || activeCalendarDay !== 4) {
		return;
	}

	const cardId = Number(button.dataset.loveCard);
	if (!Number.isInteger(cardId) || cardId < 1 || cardId > LOVE_CARD_DEDICATIONS.length || discoveredLoveCards.has(cardId)) {
		return;
	}

	discoveredLoveCards.add(cardId);
	const article = button.closest(".love-cards__card");
	const message = article.querySelector(".love-cards__message");
	button.setAttribute("aria-expanded", "true");
	button.querySelector(".love-cards__heart").textContent = "♥";
	article.classList.add("love-cards__card--opened");
	message.hidden = false;

	if (saveDiscoveredLoveCards()) {
		loveCardsStatus.hidden = true;
	} else {
		loveCardsStatus.hidden = false;
		loveCardsStatus.textContent = "La tarjeta se abrió, pero no se pudo guardar el progreso. Activa el almacenamiento del navegador e inténtalo de nuevo.";
	}

	if (discoveredLoveCards.size === LOVE_CARD_DEDICATIONS.length) {
		loveCardsFinal.hidden = false;
		window.requestAnimationFrame(() => loveCardsFinal.classList.add("love-cards__final--visible"));
	}
});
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
blindDateForm.addEventListener("submit", (event) => {
	event.preventDefault();

	if (!isBlindDateAnswerCorrect(blindDateAnswer.value)) {
		blindDateFeedback.textContent = "Casi, mi amor. Piensa con cariño y vuelve a intentarlo ♡";
		blindDateAnswer.focus();
		return;
	}

	blindDateFeedback.textContent = "¡Correcto! Ahora elige tu regalo sorpresa…";
	if (!saveBlindDateProgress(true, null)) {
		blindDateFeedback.textContent = "¡Correcto! Pero no se pudo guardar el progreso. Activa el almacenamiento del navegador e inténtalo de nuevo.";
		return;
	}

	surpriseTitle.textContent = "Elige tu sorpresa ♡";
	window.requestAnimationFrame(() => showBlindDateGifts({ answered: true, selectedGift: null }));
});
blindDateGifts.addEventListener("click", (event) => {
	if (activeCalendarDay !== 5) {
		return;
	}

	const chosenGift = event.target.closest("button[data-gift]");
	if (!chosenGift || chosenGift.disabled) {
		return;
	}

	const giftNumber = Number(chosenGift.dataset.gift);
	if (!Number.isInteger(giftNumber) || giftNumber < 1 || giftNumber > 3) {
		return;
	}

	surpriseTitle.textContent = "¡UNA CITA A CIEGAS! ♡";
	blindDateGifts.querySelectorAll(".blind-date__gift").forEach((gift) => {
		gift.disabled = true;
	});
	chosenGift.classList.add("blind-date__gift--opening", "blind-date__gift--chosen");

	const saveSucceeded = saveBlindDateProgress(true, giftNumber);
	blindDateGifts.querySelectorAll(".blind-date__gift").forEach((gift) => {
		if (gift !== chosenGift) {
			gift.classList.add("blind-date__gift--leaving");
		}
	});

	window.setTimeout(() => {
		blindDateGifts.querySelectorAll(".blind-date__gift").forEach((gift) => {
			if (gift !== chosenGift) {
				gift.hidden = true;
			}
		});
		blindDateGifts.classList.add("blind-date__gifts--chosen");
		blindDatePrize.hidden = false;
		window.requestAnimationFrame(() => blindDatePrize.classList.add("blind-date__prize--visible"));
		blindDatePrize.focus({ preventScroll: true });
		if (!saveSucceeded) {
			blindDateFeedback.textContent = "El regalo se abrió, pero no se pudo guardar la elección. Activa el almacenamiento del navegador e inténtalo de nuevo.";
			blindDateFeedback.hidden = false;
		}
	}, 650);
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
surpriseDialog.addEventListener("close", () => {
	stopCountdown();
	stopChristmasRunLoop();
	christmasRun.hidden = true;
	resetChristmasRun();
});
surpriseDialog.addEventListener("click", (event) => {
	if (event.target === surpriseDialog) {
		surpriseDialog.close();
	}
});
window.addEventListener("hashchange", syncView);

setChristmasRunSprite(CHRISTMAS_RUN_FRAMES.run[0]);
preloadChristmasRunSprites();
renderCalendar();
syncView();
scheduleMidnightRefresh();
