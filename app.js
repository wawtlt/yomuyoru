const genres = {
  fantasy: { label: "ファンタジー", symbol: "✦", position: "68% center", palette: "linear-gradient(135deg,#172340,#5647a8)" },
  mystery: { label: "ミステリー", symbol: "⌕", position: "48% center", palette: "linear-gradient(135deg,#17243a,#3e5b7b)" },
  scifi: { label: "SF", symbol: "◌", position: "76% 17%", palette: "linear-gradient(135deg,#102b45,#235b75)" },
  heart: { label: "心あたたまる", symbol: "♡", position: "83% 78%", palette: "linear-gradient(135deg,#553544,#b4675b)" },
  romance: { label: "恋愛", symbol: "♢", position: "56% 75%", palette: "linear-gradient(135deg,#55314c,#a35d73)" },
  horror: { label: "ホラー", symbol: "☾", position: "91% 38%", palette: "linear-gradient(135deg,#161c31,#373448)" },
};

const storyCatalog = {
  fantasy: [
    {
      title: "月をあつめる郵便屋",
      paragraphs: [
        "町の時計が十一時を打つころ、ミナは銀色の自転車で坂道をのぼった。かごに積んでいるのは手紙ではない。夜空からこぼれた、小さな月のかけらだった。",
        "月のかけらは、言えなかった言葉のそばに落ちる。ごめんねを飲み込んだ窓辺。ありがとうを渡せなかった駅のベンチ。ミナはひとつずつ拾い、青い封筒へそっとしまった。",
        "最後のかけらは、丘の上の古い天文台にあった。そこには、もう何年も空を見なくなった老人がひとりで暮らしていた。『これは、あなた宛てです』。ミナが封筒を差し出すと、中から淡い光がこぼれた。",
        "光のなかで、遠い日の声がした。ずっと一緒に星を見よう。老人は目を閉じ、それからゆっくり望遠鏡の布を外した。曇っていたレンズを磨くと、空には今夜いちばん大きな月が浮かんでいた。",
        "帰り道、ミナのかごは空っぽだった。それでも自転車は、来たときより軽やかに坂を下った。言葉は届く場所を見つけると、月よりも明るくなるのだ。"
      ]
    },
    {
      title: "眠らない森の鍵",
      paragraphs: [
        "森が眠れなくなって七日目、薬草師のルウは、泉の底に金色の鍵を見つけた。鍵には小さな文字で『いちばん静かな扉へ』と刻まれていた。",
        "けれど森には、扉など見当たらない。木々はざわざわと夢を探し、鳥たちは夜明けと夕暮れを間違えて歌った。ルウは耳を澄ませながら、音のない場所を探した。",
        "たどり着いたのは、自分の胸の奥だった。ルウが深く息を吸い、心配ごとをひとつ手放すと、苔むした大樹に小さな鍵穴が現れた。",
        "鍵を回すと、扉の向こうから柔らかな夜が流れ出した。星の匂いが森を包み、木々は一本ずつ、長いあくびをした。",
        "その夜からルウは知っている。静けさへの扉は、いつも自分の内側にある。急ぐ足を止めたときだけ、その輪郭が見えるのだ。"
      ]
    }
  ],
  mystery: [{
    title: "午前零時の忘れもの",
    paragraphs: [
      "終電後の小さな駅で、駅員の篠原は毎晩、同じ忘れものを見つけた。青い傘、片方だけの手袋、そして宛名のない古い手紙。ところが朝になると、どれも消えている。",
      "防犯カメラには誰も映らなかった。ただ午前零時ちょうど、待合室の時計が一分だけ逆に進む。その一分間に、ベンチの端がわずかに沈むのだった。",
      "篠原はある夜、手紙を開いた。『明日、いつものホームで。今度こそ、さよならを言うために』。便箋の日付は三十年前。駅の記録を調べると、その日、吹雪で運休した列車が一本あった。",
      "午前零時。篠原はホームに青い傘を開き、手袋をベンチへ置いた。時計が逆に進むと、白い息のような影が二つ現れた。影は向かい合い、長い沈黙のあとで小さく手を振った。",
      "翌朝、忘れものはなかった。待合室の時計は正しく動き、ベンチには雪のしずくが二人分残っていた。篠原は遺失物簿の最後に、こう記した。『持ち主へ返却済み』。"
    ]
  }],
  scifi: [{
    title: "星屑ラジオの最終放送",
    paragraphs: [
      "火星の夜は静かすぎる。気象観測員のナギは、壊れかけの古いラジオを修理して、その静けさを紛らわせていた。受信できるのは、百年以上前に地球から放たれた電波だけだった。",
      "ある夜、ノイズの向こうから自分の名前が聞こえた。『ナギへ。これは最終放送です』。声は、地球に残した妹によく似ていた。けれど計算が合わない。今届くはずの声は、ナギが生まれるより前のものだ。",
      "放送は毎晩一分ずつ続いた。懐かしい海の音、朝の台所、雨粒が窓をたたく音。そして最後の夜、声は言った。『未来は、過去を思い出すことで孤独ではなくなる』。",
      "ナギは送信機を空へ向け、自分の一日を語った。赤い砂嵐。温室で咲いた最初の花。遠い青い星を見上げたこと。その電波が誰に届くのかはわからない。",
      "百年後か、百年前か。どこかの夜に、ひとりでラジオを直している誰かがいる。そう思うと、火星の静けさは、もう空っぽではなかった。"
    ]
  }],
  heart: [{
    title: "スープが冷めない距離",
    paragraphs: [
      "商店街の端にある『ひだまり食堂』には、ひとつだけ変わった決まりがあった。注文したスープは、誰かと一緒に飲むまで決して冷めない。",
      "雨の夕方、転校したばかりのユイが窓際に座った。湯気の立つコーンスープを前に、スプーンを持ったまま動かない。店主は何も聞かず、向かいの席へ二杯目を置いた。",
      "やがて、びしょぬれの少年が飛び込んできた。忘れたノートを届けに来たのだという。『それ、今日の宿題？』。ユイが笑うと、少年は真っ赤になってうなずいた。",
      "二人がスープを飲み終えるころ、雨はやんでいた。窓の外には、洗われたばかりの夕焼けが広がっていた。ユイは明日の待ち合わせを決め、空になった器を重ねた。",
      "店主はこっそり鍋の火を止めた。スープを温めていたのは、魔法ではない。誰かを待つ人の心は、思っているよりずっと長く、あたたかさを守れるのだ。"
    ]
  }],
  romance: [{
    title: "雨音にほどける手紙",
    paragraphs: [
      "雨の日だけ開く古書店で、澪は一冊の詩集を見つけた。ページの間には、鉛筆で短い返事が書き込まれている。『この一行を、あなたはどう読みますか』。",
      "澪はその下に答えを書いた。次の雨の日、返事が増えていた。顔も知らない誰かと、二人は本の余白で話し続けた。好きな季節。苦手な朝。いつか見たい海。",
      "梅雨が終わりに近づいたころ、最後のページに待ち合わせの時刻が記された。けれどその日は快晴で、店の扉は開かない。澪は閉じた扉の前に立ち、空を見上げた。",
      "すると、一人の青年が黄色い傘をさして歩いてきた。空に雲はない。彼は照れくさそうに言った。『雨の日を、待ちきれなくて』。",
      "二人のあいだで傘は少し傾き、晴れた道に小さな影をつくった。言葉はもう、紙の余白を必要としていなかった。"
    ]
  }],
  horror: [{
    title: "影を預かる宿",
    paragraphs: [
      "山道で迷った透は、日暮れ前に古い宿を見つけた。女将は微笑み、宿帳の代わりにこう言った。『お休みの間、影をお預かりします』。",
      "灯りの下に立つと、透の影は床から静かにはがれ、女将の持つ黒い瓶へ吸い込まれた。身体が羽のように軽くなり、その夜は夢も見ずに眠った。",
      "明け方、廊下を歩く音で目が覚めた。障子の向こうを、いくつもの影が列になって通り過ぎていく。どれも人の姿をしていたが、足音だけが透のものと同じだった。",
      "受付には黒い瓶が並んでいた。透が自分の名札を探すと、ひとつだけ空になっている。背後から、聞き慣れた自分の声がした。『返してほしいなら、代わりを置いていって』。",
      "透は振り返らず宿を飛び出した。朝日が昇っても、足元に影はない。それから彼は、暗い道を歩かない。街灯の下で、ときどき自分より一歩遅れてついてくる足音がするからだ。"
    ]
  }]
};

