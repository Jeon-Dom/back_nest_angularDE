import { Injectable } from '@nestjs/common';
import { LoginAuthDto } from './dto/login-auth.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private jwtService: JwtService) {}
    login(crendenciales: LoginAuthDto) {  
<<<<<<< HEAD

        let payload = {email:"admin@gmail.com", id:1}
        const token = this.jwtService.sign(payload);
        return {token:token};    
=======
        let payload={email:"admin@gmail.com", id:1}
        const token=this.jwtService.sign(payload)
        return {token:token};
>>>>>>> e0c9e510cf0d7a407d4446f49eed957b6c4b6082
    }
}