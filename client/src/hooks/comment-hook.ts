// crate ile api isteği atıcaz ve tanstack query ile gelen isteği yönetecek stati yazıcaz

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import commentService from "../services/comment-service";
import { toast } from "react-toastify";

// yorum oluşturma mutationu
const useCreateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ blogId, content }: { blogId: string; content: string }) =>
      commentService.create(blogId, content),

    // istek başarılı olunca yorumları alan sorguyu tekrar çalıştır
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["comments"] }),

    onError: () => toast.error("Yorum oluşturulamadı"),
  });
};

// Yorum alma  fonksiyonu
const useGetComments = (blogId: string) => {
  return useQuery({
    enabled: !!blogId, // blogId varsa sorgu çalışsın demek
    queryKey: ["comments", blogId],
    queryFn: () => commentService.getAll(blogId),
    select: (data) => data,
  });
};

// yorum silme
const useDeleteComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      blogId,
      commentId,
    }: {
      blogId: string;
      commentId: string;
    }) => commentService.delete(blogId, commentId),

    // yorum silinince sayfa yenilemeye gerek olmadan ara yüzü güncellensin diye tekrar api isteği attık
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["comments"] }),
    onError: () => toast.error("Yorum silinemedi"),
  });
};

export { useCreateComment, useGetComments, useDeleteComment };
