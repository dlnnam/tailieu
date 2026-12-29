# Bật chatbot
1. Tạo API key miễn phí tại aistudio.google.com (Get API key), không bật billing.
2. Vào dash.cloudflare.com → Workers & Pages → tạo Worker ("Hello World") → Edit code, dán toàn bộ `worker.js` → Deploy.
3. Worker → Settings → Variables and Secrets:
   - `GEMINI_API_KEY` (loại Secret): key ở bước 1
   - `ALLOWED_ORIGIN`: `https://duonglengocnam2001.github.io` (không có `/tailieu`, không có `/` cuối)
   - `MODEL` (tuỳ chọn): mặc định `gemini-3.5-flash-lite`; muốn thử bản mạnh hơn thì `gemini-3.8-flash`
4. Chép địa chỉ Worker vào `chat_endpoint` trong `_config.yml`, rồi đẩy lên GitHub.

Lưu ý: kiểm tra Origin chỉ chặn trang web khác, không chặn được người cố tình gọi bằng script. Người khác gọi nhiều có thể làm hết lượt miễn phí; nên thêm Rate limiting của Cloudflare nếu trang đông người.
