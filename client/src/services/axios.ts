import axios from "axios";
import authService from "./auth-service";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// eğer access tokenın süresinin dolmasından kaynaklı bir hata gelirse tokeni yenileme
// apiden gelen istekleri dinlememiz lazım bunun için axios interceptionı kullanıyoruz,eğer TOKEN EXPIRED  ise yanıt tokenı yenilicez

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    // atılan api isteğini al
    const originalRequest = err.config;

    // eğer hatanın sebebi TOKEN EXPIRE ise

    if (
      originalRequest &&
      !originalRequest.retry &&
      err.response.data.code === "TOKEN_EXPIRED"
    ) {
      // istek tekrar atacağımız için retry true yap

      originalRequest.retry = true;

      try {
        // refresh tokenı kullanrak yeni bir access token al
        await authService.refreshToken();

        //  hata alan isteği tekar at

        return api.request(originalRequest);
      } catch (error) {
        // eğer refresh tokenın süresi dolduysa kullanıcıyı sistem dışına atmalıyız
        await authService.logout();

        // login sayfasına yönlendir
        window.location.href = "/login";
      }
    }

    // farklı bir hata ise hatayı tekrar fırlat
    return Promise.reject(err);
  }
);
export default api;
