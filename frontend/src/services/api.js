
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
});

export const uploadDocument = async (file, onProgress) => {
  const formData = new FormData();

  formData.append("file", file);

  const response = await API.post(
    "/documents/upload",
    formData,
    {
      onUploadProgress: (event) => {
        if (event.total) {
          const percentage = Math.round(
            (event.loaded * 100) / event.total
          );

          onProgress?.(percentage);
        }
      },
    }
  );

  return response.data;
};

export const askQuestion = (question) => {
    return API.post("/chat/ask", {
        question: question
    });
};

export default API;
