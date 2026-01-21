import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { Blog, BlogDocument } from './schemas/blog.schema';
import { Model } from 'mongoose';
import { CreateBlogDto } from 'src/dto/create-blog.dto';
import { InjectModel } from '@nestjs/mongoose';
import { UpdateBlogDto } from 'src/dto/update-blog.dto';

@Injectable()
export class BlogService {
  constructor(@InjectModel(Blog.name) private blogModel: Model<BlogDocument>) {}

  async create(dto: CreateBlogDto, userId: string) {
    const newBlog = await this.blogModel.create({ ...dto, author: userId });

    return newBlog;
  }

  async findAll(page: number, limit: number, userId?: string) {
    // sorgu ayarlarını belirliyoruz
    const options = userId ? { author: userId } : {};

    // istenilen sayfada kaç blog olacağı ve toplam kaç blog var onu hesapladık
    // sorguları farklı farklı istek atarak performans kaybetmek yerine promise all ile aynı anda bekleterek performans kaybunı önledik

    const [blogs, total] = await Promise.all([
      await this.blogModel
        .find(options)
        .skip((page - 1) * limit)
        .limit(limit)
        .populate('author', 'username email')
        .populate('commentCount'),
      this.blogModel.countDocuments(options),
    ]);

    return {
      blogs,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string) {
    const blog = await this.blogModel.findById(id).populate('author');

    if (!blog) {
      throw new NotFoundException('Blog bulunamadı');
    }

    return blog;
  }

  async update(dto: UpdateBlogDto, blogId: string, userId: string) {
    const blog = await this.blogModel.findById(blogId);

    if (!blog) {
      throw new NotFoundException('Blog bulunamadı');
    }
    if (blog.author.toString() !== userId) {
      throw new UnauthorizedException(
        'Bu blogu sadece oluşturan kişi güncelleyebilir',
      );
    }

    const updatedBlog = await this.blogModel.findByIdAndUpdate(blogId, dto, {
      new: true,
    });

    return updatedBlog;
  }

  async delete(blogId: string, userId: string) {
    const blog = await this.blogModel.findById(blogId);

    if (!blog) {
      throw new NotFoundException('Blog bulunamadı');
    }
    if (blog.author.toString() !== userId) {
      throw new UnauthorizedException(
        'Bu blogu sadece oluşturan kişi silebilir',
      );
    }

    this.blogModel.findByIdAndDelete(blogId);
  }
}
