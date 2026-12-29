import {
  IsArray,
  IsDate,
  IsDateString,
  IsEnum,
  IsInt,
  IsJSON,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  MinLength,
  minLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateMetaOptionDTO } from '../../meta-options/dtos/create-meta-options.dto.js';
import { ArticleType } from '../enums/articles-types.enums.js';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateArticleDTO {
  @ApiProperty({ default: 'news', enum: ArticleType })
  @IsEnum(ArticleType)
  @IsNotEmpty()
  type: ArticleType;

  @ApiProperty({ description: 'Article title', example: 'My first article' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiPropertyOptional({
    description: 'Article content',
    example: 'This is the content of my first article.',
  })
  @IsString()
  content: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsJSON()
  @IsOptional()
  schema: string;

  @IsUrl()
  @IsNotEmpty()
  imgSrc: string;

  @IsDateString() //we have IsDate,IsISO8601
  publishON: Date;

  @IsOptional()
  @MinLength(3, { each: true })
  tags?: string;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CreateMetaOptionDTO)
  meta?: null | CreateMetaOptionDTO;

  @IsInt()
  @IsNotEmpty()
  authorId: number;
}
