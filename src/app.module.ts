import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    JwtModule.register({
      secret: 'my-secret',
      signOptions: {
        expiresIn: '1h', // 1小时后过期
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
