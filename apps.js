/*
 * 掲載するアプリとゲームの一覧。ここを書き換えるだけでページが変わる。
 *
 * 追加するとき:
 *   1. アイコン (正方形 512px くらい) を assets/icons/ に置く
 *   2. 下の APPS に 1 件足す。platform は SECTIONS の id のどれか
 *   3. 動画があれば assets/videos/ に置いて video に書く (mp4。YouTube などの URL でもよい)
 *      動画が無ければ画面写真を assets/posters/ に置いて poster に書く。
 *      mediaShape で縦長 "tall" (iPhone の画面) か横長 "wide" (Mac・ゲーム) を選ぶ。
 *      書かなければ、動画は縦長、画面写真は横長として扱う
 *   4. スクショは assets/shots/ に置いて shots に並べる (説明文の下に横並びで出る。タップで拡大)
 *   5. サポートページがあれば support に URL を書く
 *   6. motif はトップ右に出る図形 (tree / moon / mountain / record / paw / egg / plane / note / circle)。
 *      新しい形は bg.js の MOTIFS に足す
 *   7. en に英語版の文言を書く (sub / desc / genre など。書かなかった項目は日本語のまま出る)
 *      英語版のストア素材があれば、en にも video / poster / shots を書く (ファイル名は <slug>-en)
 *
 * ページ内リンク: https://kizzz9.github.io/#tabilm のように、アイコンのファイル名でそのアプリへ飛べる。
 *   別の名前にしたいときは slug: "..." を書く。#ios / #mac / #roblox はプラットフォームの区切り
 *
 * 新しいプラットフォーム (Windows、Steam など) を増やすときは SECTIONS に 1 行足す。
 * アプリが 0 件のプラットフォームはページに出ない。
 * 同じプラットフォームに複数あると、スクロールで入るたびに主役がランダムに入れ替わる (直前と同じものは出ない)。
 */

window.SECTIONS = [
  { id: "mac", label: "Mac", title: "Mac のアプリ", en: { title: "Mac apps" } },
  { id: "ios", label: "iOS", title: "iPhone のアプリ", en: { title: "iPhone apps" } },
  { id: "roblox", label: "Roblox", title: "Roblox のゲーム", en: { title: "Roblox games" } },
];

