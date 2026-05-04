import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Note } from './schemas/note.schema';
import { Model } from 'mongoose';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Injectable()
export class NotesService {
  constructor(@InjectModel(Note.name) private noteModel: Model<Note>) {}

  async findAll(title?: string): Promise<Note[]> {
    const query = {};

    if (title && title.trim() !== '') {
      query['title'] = {
        $regex: title,
        $options: 'i',
      };
    }

    return await this.noteModel.find(query).exec();
  }

  async findOne(id: string): Promise<Note> {
    const note = await this.noteModel.findById(id).exec();
    if (!note) {
      throw new NotFoundException();
    }
    return note;
  }

  async create(createNoteDto: CreateNoteDto): Promise<Note> {
    return await new this.noteModel({
      ...createNoteDto,
      createdAt: new Date(),
    }).save();
  }

  async update(id: string, updateNoteDto: UpdateNoteDto): Promise<Note> {
    const note = await this.noteModel
      .findByIdAndUpdate(id, updateNoteDto)
      .exec();

    if (!note) {
      throw new NotFoundException();
    }

    return note;
  }

  async delete(id: string): Promise<Note> {
    const note = await this.noteModel.findByIdAndDelete(id);
    if (!note) {
      throw new NotFoundException();
    }
    return note;
  }
}
