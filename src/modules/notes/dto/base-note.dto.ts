export class BaseNoteDto {
  readonly title!: string;
  readonly content!: string;
  readonly isPinned: boolean = false;
}