const promptIdeas = ["雨の駅と古い手紙", "月を見上げる白い猫", "閉館後の図書館", "海辺に流れ着いた鍵", "忘れられた遊園地", "100年後に届くラジオ", "朝焼けのパン屋さん"];
const state = {
  genre: "fantasy",
  length: "medium",
  activeStory: null,
  shelf: "popular",
  favorites: new Set(JSON.parse(localStorage.getItem("yomuyoru-favorites") || "[]")),
  history: JSON.parse(localStorage.getItem("yomuyoru-history") || "[]"),
  utterance: null,
  speaking: false,
  paused: false,
  startedAt: 0,
  elapsed: 0,
  duration: 300,
  progressTimer: null,
  speed: 1,
  voiceStyle: localStorage.getItem("yomuyoru-voice-style") || "natural",
  selectedVoiceURI: localStorage.getItem("yomuyoru-voice-uri") || "",
  voices: [],
  chunks: [],
  chunkIndex: 0,
  chunkOffset: 0,
  chunkCharIndex: 0,
  chunkStartChar: 0,
  spokenChars: 0,
  totalChars: 0,
  speechToken: 0,
  chunkTimer: null,
  pickerWasSpeaking: false,
  pickerWasPaused: false,
  pickerPositionChars: 0,
};

const voiceStyles = {
  natural: { label: "自然", rate: 1, pitch: 1 },
  gentle: { label: "やわらか", rate: 0.92, pitch: 1.08 },
  calm: { label: "落ち着き", rate: 0.86, pitch: 0.88 },
  bright: { label: "明るめ", rate: 1.06, pitch: 1.14 },
};

const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];
const storyImage = "url('assets/story-world.png')";

function allPopularStories() {
  return [
    { ...storyCatalog.fantasy[0], id: "popular-fantasy", genre: "fantasy", listens: "3.2k", minutes: 5 },
    { ...storyCatalog.mystery[0], id: "popular-mystery", genre: "mystery", listens: "2.8k", minutes: 5 },
    { ...storyCatalog.heart[0], id: "popular-heart", genre: "heart", listens: "2.5k", minutes: 4 },
  ];
}

