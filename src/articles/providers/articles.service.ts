import { Inject, Injectable } from '@nestjs/common';
import { UserService } from '../../users/providers/users.service.js';
import { CreateArticleDTO } from '../dtos/create-article.dto.js';
import { MetaOptionsService } from '../../meta-options/providers/meta-options.services.js';
import { Repository } from 'typeorm';
import { Article } from '../articles.entitiry.js';
import { InjectRepository } from '@nestjs/typeorm';
import { GetArticlesDTO } from '../dtos/get-articles.dto.js';
import paginate from '../../common/pagination/pagination.util.js';
import { type Request } from 'express';
import { REQUEST } from '@nestjs/core';

@Injectable()
export class ArticlesService {
  constructor(
    @Inject(REQUEST)
    private readonly request: Request,
    private readonly userService: UserService,
    @InjectRepository(Article)
    private readonly articleRepository: Repository<Article>,
    private readonly metaOptionService: MetaOptionsService,
  ) {}
  public getUserArticle(userId: number) {
    const user = this.userService.findUser(userId);
    console.log(user);
    return ` article-${userId}`;
  }

  public async create(createArticleDTO: CreateArticleDTO) {
    const { authorId, ...article } = createArticleDTO;
    const user = await this.userService.findUser(authorId);
    let createdArticle = this.articleRepository.create({
      ...article,
      author: user!, //we pass whole record for relation
    });
    createdArticle = await this.articleRepository.save(createdArticle);
    return createdArticle;
  }

  public async getMultiple(filters: GetArticlesDTO) {
    const { page, pageSize, search } = filters;
    const [articles, count] = await this.articleRepository.findAndCount({
      skip: (page - 1) * pageSize,
      take: pageSize,
      relations: {
        //of we could set eager:true when defining relation on entity level
        meta: true, //eager loading meaning whenever we return article we also populate it with "meta" too
      },
    });
    const paginationMeta = paginate(this.request, filters, count);
    return {
      data: articles,
      ...paginationMeta,
    };
  }

  public async deleteArticle(id: number) {
    await this.articleRepository.delete({ id });
    return null;
  }
}
