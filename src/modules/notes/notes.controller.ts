import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Controller('notes')
export class NotesController {
  constructor(private readonly notesServices: NotesService) {}
  @Get()
  async findAll(@Query('title') title?: string) {
    return await this.notesServices.findAll(title);
  }

  @Get(`:id`)
  async findOne(@Param(`id`) id: string) {
    return await this.notesServices.findOne(id);
  }

  @Post()
  async create(@Body() createNoteDto: CreateNoteDto) {
    return await this.notesServices.create(createNoteDto);
  }

  @Put(`:id`)
  async update(@Param(`id`) id: string, @Body() updateNoteDto: UpdateNoteDto) {
    return await this.notesServices.update(id, updateNoteDto);
  }

  @Delete(`:id`)
  async delete(@Param(`id`) id: string) {
    return await this.notesServices.delete(id);
  }
}
