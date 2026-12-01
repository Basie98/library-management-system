import {
  Injectable,
  NotFoundException,
  ConflictException,
} from "@nestjs/common";
import { Prisma } from "../../generated/prisma";
import { PrismaService } from "../prisma/prisma.service";
import { CreateGenreDto } from "./dto/create-genre.dto";
import { UpdateGenreDto } from "./dto/update-genre.dto";

@Injectable()
export class GenresService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateGenreDto) {
    try {
      return await this.prisma.genre.create({
        data: dto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw new ConflictException("A genre with this name already exists.");
      }
      throw error;
    }
  }

  async findAll() {
    return this.prisma.genre.findMany({
      orderBy: { name: "asc" },
    });
  }

  async findOne(id: string) {
    const genre = await this.prisma.genre.findUnique({
      where: { id },
    });

    if (!genre) {
      throw new NotFoundException("Genre not found.");
    }

    return genre;
  }

  async update(id: string, dto: UpdateGenreDto) {
    await this.findOne(id);

    try {
      return await this.prisma.genre.update({
        where: { id },
        data: dto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw new ConflictException("A genre with this name already exists.");
      }
      throw error;
    }
  }

  async remove(id: string) {
    await this.findOne(id);

    const booksCount = await this.prisma.book.count({
      where: { genreId: id },
    });

    if (booksCount > 0) {
      throw new ConflictException(
        "Cannot delete a genre that still has books.",
      );
    }

    return this.prisma.genre.delete({
      where: { id },
    });
  }
}