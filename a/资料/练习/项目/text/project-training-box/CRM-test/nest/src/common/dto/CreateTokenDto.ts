import { ApiProperty } from '@nestjs/swagger';

export class CreateTokenDto {
  @ApiProperty({ description: '短token' })
  accessToken: string;
  @ApiProperty({ description: '长token' })
  refreshToken: string;
}
