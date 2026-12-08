import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreateOrderDto } from "./dto/create-order.dto.js";

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateOrderDto) {
    const tenant = await this.prisma.tenant.findUnique({
      where: { id: dto.tenantId },
    });

    if (!tenant) {
      throw new NotFoundException(`Tenant ${dto.tenantId} not found`);
    }

    const user = await this.prisma.user.findUnique({
      where: { id: dto.userId },
    });

    if (!user || user.tenantId !== dto.tenantId) {
      throw new NotFoundException(
        `User ${dto.userId} does not belong to tenant ${dto.tenantId}`,
      );
    }

    return this.prisma.order.create({
      data: {
        tenantId: dto.tenantId,
        userId: dto.userId,
        amount: dto.amount,
        currency: dto.currency ?? "USD",
        status: dto.status ?? "PENDING",
        reference: `ORD-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 8)}`,
      },
      include: {
        tenant: true,
        user: true,
      },
    });
  }

  findAll(tenantId?: string) {
    return this.prisma.order.findMany({
      where: tenantId ? { tenantId } : undefined,
      include: {
        tenant: true,
        user: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findOne(id: string) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        tenant: true,
        user: true,
      },
    });

    if (!order) {
      throw new NotFoundException(`Order ${id} not found`);
    }

    return order;
  }

  async updateStatus(
    id: string,
    status: "PENDING" | "PAID" | "CANCELLED",
  ) {
    await this.findOne(id);

    return this.prisma.order.update({
      where: { id },
      data: { status },
      include: {
        tenant: true,
        user: true,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.order.delete({
      where: { id },
    });

    return {
      id,
      deleted: true,
    };
  }
}