import mongoose, { HydratedDocument } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @Prop({
    type: String,
    isRequired: true,
    //enum,default,maxLength,minLength,unique
  })
  name: string;

  @Prop({
    type: Number,
    isRequired: false,
    default: 10,
  })
  age?: number;

  @Prop({
    type: String,
    isRequired: true,
    unique: true,
  })
  email: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
