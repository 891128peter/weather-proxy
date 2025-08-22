import { defineEventHandler, setHeader } from "h3";
import axios from "axios";

export default defineEventHandler(async (event) => {
  // 設定 CORS header，允許前端呼叫
  setHeader(event, "Access-Control-Allow-Origin", "*"); // 或指定你的前端 domain
  setHeader(event, "Access-Control-Allow-Methods", "GET,OPTIONS");
  setHeader(event, "Access-Control-Allow-Headers", "Content-Type");

  // 處理 OPTIONS 預檢請求
  if (event.node.req.method === "OPTIONS") {
    return; // 不做其他處理
  }

  const apiKey = process.env.CWA_API_KEY;
  const BASE_URL = "https://opendata.cwa.gov.tw/api/v1/rest/datastore";

  try {
  const res = await axios.get(`${BASE_URL}/F-C0032-001`, {
    params: { Authorization: apiKey },
  });
  return res.data;
} catch (err: unknown) {
  // 如果是 Error 類型才有 message
  if (err instanceof Error) {
    return { error: "Failed to fetch forecast", details: err.message };
  }
  return { error: "Failed to fetch forecast", details: String(err) };
}
});