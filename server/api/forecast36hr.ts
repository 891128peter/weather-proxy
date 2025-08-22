import { defineEventHandler } from "h3";
import axios from "axios";

export default defineEventHandler(async () => {
  const apiKey = process.env.CWA_API_KEY; // 從 .env 拿 key
  const BASE_URL = "https://opendata.cwa.gov.tw/api/v1/rest/datastore";

  const res = await axios.get(`${BASE_URL}/F-C0032-001`, {
    params: { Authorization: apiKey },
  });

  return res.data; // 回傳給前端
});
