import { IsIn, IsOptional, IsString } from "class-validator";

export class ListArticlesQueryDto {
  @IsOptional()
  @IsString()
  municipality?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsIn(["draft", "review", "scheduled", "published", "archived"])
  status?: string;
}

