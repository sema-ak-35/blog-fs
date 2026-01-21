import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import SimpleMDE from "react-simplemde-editor";
import "easymde/dist/easymde.min.css";
import { mdeOptions } from "../../constants";
import ReactSelect from "react-select/creatable";
import {
  useCreateBlog,
  useGetBlog,
  useUpdateBlog,
} from "../../hooks/blog-hooks";
import PageLoader from "../../components/loader/page-loader";

const BlogForm = () => {
  const { mutate: createMutate, isPending: createPending } = useCreateBlog();
  const { mutate: updateMutate, isPending: updatePending } = useUpdateBlog();

  // form statleri
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [tags, setTags] = useState<string[]>([]);

  // güncellenecek blogun bilgilerini al
  const { id } = useParams();
  const { data: blogData, isLoading: blogLoading } = useGetBlog(id);

  // statetlerin ilk değerlerini ata
  useEffect(() => {
    setTitle(blogData?.title || ""),
      setContent(blogData?.content || ""),
      setTags(blogData?.tags || []);
  }, [blogData]);

  // form gönderilince
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (id) {
      // düzenle
      updateMutate({ id, data: { title, content, tags } });
    } else {
      // oluşturma
      createMutate({ title, content, tags });
    }
  };

  if (blogLoading) return <PageLoader />;
  return (
    <div className="max-w-3xl mx-auto padding-x py-10">
      <h1 className="text-3xl font-bold text-zinc-400 mb-8">
        {id ? "Blog düzenle" : "Blog oluştur"}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="group">
          <label htmlFor="title" className="label">
            Başlık
          </label>
          <input
            id="title"
            type="text"
            name="title"
            className="input"
            placeholder="Başlık Giriniz"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="group">
          <label htmlFor="content" className="label">
            İçerik
          </label>
          <SimpleMDE
            id="content"
            className="prose"
            options={mdeOptions}
            value={content}
            onChange={(value) => setContent(value)}
          />
        </div>

        <div className="group">
          <label htmlFor="tags" className="label">
            Etiket
          </label>
          <ReactSelect
            inputId="tags"
            isMulti
            options={[]}
            placeholder="Etiketleri seçiniz..."
            className="text-black"
            value={tags.map((tag) => ({ value: tag, label: tag }))}
            onChange={(tags) => setTags(tags.map((tag) => tag.value))}
          />
        </div>

        <div className="flex  justify-end mt-5 gap-5">
          <Link
            to={-1 as any}
            className="bg-zinc-700 text-white px-4 py-2 rounded-md hover:bg-zinc-600 transition cursor-pointer"
          >
            Geri
          </Link>

          <button
            disabled={updatePending || createPending}
            type="submit"
            className="bg-yellow-55 text-black px-4 py-2 rounded-md hover:bg-yellow-60 transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            {id ? "Güncelle" : "Oluştur"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BlogForm;
