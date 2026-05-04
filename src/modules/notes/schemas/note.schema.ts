import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type NoteDocument = Note & Document;

@Schema()
export class Note {
  @Prop()
  title: string = '';

  @Prop()
  content: string = '';

  @Prop()
  tags: string[] = [];

  @Prop()
  isPinned: boolean = false;

  @Prop()
  createdAt: string = '';

  @Prop()
  updatedAt: string = '';
}

export const NoteSchema = SchemaFactory.createForClass(Note);
