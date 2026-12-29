import { type Request } from "express";
import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { REQ_USER_KEY } from "../constants/auth.constants.js";
import { type Payload } from "../interfaces/auth.interface.js";


export const ActiveUser = createParamDecorator((field:undefined | keyof Payload ,context:ExecutionContext)=>{
    const request= context.switchToHttp().getRequest() as Request
    const user = request[REQ_USER_KEY]
    if(field) return user?.[field]
    return request.user
})