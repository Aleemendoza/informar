import { Body, Controller, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { ArticlesService } from "./articles.service";
import { CreateArticleDto } from "./dto/create-article.dto";
import { ListArticlesQueryDto } from "./dto/list-articles-query.dto";
import { UpdateArticleStatusDto } from "./dto/update-article-status.dto";

@Controller("articles")
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Get()
  list(@Query() query: ListArticlesQueryDto) {
    return this.articlesService.list(query);
  }

  @Get(":slug")
  getBySlug(@Param("slug") slug: string) {
    return this.articlesService.getBySlug(slug);
  }

  @Post()
  create(@Body() dto: CreateArticleDto) {
    return this.articlesService.create(dto);
  }

  @Patch(":id/status")
  updateStatus(@Param("id") id: string, @Body() dto: UpdateArticleStatusDto) {
    return this.articlesService.updateStatus(id, dto.status);
  }
}
