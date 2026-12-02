import {
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateBorrowRequestDto } from "./dto/create-borrow-request.dto";
import { calculateFine } from "./fine-calculator";
import { BorrowStatus } from "../../generated/prisma";

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateBorrowRequestDto) {
    const books = await this.prisma.book.findMany({
      where: {
        id: { in: dto.bookIds },
      },
      select: { id: true },
    });

    if (books.length !== new Set(dto.bookIds).size) {
      throw new NotFoundException(
        "One or more selected books could not be found.",
      );
    }

    return this.prisma.$transaction(
      dto.bookIds.map((bookId) =>
        this.prisma.borrowRequest.create({
          data: {
            userId,
            bookId,
          },
          include: {
            book: true,
          },
        }),
      ),
    );
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async updateStatus(id: string, status: BorrowStatus) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException("Borrow request not found.");
    }

    const returnDate =
      status === BorrowStatus.RETURNED ? new Date() : null;

    const fineAmount =
      returnDate && request.dueDate
        ? calculateFine(request.dueDate, returnDate, 5)
        : request.fineAmount;

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status,
        ...(returnDate && { returnDate }),
        fineAmount,
      },
      include: {
        book: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }
}