window.APPS = [
  {
    platform: "mac",
    name: "Canopy",
    sub: "SwiftUI の構造を診るツール",
    desc: "AI に書かせた SwiftUI、ビルドは通るけれど中身は大丈夫？ フォルダを開くだけで、すべての View の構造をツリーで見せる。ノードの数、ネストの深さ、@State の数から、先に直すべき View が分かる。コードには触らない読み取り専用なので、Xcode の横に開いておける。",
    url: "https://apps.apple.com/app/id6760962104",
    store: "Mac App Store",
    icon: "assets/icons/canopy.png",
    iconShape: "free", // 透過 PNG で形ができているもの。iOS の正方形アイコンは "ios"
    genre: "開発ツール",
    year: 2026,
    video: "assets/videos/canopy.mp4",
    poster: "assets/posters/canopy.jpg",
    mediaShape: "wide",
    shots: ["assets/shots/canopy-1.jpg", "assets/shots/canopy-2.jpg", "assets/shots/canopy-3.jpg", "assets/shots/canopy-4.jpg", "assets/shots/canopy-5.jpg"],
    support: "https://kizzz9.github.io/canopy-support/",
    motif: "tree",
    en: {
      sub: "SwiftUI Inspector",
      desc: "Your AI-written SwiftUI builds and runs, but is it healthy inside? Open a project folder and Canopy shows every View as a tree. Node counts, nesting depth and @State counts tell you which View to fix first. It is read-only and never touches your code, so it can stay open next to Xcode.",
      genre: "Developer Tools",
      support: "https://kizzz9.github.io/canopy-support/en/",
      video: "assets/videos/canopy-en.mp4",
      poster: "assets/posters/canopy-en.jpg",
      shots: ["assets/shots/canopy-en-1.jpg", "assets/shots/canopy-en-2.jpg", "assets/shots/canopy-en-3.jpg", "assets/shots/canopy-en-4.jpg", "assets/shots/canopy-en-5.jpg"],
    },
    color: { bg: "#123d29", ink: "#e6f3ea", pop: "#7cc79c" },
  },
  {
    platform: "ios",
    name: "デバフタイマー",
    latin: "DebuffTimer",
    sub: "危機感型の睡眠アプリ",
    desc: "起きてからの時間を、脳の分身「ヨイ」の姿で見せる睡眠アプリ。起き続けるほどヨイは黄色く、赤くなり、最後はひび割れる。17 時間起きた脳の判断力は、ほろ酔いと同じくらいまで落ちる。その危うさを数字ではなく見た目で突きつけて、今夜早く寝る理由をつくる。",
    url: "https://apps.apple.com/app/id6791829009",
    store: "App Store",
    icon: "assets/icons/debufftimer.jpg",
    iconShape: "ios",
    genre: "ヘルスケア",
    year: 2026,
    video: "assets/videos/debufftimer.mp4",
    poster: "assets/posters/debufftimer.jpg",
    shots: ["assets/shots/debufftimer-1.jpg", "assets/shots/debufftimer-2.jpg", "assets/shots/debufftimer-3.jpg", "assets/shots/debufftimer-4.jpg", "assets/shots/debufftimer-5.jpg", "assets/shots/debufftimer-6.jpg", "assets/shots/debufftimer-7.jpg"],
    support: "https://kizzz9.github.io/debufftimer-support/",
    motif: "moon",
    en: {
      name: "DebuffTimer",
      sub: "Sleep by Fear",
      desc: "Shows how long you have been awake through Yoi, your brain's avatar. The longer you stay up, the more Yoi turns yellow, then red, and finally cracks. After 17 hours awake, your judgment drops to about the level of being tipsy. DebuffTimer shows that risk as a look, not a number, and gives you a reason to sleep earlier tonight.",
      genre: "Health & Fitness",
      support: "https://kizzz9.github.io/debufftimer-support/en/",
      video: "assets/videos/debufftimer-en.mp4",
      poster: "assets/posters/debufftimer-en.jpg",
      shots: ["assets/shots/debufftimer-en-1.jpg", "assets/shots/debufftimer-en-2.jpg", "assets/shots/debufftimer-en-3.jpg", "assets/shots/debufftimer-en-4.jpg", "assets/shots/debufftimer-en-5.jpg", "assets/shots/debufftimer-en-6.jpg", "assets/shots/debufftimer-en-7.jpg"],
    },
    color: { bg: "#e5322d", ink: "#140606", pop: "#140606" },
  },
  {
    platform: "ios",
    name: "Tabilm",
    sub: "旅のしおりと自動 Vlog",
    desc: "旅のしおりを作って、予定ごとに 2 秒ずつ撮るだけで、旅の Vlog ができあがる。撮った素材は「おまかせ」が BGM に合わせてつなぎ、縦型の動画に仕上げる。予定、地図、天気、持ち物リストもひとつのアプリにまとまる。",
    url: "https://apps.apple.com/app/id6777381732",
    store: "App Store",
    icon: "assets/icons/tabilm.jpg",
    iconShape: "ios",
    genre: "旅行",
    year: 2026,
    video: "assets/videos/tabilm.mp4",
    poster: "assets/posters/tabilm.jpg",
    shots: ["assets/shots/tabilm-1.jpg", "assets/shots/tabilm-2.jpg", "assets/shots/tabilm-3.jpg", "assets/shots/tabilm-4.jpg", "assets/shots/tabilm-5.jpg", "assets/shots/tabilm-6.jpg", "assets/shots/tabilm-7.jpg", "assets/shots/tabilm-8.jpg", "assets/shots/tabilm-9.jpg"],
    support: "https://kizzz9.github.io/tabilm-support/",
    motif: "mountain",
    en: {
      sub: "Trip Plans & Auto Vlog",
      desc: "Plan your trip, shoot two seconds at each stop, and your travel Vlog is done. \"Make It for Me\" stitches the clips together to music and finishes a vertical Vlog. Your itinerary, map, weather and packing list live in the same app.",
      genre: "Travel",
      support: "https://kizzz9.github.io/tabilm-support/en/",
      video: "assets/videos/tabilm-en.mp4",
      poster: "assets/posters/tabilm-en.jpg",
      shots: ["assets/shots/tabilm-en-1.jpg", "assets/shots/tabilm-en-2.jpg", "assets/shots/tabilm-en-3.jpg", "assets/shots/tabilm-en-4.jpg", "assets/shots/tabilm-en-5.jpg", "assets/shots/tabilm-en-6.jpg", "assets/shots/tabilm-en-7.jpg", "assets/shots/tabilm-en-8.jpg", "assets/shots/tabilm-en-9.jpg"],
    },
    color: { bg: "#f39a4a", ink: "#2a160a", pop: "#fff3df" },
  },
  {
    platform: "ios",
    name: "Runback",
    sub: "Apple Music の曲順をとっておく",
    desc: "Apple Music の横に置いておく、小さな相棒。自動再生でいい流れが続いたら、その 2〜10 曲を曲順ごと「セット」に残す。あとからタップひとつで、ミュージックが同じ順に流し直す。プレイリストを作るほどではない、あの夜の流れのために。",
    url: "https://apps.apple.com/app/id6832275879",
    store: "App Store",
    icon: "assets/icons/runback.jpg",
    iconShape: "ios",
    genre: "ミュージック",
    year: 2026,
    poster: "assets/posters/runback.jpg",
    mediaShape: "tall",
    shots: ["assets/shots/runback-1.jpg", "assets/shots/runback-2.jpg", "assets/shots/runback-3.jpg", "assets/shots/runback-4.jpg", "assets/shots/runback-5.jpg", "assets/shots/runback-6.jpg"],
    support: "https://kizzz9.github.io/runback-support/",
    motif: "record",
    en: {
      sub: "Song Sets",
      desc: "A small companion that sits next to Apple Music. When Autoplay (∞) serves a run of songs you love, save those 2 to 10 tracks in order as a set. Later, one tap and Music plays them again in the same order. For the late-night run of songs that never needed a playlist.",
      genre: "Music",
      support: "https://kizzz9.github.io/runback-support/en/",
      poster: "assets/shots/runback-en-1.jpg",
      shots: ["assets/shots/runback-en-1.jpg", "assets/shots/runback-en-2.jpg", "assets/shots/runback-en-3.jpg", "assets/shots/runback-en-4.jpg", "assets/shots/runback-en-5.jpg", "assets/shots/runback-en-6.jpg"],
    },
    color: { bg: "#14072b", ink: "#f4ecff", pop: "#ff3fae" },
  },
  {
    platform: "roblox",
    name: "Pet Heist Tycoon",
    sub: "ペット大泥棒",
    desc: "タマゴを孵してペットを集め、自分の区画を育てるタイクーン。育てるだけでは終わらない。ほかのプレイヤーの区画に忍び込んで、いちばん強いペットを盗み出せる。",
    url: "https://www.roblox.com/games/91644825581037",
    store: "Roblox",
    icon: "assets/icons/pet-heist.jpg",
    iconShape: "ios",
    genre: "タイクーン",
    year: 2026,
    poster: "assets/posters/pet-heist.jpg",
    shots: ["assets/shots/pet-heist-2.jpg", "assets/shots/pet-heist-3.jpg"],
    motif: "paw",
    en: {
      sub: "Steal the best pets",
      desc: "Hatch eggs, collect pets and grow your own plot in this tycoon. Raising them is only half the game: sneak into other players' plots and steal their strongest pet.",
      genre: "Tycoon",
    },
    color: { bg: "#ffd23f", ink: "#2b1a10", pop: "#2b1a10" },
  },
  {
    platform: "roblox",
    name: "Tiny Aces",
    sub: "おもちゃの飛行機で空中戦",
    desc: "顔のついたおもちゃの飛行機に乗って、巨大な家の中で撃ち合う空中戦。テーブルの脚をすり抜け、本棚をかすめ、天井の扇風機をくるっと回って、ほかの飛行機を撃ち落とす。1 試合 6 分、落とされてもすぐに出撃。人が少なくても BOT が入るので、いつでも飛べる。",
    url: "https://www.roblox.com/games/103572735033498",
    store: "Roblox",
    icon: "assets/icons/tinyaces.jpg",
    iconShape: "ios",
    genre: "アクション",
    year: 2026,
    mediaShape: "wide",
    video: "assets/videos/tinyaces-ja.mp4",
    poster: "assets/posters/tinyaces.jpg",
    shots: ["assets/shots/tinyaces-1.jpg", "assets/shots/tinyaces-2.jpg", "assets/shots/tinyaces-3.jpg"],
    motif: "plane",
    en: {
      sub: "Toy plane dogfights",
      desc: "Fly a tiny toy plane with a big face and dogfight through a giant house. Weave between table legs, skim the bookshelf, loop around the ceiling fan and shoot everyone else down. Six-minute rounds, instant relaunch, and bots fill every match so you can always fly.",
      genre: "Action",
      video: "assets/videos/tinyaces-en.mp4",
    },
    color: { bg: "#225acc", ink: "#f6f4f0", pop: "#ffd23f" },
  },
  {
    platform: "ios",
    name: "Strimo",
    sub: "歩いて育てるモンスター",
    desc: "毎日の歩数がモンスターの力になる、ドット絵の育成 RPG。歩いて貯めたポイントでダンジョンのサイコロを振り、戦って、進化させる。モンスターは自分でドット絵を描いて作れる。iPhone を持って出かけるだけで、すれ違った人のモンスターと戦え、Apple Watch でも遊べる。",
    url: "https://apps.apple.com/app/id6759969308",
    store: "App Store",
    icon: "assets/icons/strimo.jpg",
    iconShape: "ios",
    genre: "ゲーム",
    year: 2026,
    video: "assets/videos/strimo-ja.mp4",
    poster: "assets/posters/strimo.jpg",
    shots: ["assets/shots/strimo-1.jpg", "assets/shots/strimo-2.jpg", "assets/shots/strimo-3.jpg", "assets/shots/strimo-4.jpg", "assets/shots/strimo-5.jpg", "assets/shots/strimo-6.jpg", "assets/shots/strimo-7.jpg", "assets/shots/strimo-8.jpg"],
    mediaShape: "tall",
    motif: "egg",
    support: "https://kizzz9.github.io/strimo-support/",
    en: {
      sub: "Step-powered pixel monster RPG",
      desc: "A pixel-art monster RPG powered by your daily steps. Spend the points you walk up on dungeon dice, battle, and evolve. Draw your own monsters in pixel art. Just carry your iPhone and StreetPass battles you against the monsters of people you pass, and you can play on Apple Watch too.",
      genre: "Games",
      video: "assets/videos/strimo-en.mp4",
      support: "https://kizzz9.github.io/strimo-support/en/",
      poster: "assets/posters/strimo-en.jpg",
      shots: ["assets/shots/strimo-en-1.jpg", "assets/shots/strimo-en-2.jpg", "assets/shots/strimo-en-3.jpg", "assets/shots/strimo-en-4.jpg", "assets/shots/strimo-en-5.jpg", "assets/shots/strimo-en-6.jpg", "assets/shots/strimo-en-7.jpg", "assets/shots/strimo-en-8.jpg"],
    },
    color: { bg: "#8fdc5a", ink: "#10241a", pop: "#0f3b46" },
  },
];
