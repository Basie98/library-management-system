
import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

async function main() {
  // Create 4 genres
  const fiction = await prisma.genre.upsert({
    where: { name: "Fiction" },
    update: {},
    create: {
      name: "Fiction",
      description: "Imaginary stories and novels",
    },
  });

  const science = await prisma.genre.upsert({
    where: { name: "Science" },
    update: {},
    create: {
      name: "Science",
      description: "Scientific discoveries and knowledge",
    },
  });

  const history = await prisma.genre.upsert({
    where: { name: "History" },
    update: {},
    create: {
      name: "History",
      description: "Historical events and biographies",
    },
  });

  const technology = await prisma.genre.upsert({
    where: { name: "Technology" },
    update: {},
    create: {
      name: "Technology",
      description: "Computers, programming and innovation",
    },
  });

  // Create 15 books
  const books = [
    { title: "Things Fall Apart", author: "Chinua Achebe", isbn: "9780385474542", genreId: fiction.id },
    { title: "Purple Hibiscus", author: "Chimamanda Ngozi Adichie", isbn: "9781616202415", genreId: fiction.id },
    { title: "The Alchemist", author: "Paulo Coelho", isbn: "9780061122415", genreId: fiction.id },
    { title: "Half of a Yellow Sun", author: "Chimamanda Ngozi Adichie", isbn: "9781400095209", genreId: fiction.id },

    { title: "A Brief History of Time", author: "Stephen Hawking", isbn: "9780553380163", genreId: science.id },
    { title: "The Selfish Gene", author: "Richard Dawkins", isbn: "9780198788607", genreId: science.id },
    { title: "Cosmos", author: "Carl Sagan", isbn: "9780345539434", genreId: science.id },
    { title: "The Gene", author: "Siddhartha Mukherjee", isbn: "9781476733524", genreId: science.id },

    { title: "Long Walk to Freedom", author: "Nelson Mandela", isbn: "9780316548182", genreId: history.id },
    { title: "The Diary of a Young Girl", author: "Anne Frank", isbn: "9780553296983", genreId: history.id },
    { title: "The Art of War", author: "Sun Tzu", isbn: "9781590302255", genreId: history.id },

    { title: "Clean Code", author: "Robert C. Martin", isbn: "9780132350884", genreId: technology.id },
    { title: "The Pragmatic Programmer", author: "David Thomas", isbn: "9780135957059", genreId: technology.id },
    { title: "Introduction to Algorithms", author: "Thomas H. Cormen", isbn: "9780262046305", genreId: technology.id },
    { title: "Code", author: "Charles Petzold", isbn: "9780735611313", genreId: technology.id },
  ];

  for (const book of books) {
    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {},
      create: book,
    });
  }

  console.log("Seed completed: 4 genres and 15 books created.");
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
