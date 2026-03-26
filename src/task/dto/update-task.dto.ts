import { IsBoolean, IsNotEmpty, IsString, Length } from 'class-validator';

export class UpdateTaskDto {
  @IsString({ message: 'должна быть строка' })
  @IsNotEmpty({ message: 'не должно быть пустым' })
  @Length(2, 40, { message: 'от 2 до 40 символов' })
  title: string;

  @IsBoolean({ message: 'должно быть булевым выражением' })
  isCompleted: boolean;
}
