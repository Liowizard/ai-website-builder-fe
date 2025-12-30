import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8000", // FastAPI URL
  headers: {
    "Content-Type": "application/json",
  },
});

export async function generateHtml(prompt, previousHtml) {
  const res = await api.post("/generate", {
    prompt,
    previous_html: previousHtml,
  });
  return res.data;
}