function renderShelf() {
  const shelf = $("#storyShelf");
  let stories;
  if (state.shelf === "favorite") {
    const source = [...state.history, ...allPopularStories()];
    stories = source.filter((story, index, items) => state.favorites.has(story.id) && items.findIndex(item => item.id === story.id) === index);
  } else if (state.shelf === "history") {
    stories = state.history;
  } else {
    stories = allPopularStories();
  }

  if (!stories.length) {
    const labels = { favorite: ["♡", "お気に入りはまだありません"], history: ["☾", "聴いた物語がここに並びます"] };
    const [symbol, text] = labels[state.shelf] || ["✦", "物語はまだありません"];
    shelf.innerHTML = `<div class="empty-shelf"><div><span>${symbol}</span>${text}</div></div>`;
    return;
  }

  shelf.innerHTML = stories.slice(0, 6).map((story) => {
    const genre = genres[story.genre];
    return `
      <article class="story-card" tabindex="0" data-story-id="${story.id}" style="--card-image:${storyImage};--card-position:${genre.position}">
        <div class="story-card-bg"></div>
        <button class="card-play" aria-label="${story.title}を聴く">▶</button>
        <div class="story-card-content">
          <span class="card-genre">${genre.symbol} ${genre.label}</span>
          <h3>${escapeText(story.title)}</h3>
          <p>約${story.minutes || 5}分 ・ ♫ ${story.listens || "あなたの物語"}</p>
        </div>
      </article>`;
  }).join("");

  $$(".story-card", shelf).forEach((card) => {
    const open = () => {
      const list = state.shelf === "popular" ? allPopularStories() : [...state.history, ...allPopularStories()];
      const story = list.find((item) => item.id === card.dataset.storyId);
      if (story) openReader(story);
    };
    card.addEventListener("click", open);
    card.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") open(); });
  });
}

function createStory() {
  const prompt = $("#storyPrompt").value.trim();
  const options = storyCatalog[state.genre];
  const base = options[Math.floor(Math.random() * options.length)];
  const lengthMap = { short: 3, medium: 5, long: 8 };
  let paragraphs = [...base.paragraphs];

  if (prompt) {
    paragraphs.splice(1, 0, `その夜、物語の中心にあったのは「${escapeText(prompt)}」だった。それは偶然そこに現れたのではない。ずっと前から、誰かに見つけてもらう時を待っていたのだ。`);
  }
  if (state.length === "short") paragraphs = paragraphs.slice(0, 4);
  if (state.length === "long") {
    paragraphs.splice(-1, 0,
      "夜が深くなるにつれ、遠くにあったものと近くにあったものの境目が、少しずつほどけていった。振り返れば、ここまでの小さな選択が一本の道になっている。",
      "答えは大きな音を立てて現れたわけではない。ただ胸の内に灯った明かりが、次の一歩だけを静かに照らしていた。"
    );
  }

  const story = {
    id: `made-${Date.now()}`,
    genre: state.genre,
    title: prompt ? titleFromPrompt(prompt, base.title) : base.title,
    paragraphs,
    minutes: lengthMap[state.length],
    listens: "できたて",
    createdAt: new Date().toISOString(),
  };

  state.history = [story, ...state.history].slice(0, 12);
  localStorage.setItem("yomuyoru-history", JSON.stringify(state.history));
  return story;
}

function titleFromPrompt(prompt, fallback) {
  const clean = prompt.replace(/[、。！？!?]/g, "").slice(0, 16);
  const endings = ["の夜", "の向こう側", "が眠るころ", "と最後の手紙"];
  return clean ? clean + endings[Math.floor(Math.random() * endings.length)] : fallback;
}

function escapeText(text) {
  const span = document.createElement("span");
  span.textContent = text;
  return span.innerHTML;
}

