import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { ArticleType } from './enums/articles-types.enums.js';
import { MetaOption } from '../meta-options/meta-options.entity.js';
import { User } from '../users/users.entity.js';

@Entity('articles')
export class Article {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'enum',
    enum: ArticleType,
    nullable: false,
    default: ArticleType.BLOG,
  })
  type: ArticleType;

  @Column({ type: 'varchar', length: 256 })
  title: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'varchar', length: 256 })
  slug: string;

  @Column({ type: 'varchar', length: 256, default: '' })
  schema: string;

  @Column({ type: 'varchar', length: 256 })
  imgSrc: string;

  @Column({ type: 'timestamptz', nullable: true })
  publishON: Date;

  @OneToOne(() => MetaOption, (metaOption) => metaOption.article, {
    cascade: true,
    eager: true,
  })
  @JoinColumn()
  meta: null | MetaOption;

  @ManyToOne(() => User, (user) => user.articles, { eager: true })
  author: Relation<User>;

  tags: string;
}
