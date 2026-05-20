import { IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateArticleDto {
  @IsString()
  @MinLength(8)
  @MaxLength(180)
  title!: string;

  @IsString()
  @MinLength(16)
  @MaxLength(320)
  excerpt!: string;

  @IsString()
  @MinLength(40)
  contentText!: string;

  @IsOptional()
  @IsString()
  authorId?: string;
}
