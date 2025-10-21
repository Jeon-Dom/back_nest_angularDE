import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

@Injectable()
<<<<<<< HEAD
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: 'MI_CODIGO_SECRETO',
        });
    }
    async validate(payload: any) {
        return { userId: payload.sub, username: payload.username };
    } 
}
=======
export class jwtStrategy extends PassportStrategy(Strategy){
    constructor(){
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: "Mi_codigo_secreto"
        })
    }
    async validate(payload: any){
        return{email: payload.email, id:payload.id}

    }
 }

>>>>>>> e0c9e510cf0d7a407d4446f49eed957b6c4b6082
