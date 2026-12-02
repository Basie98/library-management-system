import { BadRequestException, ConflictException, Injectable } from "@nestjs/common";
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

    const bookingDate = new Date(dto.date);

    const existingBooking = await this.prisma.booking.findFirst({
      where: {
        space: dto.space,
        date: bookingDate,
        startTime: { lt: dto.endTime },
        endTime: { gt: dto.startTime },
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
        space: dto.space,
        date: bookingDate,
        startTime: dto.startTime,
        endTime: dto.endTime,
      },
    });
  }
}
