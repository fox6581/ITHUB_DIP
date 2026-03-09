import { Repository } from "typeorm";
import { User } from "./users.entity";
export declare class UsersService {
    private usersRepo;
    constructor(usersRepo: Repository<User>);
    create(name: string, email: string, password: string, phone: string): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
}
