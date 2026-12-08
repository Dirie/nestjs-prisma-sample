import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { PrismaModule } from "../prisma/prisma.module.js";
import { AuthModule } from "../auth/auth.module.js";
import { JwtAuthGuard } from "../auth/jwt-auth.guard.js";
import { RolesGuard } from "../auth/roles.guard.js";
import { TenantsModule } from "../tenants/tenant.modules.js";
import { UsersModule } from "../users/users.module.js";
import { OrdersModule } from "../orders/orders.module.js";

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    TenantsModule,
    UsersModule,
    OrdersModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule {}