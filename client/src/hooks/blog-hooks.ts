import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { BlogFormValues, GetAllParams } from "../types";
import blogService from "../services/blog-service";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const useGetBlogs = (params?: GetAllParams) =>
  useQuery({
    queryKey: ["blogs", params],
    queryFn: () => blogService.getAll(params),
  });

const useGetBlog = (id?: string) =>
  useQuery({
    enabled: !!id,
    queryKey: ["blog", id],
    queryFn: () => blogService.getOne(id!),
    select: (data) => data.data,
  });

const useCreateBlog = () => {
  const queryClient = useQueryClient();

  const navigation = useNavigate();

  return useMutation({
    mutationFn: (data: BlogFormValues) => blogService.create(data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] }),
        toast.success("Blog başarıyla oluşturuldu"),
        navigation(`/blog/${res.data.id}`);
    },

    onError: () => toast.error("Blog oluştururken bir hata oluştu"),
  });
};

const useUpdateBlog = () => {
  const queryClient = useQueryClient();

  const navigation = useNavigate();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: BlogFormValues }) =>
      blogService.update(id, data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] }),
        toast.success("Blog başarıyla güncellendi"),
        navigation(`/blog/${res.data.id}`);
    },

    onError: () => toast.error("Blog güncellenirken bir hata oluştu"),
  });
};

const useDeleteBlog = () => {
  const queryClinet = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => blogService.delete(id),
    onSuccess: () => queryClinet.invalidateQueries({ queryKey: ["blogs"] }),
    onError: () => toast.error("Blog silinemedi"),
  });
};

export { useGetBlogs, useGetBlog, useDeleteBlog, useCreateBlog, useUpdateBlog };
