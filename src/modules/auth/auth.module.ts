import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
<<<<<<< HEAD
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports:[
    JwtModule.register({
      secret: 'MI CODIGO SECRETO',
      signOptions: { expiresIn: '3600s' }
    })
  ],

  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
})
export class AuthModule {}
 
=======
import { jwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    JwtModule.register({
      secret: "Mi codigo secreto",
      signOptions: {expiresIn:'60s'}

    })
  ],
  controllers: [AuthController],
  providers: [AuthService, jwtStrategy]
})
export class AuthModule {
  
}
>>>>>>> e0c9e510cf0d7a407d4446f49eed957b6c4b6082
