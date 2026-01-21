import { PartialType } from '@nestjs/mapped-types';
import { CreateBlogDto } from './create-blog.dto';

// createblogdan dto daki her şeyi miras aldık alırken partial ypes sayesinde alınan bütün veriler obsiyonel olarak alındı
export class UpdateBlogDto extends PartialType(CreateBlogDto) {}
