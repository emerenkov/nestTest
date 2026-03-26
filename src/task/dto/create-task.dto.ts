import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  // IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  // IsUrl,
  // Matches,
  // Length,
  MaxLength,
  MinLength,
} from 'class-validator';

export enum TaskTag {
  WORK = 'work',
  STUDY = 'study',
  HOME = 'home',
}

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(40)
  // @Length(2, 40) // Замена MinLength MaxLength, первый параметр минимум второй параметр максимум.
  title: string;
  // isCompleted: boolean;

  @IsString({ message: 'должна быть строка' })
  @IsOptional()
  description: string;

  // @IsNumber({}, { message: 'должно быть число' })
  @IsInt({ message: 'должно быть целое число' }) // заменяет IsNumber, разнаца что тут проверка на целое число
  @IsPositive({ message: 'должно быть положительное число' })
  @IsOptional()
  priority: number;

  @IsArray({ message: 'должно быть массивом' })
  // IsString потом заменили на enum поэтому он закоментирован
  // @IsString({ each: true, message: 'должна быть строка' }) // все теги одного типа - each: true
  @IsEnum(TaskTag, { each: true, message: 'не допустимое значение тега' })
  @IsOptional()
  // Меняем tags: string[] на enum потому и закоментирован
  // tags: string[];
  tags: TaskTag[];

  // далее декораторы и поля уже для обьяснения, в сервис их не прокидываем.
  // но через postman при отправке запроса эти все декораторы и поля работают,
  //  просто task.service эти поля не отобразит в postman

  // @IsString({ message: 'Пароль должен быть строкой' })
  // @MinLength(6, { message: 'Пароль минимум 6 символов' })
  // @Matches(/^(?=.*[A-Z])(?=.*[0-9]).+$/, {
  //   message: 'Пароль должен содержать одну заглавную букву и одну цифру',
  // })
  // password: string;

  // @IsUrl(
  //   { protocols: ['https'], require_protocol: true },
  //   { message: 'url не корректный' },
  // )
  // websiteUrl: string;
}
