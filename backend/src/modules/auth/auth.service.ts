import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserService } from '../user/user.service';
import { LoginDto, RegisterAdminDto } from './dto/auth.dto';
import { UserRole } from '../user/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {
    const user = await this.userService.findByEmail(loginDto.email);
    
    if (!user || !user.isActive || !user.passwordHash) {
      throw new UnauthorizedException('Invalid credentials provided.');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials provided.');
    }

    const payload = { 
      sub: user.id, 
      email: user.email, 
      role: user.role, 
      tenantId: user.tenantId 
    };

    return {
      accessToken: this.jwtService.sign(payload),
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      }
    };
  }

  async registerInitialAdmin(dto: RegisterAdminDto) {
    // Uses the transient UserService, meaning it's inherently scoping to the Subdomain/Tenant context
    const user = await this.userService.createUser({
      ...dto,
      passwordHash: dto.password, // Unhashed password triggers standard hash in UserService
      role: UserRole.ADMIN,
    });
    
    // Simulate structural tenant scopes internally bypassing external HTTP missing blocks implicitly
    (this.userService as any).req.tenantId = dto.tenantId;

    // Automatically log the admin in and vend a token immediately
    return this.login({ email: dto.email, password: dto.password });
  }
}
