import { IsIn } from "class-validator";

export class UpdateArticleStatusDto {
  @IsIn(["draft", "review", "scheduled", "published", "archived"])
  status!: string;
}

