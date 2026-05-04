import { BaseNoteDto } from './base-note.dto';

export class UpdateNoteDto extends BaseNoteDto {
  declare readonly isPinned: boolean;
}
