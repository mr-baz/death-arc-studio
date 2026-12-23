export interface Game {
  id: string // unique ID for routing
  title: string
  description: string
  status: "Released" | "In Development" | "Coming Soon"
  link?: string // when empty, don't show 'Download Now' button in game page
  logo?: string
  poster?: string
  fullDescription?: string
  gallery?: string[]
  videos?: string[]
}

export const games: Game[] = [
  {
    id: "spacy",
    title: "Spacy",
    description: "Vertical shoot’em-up arcade game set in deep space.",
    status: "Coming Soon",
    link: "",
    poster: "/posters/spacy.jpg",
    fullDescription:
      "Spacy is a fast-paced shoot’em-up arcade game. Fly through space, dodge obstacles and battle enemies in retro-inspired style.",
    gallery: ["/posters/spacy.jpg"],
    videos: ["https://pub-0f41f92617a344ca9cd73e0c61a67b6c.r2.dev/Videos/Spacy.mp4"],
  },
  {
    id: "tic-tac-toe-2",
    title: "Tic Tac Toe 2",
    description: "3D tic-tac-toe with Gobblet Gobblers rules.",
    status: "Released",
    link: "https://play.google.com/store/apps/details?id=com.DeathArc.TicTacToe2",
    logo: "https://play-lh.googleusercontent.com/MSyeIOAqsTMm-DZx4nzj7nJPHjPQcVtdazqLyjxUy1uFq4Ap1KgDVQIBa7JqCilhcw3B=w480-h960-rw",
    poster: "/posters/tic-tac-toe-2.jpg",
    fullDescription:
      "Tic Tac Toe 2 takes tic-tac-toe into 3D and adds the Gobblet Gobblers rules. Play against the AI or in multiplayer matches with friends.",
    gallery: ["/posters/tic-tac-toe-2.jpg"],
    videos: ["https://pub-0f41f92617a344ca9cd73e0c61a67b6c.r2.dev/Videos/TicTacToe%20-%20Final.mp4"],
  },
  {
    id: "lastbit",
    title: "Lastbit",
    description: "Survival strategy game: manage resources and outlast your opponents.",
    status: "Released",
    link: "",
    poster: "/posters/lastbit.jpg",
    fullDescription:
      "Lastbit is a survival strategy game. Manage resources, outthink your opponents and stay alive to be the last one standing.",
    gallery: ["/posters/lastbit.jpg"],
    videos: ["https://pub-0f41f92617a344ca9cd73e0c61a67b6c.r2.dev/Videos/LastOne.mp4"],
  },
  {
    id: "snake-tower",
    title: "Snake Tower",
    description: "Snake-shooter roguelike: swipe, grow and blast enemies.",
    status: "Coming Soon",
    link: "https://play.google.com/store/apps/details?id=com.DeathArc.SnakeTower",
    logo: "/snaketower.png",
    poster: "/posters/snake-tower.jpg",
    fullDescription:
      "Snake Tower mixes the classic snake mechanic with roguelike progression and shooter action. Swipe to move, grow your snake, blast enemies and unlock upgrades.",
    gallery: ["/posters/snake-tower.jpg"],
    videos: ["https://pub-0f41f92617a344ca9cd73e0c61a67b6c.r2.dev/Videos/SnakeTower.mp4"],
  },
  {
    id: "rushtaurant",
    title: "Rushtaurant",
    description: "A merge game set in a busy restaurant.",
    status: "Coming Soon",
    link: "",
    poster: "/posters/rushtaurant.jpg",
    fullDescription:
      "Rushtaurant is a fast restaurant management game. Merge and upgrade kitchen equipment to serve customers faster.",
    gallery: ["/posters/rushtaurant.jpg"],
    videos: ["https://pub-0f41f92617a344ca9cd73e0c61a67b6c.r2.dev/Videos/Rushtaurant.mp4"],
  },
  {
    id: "spinning-tank",
    title: "Spinning Tank",
    description:
      "One-tap arcade game: loop the track, reverse to dodge monsters and survive.",
    status: "Coming Soon",
    link: "",
    poster: "/posters/spinning-tank.jpg",
    fullDescription:
      "Spinning Tank is a one-tap arcade game. Your tank loops around an endless track; reverse direction to dodge enemies and survive as long as you can.",
    gallery: ["/posters/spinning-tank.jpg"],
    videos: ["https://pub-0f41f92617a344ca9cd73e0c61a67b6c.r2.dev/Videos/Spinning%20Tank.mp4"],
  },
  {
    id: "blacksmith",
    title: "BlackSmith",
    description:
      "Tower defense with roguelike, backpack and merge mechanics. Forge weapons to defend.",
    status: "Coming Soon",
    link: "",
    poster: "/posters/blacksmith.jpg",
    fullDescription:
      "BlackSmith is a tower defense game with roguelike progression, merge mechanics and a backpack. You play as a blacksmith, forging weapons and placing defenses to hold the line.",
    gallery: ["/posters/blacksmith.jpg"],
    videos: ["https://pub-0f41f92617a344ca9cd73e0c61a67b6c.r2.dev/Videos/Blacksmith.mp4"],
  },
  {
    id: "the-rolling-ball",
    title: "The Rolling Ball",
    description: "3D physics game about rolling a ball through tricky levels.",
    status: "Coming Soon",
    link: "",
    poster: "/posters/the-rolling-ball.jpg",
    fullDescription:
      "The Rolling Ball is a 3D physics game built around level design and physics challenges. Swipe to roll the ball, keep your momentum and reach the finish line.",
    gallery: ["/posters/the-rolling-ball.jpg"],
    videos: ["https://pub-0f41f92617a344ca9cd73e0c61a67b6c.r2.dev/Videos/BallRecord.mp4"],
  },
  {
    id: "peywane",
    title: "Peywane",
    description:
      "A word game built around the Sorani Kurdish language, where every puzzle is an opportunity to discover words, challenge your mind, and connect with Kurdish culture.",
    status: "Coming Soon",
    link: "",
    poster: "/posters/peywane.png",
    fullDescription: `Peywane (پەیوانە) is a Kurdish word game developed by Death Arc Studio, designed to bring the joy of word puzzles and the richness of the Sorani Kurdish language together.

Discover hidden words, connect letters, solve challenging word puzzles, complete quizzes, and take on Wordle-inspired challenges. Each game mode offers a different way to test your vocabulary, sharpen your thinking, and enjoy the language through play.

Beyond the puzzles, Peywane celebrates Kurdish identity and heritage. Its themed journey explores the world of Kurdish geography, culture, history, notable figures, literature, and legends, turning each stage into an opportunity to discover something new.

Whether you are a fluent Kurdish speaker, someone who wants to strengthen their vocabulary, or simply curious about the language, Peywane offers a playful way to engage with Kurdish words and culture.

Play with words. Discover a language. Connect with a culture.`,
    gallery: ["/posters/peywane.png", "/posters/peywane-2.png", "/posters/peywane-3.png"],
    videos: ["https://pub-0f41f92617a344ca9cd73e0c61a67b6c.r2.dev/Videos/Peywane.mp4"],
  },
]
