import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors()); // 모든 출처 허용 (테스트용)

app.get("/naver", async (req, res) => {
  const query = req.query.q;
  const response = await fetch(
    `https://openapi.naver.com/v1/search/news.json?query=${encodeURIComponent(query)}`,
    {
      headers: {
        "X-Naver-Client-Id": "oDZfoAaZPgUGUgi7chpG",
        "X-Naver-Client-Secret": "oDZfoAaZPgUGUgi7chpG",
      },
    }
  );
  const data = await response.json();
  res.json(data);
});

app.listen(3000, () => console.log("✅ 프록시 서버 실행 중: http://localhost:3000"));