import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Article } from '../articles/articles.entitiry.js';

@Entity('meta-options')
export class MetaOption {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'json' })
  value: string; //we can use type:'json' on string type

  @OneToOne(() => Article, (article) => article.meta)
  article: Relation<Article>;
}
