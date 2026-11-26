
# Library Management System

A library management system built using NestJS, Prisma ORM, and PostgreSQL hosted on Neon.

## Technologies Used

- Node.js
- NestJS
- Prisma ORM
- PostgreSQL
- Neon Database
- TypeScript

## Database Models

The database contains three main models:

- **User:** Stores user information, including name, email, and role.
- **Genre:** Stores book categories such as Fiction, Science, History, and Technology.
- **Book:** Stores book information, including title, author, ISBN, and genre.

## Schema Decisions

The Book model references the Genre model using a foreign key (`genreId`) instead of storing the genre name directly inside each book.

This design creates a one-to-many relationship because one genre can have many books, while each book belongs to one genre.

This approach was chosen because:

- It avoids repeating genre information in multiple book records.
- It reduces data duplication.
- It maintains data consistency.
- It allows genre information to be updated in one place.
- It uses referential integrity to ensure that each book references an existing genre.

## Database Setup

The project uses PostgreSQL hosted on Neon.

To configure the database:

1. Install the project dependencies.
2. Create a `.env` file inside the `api` folder.
3. Add your PostgreSQL connection string as `DATABASE_URL`.
4. Run Prisma migrations.
5. Run the database seed command.

## Database Seeding

The seed script creates:

- 4 genres.
- 15 books distributed across the genres.

Run the seed script from the `api` directory:

```bash
npx prisma db seed

