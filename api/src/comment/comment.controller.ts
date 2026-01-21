import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { CommentService } from './comment.service';

import { CommnetDto } from './dto/commnet-dto';
import type { Request as RequestType } from 'express';
import { UserDocument } from 'src/auth/schemas/user.schema';
import { AccessGuard } from 'src/auth/guards/access.guard';

@Controller()
export class CommentController {
  constructor(private commentService: CommentService) {}

  @UseGuards(AccessGuard)
  @Post('/blog/:blogId/comments')
  async create(
    @Body() dto: CommnetDto,
    @Param('blogId') blogId: string,
    @Request() request: RequestType,
  ) {
    const userId = String((request.user as UserDocument)._id);
    const result = await this.commentService.create(dto, blogId, userId);
    return {
      message: 'Yorum yapıldı',
      data: result,
    };
  }

  @Get('/blog/:blogId/comments')
  async findAll(
    @Param('blogId') blogId: string,
    @Query('page') page: number,
    @Query('limit') limit: number,
  ) {
    const result = await this.commentService.findAll(blogId, page, limit);
    return {
      message: 'Yorum listesi',
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPage: result.totalPage,
      },
      data: result.comments,
    };
  }

  @UseGuards(AccessGuard)
  @Delete('/blog/:blogId/comments/:commentId')
  async delete(
    @Param('blogId') blogId: string,
    @Param('commentId') commentId: string,
    @Request() request: RequestType,
  ) {
    const userId = String((request.user as UserDocument)._id);

    await this.commentService.delete(blogId, commentId, userId);

    return {
      message: 'Yorum silindi',
      data: null,
    };
  }
}
