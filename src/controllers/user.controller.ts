import { Request,Response } from "express";
import { CreateUserDTO } from "../dtos/user.dto";
import { UserService } from "../services/user.service";


let userService: UserService = new UserService();

export class UserController {

}