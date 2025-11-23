const books = [
  {
    id: 1,
    title: "The Silent Forest",
    author: "Ava Greenwood",
    category: "Fiction",
    description: "A haunting tale of love and loss set in a mysterious woodland village.",
    cover: "https://image.tmdb.org/t/p/original/tstXIPfz8nM3MOjHlbQryZerehT.jpg"
  },
  {
    id: 2,
    title: "Mind Over Matter",
    author: "Dr. Rajiv Menon",
    category: "Self-Help",
    description: "A practical guide to mastering your thoughts and transforming your life.",
    cover: "https://m.media-amazon.com/images/I/817pL6t1gbL._SL1500_.jpg"
  },
  {
    id: 3,
    title: "Cosmic Drift",
    author: "Lena Torres",
    category: "Science Fiction",
    description: "An interstellar adventure through wormholes, alien civilizations, and quantum mysteries.",
    cover: "https://images.igdb.com/igdb/image/upload/t_1080p/co8jag.jpg"
  },
  {
    id: 4,
    title: "The Truth About Time",
    author: "Neil Chambers",
    category: "Non Fiction",
    description: "Exploring the physics, philosophy, and psychology of time itself.",
    cover: "https://tse2.mm.bing.net/th/id/OIP.4jPVGTy_Wd7nYVTc_qBCjAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 5,
    title: "Unmasking Genius",
    author: "Priya Desai",
    category: "Biographies",
    description: "The untold story of a brilliant mind who changed the course of modern science.",
    cover: "https://substackcdn.com/image/fetch/f_auto,q_auto:good,fl_progressive:steep/https://substack-post-media.s3.amazonaws.com/public/images/546f70aa-3bce-4f63-b56a-79c7634a4942_662x1000.jpeg"
  },
  {
    id: 6,
    title: "The Crimson Cipher",
    author: "Elliot Kane",
    category: "Mystery",
    description: "A cryptologist races against time to decode a message that could save millions.",
    cover: "https://m.media-amazon.com/images/I/61+p0yLgeEL._SL1000_.jpg"
  },
  {
    id: 7,
    title: "Echoes of Atlantis",
    author: "Marcus Vellum",
    category: "Science Fiction",
    description: "A deep-sea archaeologist uncovers secrets that could rewrite human history.",
    cover: "https://cdn.discordapp.com/splashes/1263096875330834463/ca78fc02119299b9db1621653c545c4b.png?size=512"
  },
  {
    id: 8,
    title: "The Mindful Path",
    author: "Sofia Lin",
    category: "Self Help",
    description: "A gentle guide to mindfulness, inner peace, and living with intention.",
    cover: "https://m.media-amazon.com/images/I/61OLtVBvOoL.jpg"
  },
  {
    id: 9,
    title: "The Last Manuscript",
    author: "Julian Roth",
    category: "Mystery",
    description: "A rare book dealer stumbles upon a manuscript that leads to a deadly conspiracy.",
    cover: "https://www.escaperoomsmaster.com/wp-content/uploads/2015/11/Last-Manuscript-jpg-804x1024.jpg"
  },
  {
    id: 10,
    title: "Beyond the Horizon",
    author: "Nia Carter",
    category: "Fiction",
    description: "A coming-of-age story set in a coastal town where dreams meet reality.",
    cover: "https://image.tmdb.org/t/p/original/nQOh2FruQijwiR3e35qzLjFdWGj.jpg"
  },
  {
    id: 11,
    title: "The Quantum Paradox",
    author: "Dr. Ethan Zhao",
    category: "Non Fiction",
    description: "An accessible dive into quantum mechanics and its philosophical implications.",
    cover: "https://m.media-amazon.com/images/I/51c4QW3+HfL.jpg"
  },
  {
    id: 12,
    title: "Trailblazer",
    author: "Maya Singh",
    category: "Biographies",
    description: "The inspiring journey of a woman who broke barriers in tech and society.",
    cover: "https://tse1.mm.bing.net/th/id/OIP.Ouk-iqoBh0nQmfIInMP0ZQHaLH?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 13,
    title: "The Forgotten Code",
    author: "Leo Anders",
    category: "Mystery",
    description: "A hacker uncovers a buried algorithm that could change the world—or destroy it.",
    cover: "https://m.media-amazon.com/images/I/81OiXKT-J9L._SL1500_.jpg"
  },
  {
    id: 14,
    title: "Starlight Rebellion",
    author: "Talia Monroe",
    category: "Science Fiction",
    description: "A rebel pilot leads a daring mission against a galactic empire.",
    cover: "https://tse2.mm.bing.net/th/id/OIP.DIo8btbQ91yDg5n3V-13WAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 15,
    title: "The Art of Stillness",
    author: "Kenji Mori",
    category: "Self-Help",
    description: "Lessons from Zen philosophy on how to slow down and reconnect with life.",
    cover: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781471138874/the-art-of-stillness-9781471138874_lg.jpg"
  },
  {
    id: 16,
    title: "Whispers in the Library",
    author: "Clara Bennett",
    category: "Fiction",
    description: "A librarian discovers a hidden room filled with books that tell the future.",
    cover: "https://m.media-amazon.com/images/I/41FsrskipWL._SY445_SX342_.jpg"
  }
];
export default books;