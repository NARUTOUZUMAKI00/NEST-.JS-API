import { User } from '@prisma/client';
import { EditUserDto } from './dto';
import { UserService } from './user.service';
export declare class UserController {
    private userService;
    constructor(userService: UserService);
    getMe(user: User): {
        email: string;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        hash: string | null;
        firstName: string | null;
        lastName: string | null;
    };
    editUser(userId: number, dto: EditUserDto): Promise<{
        email: string;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        hash: string | null;
        firstName: string | null;
        lastName: string | null;
    }>;
}
