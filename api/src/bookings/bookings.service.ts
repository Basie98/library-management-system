import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateBookingDto } from "./dto/create-booking.dto";

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateBookingDto) {
    if (dto.endTime <= dto.startTime) {
      throw new BadRequestException(
        "End time must be later than start time.",
      );
    }

    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });

    if (!space) {
      throw new NotFoundException("Selected space was not found.");
    }

    const bookingDate = new Date(dto.date);

    const existingBooking = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date: bookingDate,
        startTime: { lt: dto.endTime },
        endTime: { gt: dto.startTime },
        status: { not: "CANCELLED" },
      },
    });

    if (existingBooking) {
      throw new ConflictException(
        "This space is already booked for the selected time.",
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date: bookingDate,
        startTime: dto.startTime,
        endTime: dto.endTime,
      },
    });
  }

  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        space: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findSpaces() {
    return this.prisma.space.findMany({
      orderBy: {
        name: "asc",
      },
    });
  }
}