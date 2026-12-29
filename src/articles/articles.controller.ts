import {
  Body,
  Controller,
  Delete,
  forwardRef,
  Get,
  Inject,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { ArticlesService } from './providers/articles.service.js';
import { UserService } from '../users/providers/users.service.js';
import { CreateArticleDTO } from './dtos/create-article.dto.js';
import { MetaOptionsService } from '../meta-options/providers/meta-options.services.js';
import { GetArticlesDTO } from './dtos/get-articles.dto.js';

@Controller('articles')
export class ArticlesController {
  constructor(
    private readonly articleService: ArticlesService,
    @Inject(forwardRef(() => ArticlesService))
    private readonly userService: UserService,
    private readonly metaOptionService: MetaOptionsService,
  ) {}

  @Post()
  public async createArticle(@Body() createArticleDTO: CreateArticleDTO) {
    const article = await this.articleService.create(createArticleDTO);
    return article;
  }

  @Get(':userId')
  public getUserArticle(@Param('userId', ParseIntPipe) userId: number) {
    const user = this.userService.findUser(userId);
    const article = this.articleService.getUserArticle(userId);
    return { user, article };
  }

  @Get()
  public getArticles(@Query() filters: GetArticlesDTO) {
    console.log("🚀 ~ ArticlesController ~ getArticles ~ filters:", filters,typeof filters.page)
    const articles = this.articleService.getMultiple(filters);
    return articles;
  }

  @Delete(':id')
  public async deleteArticle(@Param('id', ParseIntPipe) id: number) {
    await this.articleService.deleteArticle(id);
    return null;
  }
}
