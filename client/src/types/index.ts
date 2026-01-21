interface RegisterValues {
  username: string;
  email: string;
  password: string;
}

interface LoginValues {
  username: string;
  password: string;
}

interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPage: number;
}

// paginationsız isteklerde bu
interface Response<T> {
  message: string;
  data: T;
}

// paginationlı responselarda bu kullanılacak
interface PaginatedResponse<T> extends Response<T> {
  pagination: Pagination;
}

// ---------------Blogs----------------

interface BasicAuthor {
  username: string;
  email: string;
  id: string;
}

interface DetailedAuthor extends BasicAuthor {
  createdAt: string;
  updatedAt: string;
}

interface Blog<T = BasicAuthor> {
  id: string;
  title: string;
  content: string;
  tags: string[];
  author: T;
  createdAt: string;
  updatedAt: string;
  commentCount: number;
}

interface BlogFormValues {
  title: string;
  content: string;
  tags: string[];
}

interface GetAllParams {
  limit?: number;
  page?: number;
  userId?: string;
}

interface BlogResponse {
  message: string;
  pagination: Pagination;
  data: Blog[];
}

// Message

interface Comment {
  content: string;
  user: BasicAuthor;
  blog: string;
  createdAt: string;
  updatedAt: string;
  id: string;
}

// const x:PaginatedResponse<Blog[]>

export type {
  RegisterValues,
  LoginValues,
  User,
  Response,
  BlogResponse,
  PaginatedResponse,
  Blog,
  GetAllParams,
  BasicAuthor,
  DetailedAuthor,
  Comment,
  BlogFormValues,
};
