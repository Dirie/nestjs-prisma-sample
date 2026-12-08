import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from "@nestjs/common";
import { OrdersService } from "./orders.service.js";
import { CreateOrderDto } from "./dto/create-order.dto.js";
import { JwtAuthGuard } from "../auth/jwt-auth.guard.js";
import { RolesGuard } from "../auth/roles.guard.js";
import { Roles } from "../auth/roles.decorator.js";
import { CurrentUser } from "../auth/current-user.decorator.js";
import type { AuthenticatedUser } from "../auth/roles.guard.js";

@Controller("orders")
@UseGuards(JwtAuthGuard, RolesGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(
    @Body() dto: CreateOrderDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.ordersService.create({
      ...dto,
      tenantId: user.tenantId,
      userId: user.id,
    });
  }

  @Get()
  findAll(
    @Query("tenantId") tenantId?: string,
    @CurrentUser() user?: AuthenticatedUser,
  ) {
    return this.ordersService.findAll(user?.tenantId ?? tenantId);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.ordersService.findOne(id);
  }

  @Patch(":id/status")
  @Roles("OWNER", "ADMIN")
  updateStatus(
    @Param("id") id: string,
    @Body() body: {
      status: "PENDING" | "PAID" | "CANCELLED";
    },
  ) {
    return this.ordersService.updateStatus(id, body.status);
  }

  @Delete(":id")
  @Roles("OWNER", "ADMIN")
  remove(@Param("id") id: string) {
    return this.ordersService.remove(id);
  }
}