function escapeAttribute(text) {
  return escapeText(text).replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function showGenerating() {
  const overlay = $("#generating");
  const messages = ["舞台に月明かりを灯しています", "登場人物の足音を探しています", "物語の最後の一行を結んでいます"];
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  let index = 0;
  const timer = setInterval(() => { $("#generatingMessage").textContent = messages[++index % messages.length]; }, 520);
  setTimeout(() => {
    clearInterval(timer);
    const story = createStory();
    overlay.classList.remove("show");
    overlay.setAttribute("aria-hidden", "true");
    renderShelf();
    openReader(story);
  }, 1550);
}

function openReader(story) {
  stopSpeech();
  state.activeStory = story;
  state.duration = (story.minutes || 5) * 60;
  state.elapsed = 0;
  const genre = genres[story.genre];
  $("#readerGenre").textContent = `${genre.symbol} ${genre.label}`;
  $("#readerTitle").textContent = story.title;
  $("#readerMeta").textContent = `約${story.minutes || 5}分 ・ よむよる オリジナル`;
  $("#readerCover").style.background = genre.palette;
  $("#storyBody").innerHTML = story.paragraphs.map(p => `<p>${p}</p>`).join("");
  prepareNarration();
  $("#readerScroll").scrollTop = 0;
  $("#totalTime").textContent = formatTime(state.duration);
  updateProgress(0);
  updateFavoriteButton();
  $("#reader").classList.add("open");
  $("#reader").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTimeout(() => $("[data-close-reader].icon-button").focus(), 80);
}

function closeReader() {
  stopSpeech();
  $("#reader").classList.remove("open");
  $("#reader").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function toggleSpeech() {
  if (!state.activeStory) return;
  if (!("speechSynthesis" in window)) {
    showToast("このブラウザは読み上げに対応していません");
    return;
  }

  if (state.speaking) {
    updateCurrentChunkProgress();
    speechSynthesis.pause();
    state.speaking = false;
    state.paused = true;
    state.chunkStartChar = state.chunkCharIndex;
    $("#playButton").textContent = "▶";
    $("#playerStatus").textContent = "一時停止中";
    stopProgressTimer();
    return;
  }

  if (state.paused && state.utterance && speechSynthesis.paused) {
    speechSynthesis.resume();
    state.speaking = true;
    state.paused = false;
    state.startedAt = Date.now();
    $("#playButton").textContent = "❚❚";
    $("#playerStatus").textContent = `${currentVoiceLabel()}で読み聞かせ中`;
    startProgressTimer();
    return;
  }

  if (!state.chunks.length || state.chunkIndex >= state.chunks.length) prepareNarration();
  speakCurrentChunk();
}

function normalizeNarrationText(text) {
  return text
    .replace(/[―—–]/g, "、")
    .replace(/…+/g, "、")
    .replace(/\s+/g, " ")
    .replace(/。{2,}/g, "。")
    .trim();
}

function splitNarrationSegment(segment) {
  const normalized = normalizeNarrationText(segment);
  const sentences = normalized.match(/[^。！？!?]+[。！？!?]?/g) || [normalized];
  const chunks = [];
  sentences.forEach((sentence) => {
    const clean = sentence.trim();
    if (!clean) return;
    if (clean.length <= 115) {
      chunks.push(clean);
      return;
    }
    const parts = clean.match(/.{1,105}(?:[、,]|$)/g) || [clean];
    parts.forEach(part => { if (part.trim()) chunks.push(part.trim()); });
  });
  return chunks;
}

function prepareNarration() {
  if (!state.activeStory) return;
  state.chunks = [state.activeStory.title, ...state.activeStory.paragraphs]
    .flatMap(splitNarrationSegment)
    .map(text => /[。！？!?]$/.test(text) ? text : `${text}。`);
  state.chunkIndex = 0;
  state.chunkOffset = 0;
  state.chunkCharIndex = 0;
  state.chunkStartChar = 0;
  state.spokenChars = 0;
  state.totalChars = state.chunks.reduce((sum, chunk) => sum + chunk.length, 0);
}

function effectiveVoiceSettings() {
  const style = voiceStyles[state.voiceStyle] || voiceStyles.natural;
  return {
    rate: Math.max(0.5, Math.min(2, state.speed * style.rate)),
    pitch: style.pitch,
  };
}

function selectedVoice() {
  if (state.selectedVoiceURI) {
    const chosen = state.voices.find(voice => voice.voiceURI === state.selectedVoiceURI);
    if (chosen) return chosen;
  }
  return state.voices.find(voice => /natural|premium|enhanced|neural/i.test(voice.name))
    || state.voices.find(voice => /google|microsoft|apple/i.test(voice.name))
    || state.voices[0]
    || null;
}

function currentVoiceLabel() {
  const voice = selectedVoice();
  const style = voiceStyles[state.voiceStyle] || voiceStyles.natural;
  if (!voice || !state.selectedVoiceURI) return style.label;
  return `${shortVoiceName(voice.name)}・${style.label}`;
}

function speakCurrentChunk() {
  if (!("speechSynthesis" in window) || !state.chunks.length) return;
  if (state.chunkIndex >= state.chunks.length) {
    finishNarration();
    return;
  }

  const fullChunk = state.chunks[state.chunkIndex];
  const text = fullChunk.slice(state.chunkOffset);
  if (!text) {
    state.chunkIndex += 1;
    state.chunkOffset = 0;
    speakCurrentChunk();
    return;
  }

  const token = state.speechToken;
  const utterance = new SpeechSynthesisUtterance(text);
  const settings = effectiveVoiceSettings();
  const voice = selectedVoice();
  utterance.lang = voice?.lang || "ja-JP";
  utterance.rate = settings.rate;
  utterance.pitch = settings.pitch;
  utterance.volume = 1;
  if (voice) utterance.voice = voice;

  utterance.onboundary = event => {
    if (token !== state.speechToken || typeof event.charIndex !== "number") return;
    state.chunkCharIndex = Math.max(state.chunkCharIndex, event.charIndex);
    updateNarrationProgress();
  };
  utterance.onend = () => {
    if (token !== state.speechToken) return;
    state.spokenChars += text.length;
    state.chunkIndex += 1;
    state.chunkOffset = 0;
    state.chunkCharIndex = 0;
    state.chunkStartChar = 0;
    updateNarrationProgress();
    if (state.chunkIndex >= state.chunks.length) {
      finishNarration();
      return;
    }
    state.chunkTimer = setTimeout(() => {
      if (token === state.speechToken && state.speaking) speakCurrentChunk();
    }, 130);
  };
  utterance.onerror = event => {
    if (token !== state.speechToken || ["canceled", "interrupted"].includes(event.error)) return;
    cancelNarration(false);
    $("#playerStatus").textContent = "読み上げを開始できませんでした";
    showToast("別の声を選ぶか、ブラウザの音声設定をご確認ください");
  };

  state.utterance = utterance;
  state.speaking = true;
  state.paused = false;
  state.startedAt = Date.now();
  state.chunkStartChar = state.chunkCharIndex;
  speechSynthesis.speak(utterance);
  $("#playButton").textContent = "❚❚";
  $("#playerStatus").textContent = `${currentVoiceLabel()}で読み聞かせ中`;
  startProgressTimer();
}

function finishNarration() {
  state.speaking = false;
  state.paused = false;
  state.utterance = null;
  state.spokenChars = state.totalChars;
  state.chunkCharIndex = 0;
  stopProgressTimer();
  updateProgress(100);
  $("#playButton").textContent = "▶";
  $("#playerStatus").textContent = "読み終わりました";
}

function cancelNarration(reset = true) {
  state.speechToken += 1;
  clearTimeout(state.chunkTimer);
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  state.speaking = false;
  state.paused = false;
  state.utterance = null;
  stopProgressTimer();
  if (reset) {
    state.chunkIndex = 0;
    state.chunkOffset = 0;
    state.chunkCharIndex = 0;
    state.chunkStartChar = 0;
    state.spokenChars = 0;
    updateProgress(0);
  }
}

function stopSpeech() {
  cancelNarration(true);
  if ($("#playButton")) $("#playButton").textContent = "▶";
  if ($("#playerStatus")) $("#playerStatus").textContent = "読み聞かせの準備ができました";
}

function startProgressTimer() {
  stopProgressTimer();
  state.progressTimer = setInterval(() => {
    updateCurrentChunkProgress();
  }, 250);
}

function stopProgressTimer() {
  clearInterval(state.progressTimer);
  state.progressTimer = null;
}

function updateProgress(percent) {
  const safe = Math.max(0, Math.min(100, percent));
  $("#progressFill").style.width = `${safe}%`;
  $("#progressTrack").setAttribute("aria-valuenow", Math.round(safe));
  $("#currentTime").textContent = formatTime(state.duration * safe / 100);
}

function updateCurrentChunkProgress() {
  if (!state.speaking || !state.utterance) return;
  const remaining = state.chunks[state.chunkIndex]?.slice(state.chunkOffset).length || 0;
  const settings = effectiveVoiceSettings();
  const estimatedChars = state.chunkStartChar + (Date.now() - state.startedAt) / 1000 * 5.2 * settings.rate;
  state.chunkCharIndex = Math.min(remaining, Math.max(state.chunkCharIndex, estimatedChars));
  const percent = state.totalChars ? (state.spokenChars + state.chunkCharIndex) / state.totalChars * 100 : 0;
  updateProgress(percent);
}

function currentNarrationChars() {
  if (state.speaking) updateCurrentChunkProgress();
  return Math.min(state.totalChars, state.spokenChars + state.chunkCharIndex);
}

function updateNarrationProgress() {
  const percent = state.totalChars ? (state.spokenChars + state.chunkCharIndex) / state.totalChars * 100 : 0;
  updateProgress(percent);
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

function changeSpeed() {
  const speeds = [0.8, 1, 1.2, 1.5];
  const next = speeds[(speeds.indexOf(state.speed) + 1) % speeds.length];
  state.speed = next;
  $("#speedButton").textContent = `${next.toFixed(1)}×`;
  restartNarrationWithCurrentSettings();
  showToast(`読み上げ速度：${next.toFixed(1)}倍`);
}

function seekRelative(seconds) {
  const currentPercent = state.totalChars ? currentNarrationChars() / state.totalChars : 0;
  const targetSeconds = Math.max(0, Math.min(state.duration, currentPercent * state.duration + seconds));
  seekToPercent(targetSeconds / state.duration * 100, state.speaking);
  showToast(`${Math.abs(seconds)}秒${seconds < 0 ? "戻しました" : "進めました"}`);
}

function setNarrationPosition(targetChars) {
  const safeTarget = Math.max(0, Math.min(state.totalChars, targetChars));
  let cumulative = 0;
  let index = 0;
  while (index < state.chunks.length && cumulative + state.chunks[index].length <= safeTarget) {
    cumulative += state.chunks[index].length;
    index += 1;
  }
  state.chunkIndex = index;
  state.chunkOffset = index < state.chunks.length ? safeTarget - cumulative : 0;
  state.spokenChars = safeTarget;
  state.chunkCharIndex = 0;
  state.chunkStartChar = 0;
  updateProgress(state.totalChars ? safeTarget / state.totalChars * 100 : 0);
}

function seekToPercent(percent, autoplay = false) {
  const target = state.totalChars * Math.max(0, Math.min(100, percent)) / 100;
  cancelNarration(false);
  setNarrationPosition(target);
  if (autoplay && state.chunkIndex < state.chunks.length) speakCurrentChunk();
  else {
    $("#playButton").textContent = "▶";
    $("#playerStatus").textContent = "読み聞かせの準備ができました";
  }
}

function restartNarrationWithCurrentSettings() {
  if (!("speechSynthesis" in window)) return;
  const wasSpeaking = state.speaking;
  const wasPaused = state.paused;
  if (!wasSpeaking && !wasPaused) return;
  const position = currentNarrationChars();
  cancelNarration(false);
  setNarrationPosition(position);
  if (wasSpeaking) speakCurrentChunk();
  else {
    state.paused = true;
    $("#playerStatus").textContent = "一時停止中";
  }
}

function loadVoices() {
  if (!("speechSynthesis" in window)) return;
  const voices = speechSynthesis.getVoices();
  state.voices = voices
    .filter(voice => /^ja(?:-|_)/i.test(voice.lang) || /japanese|日本/i.test(`${voice.name} ${voice.lang}`))
    .sort((a, b) => {
      const quality = voice => /natural|premium|enhanced|neural/i.test(voice.name) ? 0 : voice.localService ? 2 : 1;
      return quality(a) - quality(b) || a.name.localeCompare(b.name, "ja");
    });
  if (state.selectedVoiceURI && !state.voices.some(voice => voice.voiceURI === state.selectedVoiceURI)) {
    state.selectedVoiceURI = "";
    localStorage.removeItem("yomuyoru-voice-uri");
  }
  renderVoiceOptions();
  updateVoiceButton();
}

function shortVoiceName(name) {
  return name
    .replace(/Microsoft|Google|Apple/gi, "")
    .replace(/Online|Natural|Premium|Enhanced|Neural/gi, "")
    .replace(/[（(].*?[）)]/g, "")
    .replace(/Japanese|日本語/gi, "")
    .replace(/\s+/g, " ")
    .replace(/\s*-\s*$/, "")
    .trim() || "端末の声";
}

function voiceQualityLabel(voice) {
  if (/natural|premium|enhanced|neural/i.test(voice.name)) return "高音質";
  if (!voice.localService) return "オンライン";
  return "";
}

function renderVoiceOptions() {
  const list = $("#voiceList");
  if (!list) return;
  const autoSelected = !state.selectedVoiceURI;
  const autoVoice = selectedVoice();
  const options = [`
    <button class="voice-option ${autoSelected ? "selected" : ""}" type="button" data-voice-uri="" role="radio" aria-checked="${autoSelected}">
      <span class="voice-avatar">✦</span>
      <span class="voice-option-copy"><strong>高音質をおまかせ</strong><small>${autoVoice ? `${escapeText(shortVoiceName(autoVoice.name))}を優先` : "端末の標準音声"}</small></span>
      <span class="voice-option-check">✓</span>
    </button>`];

  state.voices.forEach((voice) => {
    const selected = state.selectedVoiceURI === voice.voiceURI;
    const badge = voiceQualityLabel(voice);
    options.push(`
      <button class="voice-option ${selected ? "selected" : ""}" type="button" data-voice-uri="${escapeAttribute(voice.voiceURI)}" role="radio" aria-checked="${selected}">
        <span class="voice-avatar">♬</span>
        <span class="voice-option-copy"><strong>${escapeText(shortVoiceName(voice.name))}</strong><small>${escapeText(voice.lang)}${voice.localService ? " ・ 端末内" : " ・ ネット接続"}</small></span>
        ${badge ? `<span class="voice-badge">${badge}</span>` : `<span class="voice-option-check">✓</span>`}
      </button>`);
  });
  list.innerHTML = options.join("");
  $("#voiceCount").textContent = state.voices.length ? `${state.voices.length}種類` : "標準音声";
  $$(".voice-option", list).forEach(button => button.addEventListener("click", () => selectVoice(button.dataset.voiceUri || "")));
  updateVoiceStyleSelection();
}

function selectVoice(uri) {
  state.selectedVoiceURI = uri;
  if (uri) localStorage.setItem("yomuyoru-voice-uri", uri);
  else localStorage.removeItem("yomuyoru-voice-uri");
  renderVoiceOptions();
  updateVoiceButton();
}

function selectVoiceStyle(style) {
  if (!voiceStyles[style]) return;
  state.voiceStyle = style;
  localStorage.setItem("yomuyoru-voice-style", style);
  updateVoiceStyleSelection();
  updateVoiceButton();
}

function updateVoiceStyleSelection() {
  $$("[data-voice-style]").forEach(button => {
    const selected = button.dataset.voiceStyle === state.voiceStyle;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-checked", String(selected));
  });
}

function updateVoiceButton() {
  const label = $("#voiceButtonLabel");
  if (label) label.textContent = currentVoiceLabel();
}

function openVoicePicker() {
  if (!("speechSynthesis" in window)) {
    showToast("このブラウザでは声を選択できません");
    return;
  }
  loadVoices();
  state.pickerWasSpeaking = state.speaking;
  state.pickerWasPaused = state.paused;
  state.pickerPositionChars = currentNarrationChars();
  cancelNarration(false);
  setNarrationPosition(state.pickerPositionChars);
  $("#voicePicker").classList.add("open");
  $("#voicePicker").setAttribute("aria-hidden", "false");
  setTimeout(() => $("[data-close-voice].icon-button").focus(), 60);
}

function closeVoicePicker() {
  if (!$("#voicePicker").classList.contains("open")) return;
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  state.speechToken += 1;
  $("#voicePicker").classList.remove("open");
  $("#voicePicker").setAttribute("aria-hidden", "true");
  setNarrationPosition(state.pickerPositionChars);
  if (state.pickerWasSpeaking) speakCurrentChunk();
  else if (state.pickerWasPaused) {
    state.paused = true;
    $("#playerStatus").textContent = "一時停止中";
  }
  state.pickerWasSpeaking = false;
  state.pickerWasPaused = false;
}

function previewSelectedVoice() {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const sample = new SpeechSynthesisUtterance("こんばんは。よむよるの物語を、ゆっくりお楽しみください。");
  const settings = effectiveVoiceSettings();
  const voice = selectedVoice();
  sample.lang = voice?.lang || "ja-JP";
  sample.rate = settings.rate;
  sample.pitch = settings.pitch;
  if (voice) sample.voice = voice;
  $("#previewVoice").innerHTML = "<span>■</span> 試聴しています";
  const done = () => { $("#previewVoice").innerHTML = "<span>▶</span> この声を試す"; };
  sample.onend = done;
  sample.onerror = done;
  speechSynthesis.speak(sample);
}

function toggleFavorite() {
  if (!state.activeStory) return;
  if (state.favorites.has(state.activeStory.id)) {
    state.favorites.delete(state.activeStory.id);
    showToast("お気に入りから外しました");
  } else {
    state.favorites.add(state.activeStory.id);
    showToast("お気に入りに追加しました");
  }
  localStorage.setItem("yomuyoru-favorites", JSON.stringify([...state.favorites]));
  updateFavoriteButton();
  if (state.shelf === "favorite") renderShelf();
}

function updateFavoriteButton() {
  const active = state.activeStory && state.favorites.has(state.activeStory.id);
  $("#favoriteButton").classList.toggle("favorited", !!active);
  $("#favoriteButton").textContent = active ? "♥" : "♡";
  $("#favoriteButton").setAttribute("aria-label", active ? "お気に入りから外す" : "お気に入りに追加");
}

const PUBLIC_APP_URL = "https://yomuyoru-stories.waub.chatgpt.site/";

function appShareUrl() {
  const isPublicWeb = location.protocol === "https:" && !["localhost", "127.0.0.1"].includes(location.hostname);
  return isPublicWeb ? new URL("/", location.origin).href : PUBLIC_APP_URL;
}

async function copyShareText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) throw new Error("copy failed");
}

async function sharePayload({ title, text, copiedMessage }) {
  const url = appShareUrl();
  try {
    if (navigator.share) {
      await navigator.share({ title, text, url });
      showToast("シェアしました");
    } else {
      await copyShareText(`${text}\n\n${url}`);
      showToast(copiedMessage);
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      try { await copyShareText(`${text}\n\n${url}`); showToast(copiedMessage); }
      catch { showToast("シェアできませんでした"); }
    }
  }
}

async function shareApp() {
  await sharePayload({
    title: "よむよる — 物語を、聴く夜。",
    text: "ジャンルと気分から短編小説をつくり、いろいろな声で楽しめる『よむよる』。あなたも今夜の物語をつくってみませんか？",
    copiedMessage: "公開リンクをコピーしました",
  });
}

async function shareStory() {
  if (!state.activeStory) return;
  const excerpt = state.activeStory.paragraphs[0].slice(0, 90);
  await sharePayload({
    title: `「${state.activeStory.title}」— よむよる`,
    text: `「${state.activeStory.title}」\n\n${excerpt}${state.activeStory.paragraphs[0].length > 90 ? "…" : ""}\n\n続きを読む・自分の物語をつくる`,
    copiedMessage: "物語と公開リンクをコピーしました",
  });
}

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function scrollToCreate() { $("#create").scrollIntoView({ behavior: "smooth" }); }

const ONBOARDING_KEY = "yomuyoru-onboarding-seen";
let onboardingStep = 0;
let onboardingReturnFocus = null;

function hasSeenOnboarding() {
  try { return localStorage.getItem(ONBOARDING_KEY) === "1"; }
  catch { return false; }
}

function rememberOnboarding() {
  try { localStorage.setItem(ONBOARDING_KEY, "1"); }
  catch { /* The guide can still be used when storage is unavailable. */ }
}

function renderOnboarding() {
  $$("[data-onboarding-step]").forEach((slide, index) => {
    const active = index === onboardingStep;
    slide.classList.toggle("active", active);
    slide.setAttribute("aria-hidden", String(!active));
  });
  $$("[data-onboarding-dot]").forEach((dot, index) => {
    const active = index === onboardingStep;
    dot.classList.toggle("active", active);
    dot.setAttribute("aria-current", active ? "step" : "false");
  });
  $(".onboarding-dots").setAttribute("aria-label", `使い方ガイド ${onboardingStep + 1} / 3`);
  $("#onboardingBack").hidden = onboardingStep === 0;
  $("#onboardingNext").innerHTML = onboardingStep === 2
    ? "物語をつくってみる <span aria-hidden=\"true\">→</span>"
    : "次へ <span aria-hidden=\"true\">→</span>";
}

function openOnboarding({ force = false } = {}) {
  if (!force && hasSeenOnboarding()) return;
  onboardingReturnFocus = document.activeElement;
  onboardingStep = 0;
  renderOnboarding();
  const guide = $("#onboarding");
  guide.classList.add("open");
  guide.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTimeout(() => $("#skipOnboarding").focus(), 80);
}

function closeOnboarding({ startCreating = false } = {}) {
  rememberOnboarding();
  const guide = $("#onboarding");
  guide.classList.remove("open");
  guide.setAttribute("aria-hidden", "true");
  if (!$("#reader").classList.contains("open") && !$("#voicePicker").classList.contains("open")) {
    document.body.style.overflow = "";
  }
  if (startCreating) {
    setTimeout(() => {
      scrollToCreate();
      $(".genre-card.selected")?.focus({ preventScroll: true });
    }, 240);
  } else if (onboardingReturnFocus instanceof HTMLElement) {
    setTimeout(() => onboardingReturnFocus.focus({ preventScroll: true }), 80);
  }
}

function goToOnboardingStep(step) {
  onboardingStep = Math.max(0, Math.min(2, step));
  renderOnboarding();
}

$$(".genre-card").forEach((button) => button.addEventListener("click", () => {
  state.genre = button.dataset.genre;
  $$(".genre-card").forEach(item => {
    const active = item === button;
    item.classList.toggle("selected", active);
    item.setAttribute("aria-checked", String(active));
  });
}));

$$("#lengthChoice button").forEach(button => button.addEventListener("click", () => {
  state.length = button.dataset.length;
  $$("#lengthChoice button").forEach(item => item.classList.toggle("selected", item === button));
}));

$$("[data-scroll='create'], #heroCreate, #headerCreate").forEach(button => button.addEventListener("click", scrollToCreate));
$("#headerShare").addEventListener("click", shareApp);
[$("#guideButton"), $("#footerGuide")].forEach(button => button.addEventListener("click", () => openOnboarding({ force: true })));
$("#skipOnboarding").addEventListener("click", () => closeOnboarding());
$$("[data-close-onboarding]").forEach(element => element.addEventListener("click", () => closeOnboarding()));
$("#onboardingBack").addEventListener("click", () => goToOnboardingStep(onboardingStep - 1));
$("#onboardingNext").addEventListener("click", () => {
  if (onboardingStep === 2) closeOnboarding({ startCreating: true });
  else goToOnboardingStep(onboardingStep + 1);
});
$$("[data-onboarding-dot]").forEach(dot => dot.addEventListener("click", () => goToOnboardingStep(Number(dot.dataset.onboardingDot))));
$("#surpriseMe").addEventListener("click", () => {
  const keys = Object.keys(genres);
  state.genre = keys[Math.floor(Math.random() * keys.length)];
  const choice = $(`.genre-card[data-genre="${state.genre}"]`);
  choice.click();
  showGenerating();
});
$("#randomPrompt").addEventListener("click", () => {
  $("#storyPrompt").value = promptIdeas[Math.floor(Math.random() * promptIdeas.length)];
  $("#storyPrompt").focus();
});
$("#generateStory").addEventListener("click", showGenerating);
$$("[data-close-reader]").forEach(button => button.addEventListener("click", closeReader));
$("#playButton").addEventListener("click", toggleSpeech);
$("#speedButton").addEventListener("click", changeSpeed);
$("#voiceButton").addEventListener("click", openVoicePicker);
$$("[data-close-voice]").forEach(button => button.addEventListener("click", closeVoicePicker));
$$("[data-voice-style]").forEach(button => button.addEventListener("click", () => selectVoiceStyle(button.dataset.voiceStyle)));
$("#previewVoice").addEventListener("click", previewSelectedVoice);
$("#rewindButton").addEventListener("click", () => seekRelative(-10));
$("#forwardButton").addEventListener("click", () => seekRelative(10));
$("#favoriteButton").addEventListener("click", toggleFavorite);
$("#shareButton").addEventListener("click", shareStory);
$("#progressTrack").addEventListener("click", event => {
  const rect = event.currentTarget.getBoundingClientRect();
  const percent = (event.clientX - rect.left) / rect.width * 100;
  seekToPercent(percent, state.speaking);
});

$$(".shelf-tabs button").forEach(button => button.addEventListener("click", () => {
  state.shelf = button.dataset.shelf;
  $$(".shelf-tabs button").forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
  });
  renderShelf();
}));

$("#mobileFavorites").addEventListener("click", () => {
  $(".shelf-tabs [data-shelf='favorite']").click();
  $("#library").scrollIntoView({ behavior: "smooth" });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && $("#onboarding").classList.contains("open")) closeOnboarding();
  else if (event.key === "Escape" && $("#voicePicker").classList.contains("open")) closeVoicePicker();
  else if (event.key === "Escape" && $("#reader").classList.contains("open")) closeReader();
  if (event.key === "Tab" && $("#onboarding").classList.contains("open")) {
    const focusable = $$("button:not([hidden])", $("#onboarding"));
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
  if (event.code === "Space" && $("#reader").classList.contains("open") && !["INPUT", "BUTTON"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    toggleSpeech();
  }
});

window.addEventListener("beforeunload", () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); });
if ("speechSynthesis" in window) {
  loadVoices();
  speechSynthesis.addEventListener?.("voiceschanged", loadVoices);
  setTimeout(loadVoices, 250);
}
updateVoiceStyleSelection();
updateVoiceButton();
renderShelf();
setTimeout(() => openOnboarding({ force: new URLSearchParams(location.search).has("guide") }), 260);
