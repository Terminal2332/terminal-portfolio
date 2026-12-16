(() => {
	const ACCESS_START = Date.UTC(2026, 11, 15, 16, 0, 0);
	const ACCESS_END = Date.UTC(2027, 1, 28, 15, 59, 59);

	const works = [
		{
			id: "solitaire-coffee",
			title: "Solitaire Coffee",
			category: "纸牌休闲游戏",
			technology: "TypeScript",
			description:
				"一款咖啡主题的纸牌休闲游戏项目，使用 TypeScript 开发。游戏以“相邻点数接龙、A 与 K 循环”为核心规则，玩家通过观察桌面顶层牌与当前手牌，连续选择能够连接的牌完成消除。项目加入了动态牌序、储备牌、摸牌保底、连击进度、撤回、特殊牌和自动连锁效果，结合活动、商店和广告激励系统形成了完整、可长期扩展的玩法系统。",
			video: "./videos/solitaire-coffee.mp4",
		},
		{
			id: "bird-puzzle",
			title: "Bird Puzzle",
			category: "拼图休闲游戏",
			technology: "Cocos Creator 2.4",
			description:
				"Bird Puzzle 是一款鸟类主题的 Cocos Creator 2.4 拼图休闲游戏主项目，玩家选择主题图片后进入关卡，通过拖动、旋转和吸附将散落碎片还原成完整画面，过程中可以使用剪影、原图提示和提示道具，完成后会展示完整鸟类画面并播放对应内容，通过激励视频提供提示、查看原图、补充道具和胜利额外奖励。",
			video: "./videos/bird-puzzle.mp4",
		},
		{
			id: "flower-arrangement",
			title: "Flower Arrangement",
			category: "插花益智游戏",
			technology: "Cocos Creator",
			description:
				"Flower Arrangement 是一款插花主题的休闲益智游戏主项目，玩家需要在多个花盆之间移动花朵，把三朵同类型的花放入同一花盆的当前层完成消除，游戏结合冰块、草丛、锁、蜘蛛网、炸弹、旋转花盆、传送带和道具花盆等障碍变化，并提供提示、打乱、剪刀、铲子道具，后续通过每日挑战、任务活动、排行榜、通行证、皮肤与图鉴持续扩展内容。",
			video: "./videos/flower-arrangement.mp4",
		},
	];

	const gateView = document.getElementById("gate-view");
	const portfolioView = document.getElementById("portfolio-view");
	const worksList = document.getElementById("works-list");
	let rendered = false;

	if (window.self !== window.top) {
		document.body.classList.add("is-embedded");
	}

	async function getCurrentTime() {
		try {
			const response = await fetch(window.location.href, {
				method: "HEAD",
				cache: "no-store",
			});
			const serverDate = response.headers.get("date");
			if (serverDate) {
				const timestamp = Date.parse(serverDate);
				if (Number.isFinite(timestamp)) return timestamp;
			}
		} catch {
			// 无法获取服务器时间时退回本机时间。
		}
		return Date.now();
	}

	function createElement(tag, className, text) {
		const element = document.createElement(tag);
		if (className) element.className = className;
		if (text) element.textContent = text;
		return element;
	}

	function renderWorks() {
		if (rendered) return;

		for (const [index, work] of works.entries()) {
			const article = createElement("article", "work-card");
			article.id = work.id;

			const header = createElement("header", "work-header");
			header.append(createElement("span", "work-index", String(index + 1).padStart(2, "0")));

			const heading = createElement("div", "work-heading");
			heading.append(createElement("h2", "", work.title));

			const meta = createElement("div", "work-meta");
			meta.append(createElement("span", "", work.category));
			meta.append(createElement("span", "", work.technology));
			heading.append(meta);
			header.append(heading);

			const description = createElement("p", "work-description", work.description);

			const frame = createElement("div", "video-frame");
			const video = document.createElement("video");
			video.controls = true;
			video.playsInline = true;
			video.preload = "metadata";
			video.setAttribute("aria-label", `${work.title} 演示视频`);
			const source = document.createElement("source");
			source.src = work.video;
			source.type = "video/mp4";
			video.append(source);
			video.append(document.createTextNode("你的浏览器暂不支持播放这个视频。"));
			frame.append(video);

			article.append(header, description, frame);
			worksList.append(article);
		}

		rendered = true;
	}

	function pauseVideos() {
		for (const video of document.querySelectorAll("video")) {
			video.pause();
		}
	}

	function showGate() {
		pauseVideos();
		portfolioView.hidden = true;
		gateView.hidden = false;
	}

	function showPortfolio() {
		renderWorks();
		gateView.hidden = true;
		portfolioView.hidden = false;
	}

	async function refreshAccess() {
		const currentTime = await getCurrentTime();
		const allowed = currentTime >= ACCESS_START && currentTime <= ACCESS_END;
		if (allowed) {
			showPortfolio();
		} else {
			showGate();
		}
	}

	refreshAccess();
	window.setInterval(refreshAccess, 60_000);
})();
