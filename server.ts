import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini AI client
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY environment variable is not set.");
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// In-memory persistent feedback storage for citizens
interface FeedbackItem {
  id: string;
  title: string;
  category: string;
  senderName: string;
  phone: string;
  address: string;
  content: string;
  status: "pending" | "processing" | "resolved";
  createdAt: string;
  response?: string;
}

const mockFeedbacks: FeedbackItem[] = [
  {
    id: "PA-2026-001",
    title: "Đề nghị kiểm tra nâng cấp nắp cống đường Tân Mỹ",
    category: "Đô thị - Môi trường",
    senderName: "Trần Văn Nam",
    phone: "0903******",
    address: "Đường Tân Mỹ, Phường Tân Mỹ",
    content: "Đoạn đường gần chợ Tân Mỹ có 1 nắp cống bị vỡ gãy, gây nguy hiểm cho người tham gia giao thông vào buổi tối. Đề nghị UBND Phường cho xử lý.",
    status: "resolved",
    createdAt: "10/08/2026",
    response: "UBND Phường Tân Mỹ đã cử bộ phận Đô thị kiểm tra và thi công thay thế nắp cống mới vào ngày 11/08/2026."
  },
  {
    id: "PA-2026-002",
    title: "Thắc mắc về thời gian giải quyết xác nhận tình trạng hôn nhân",
    category: "Thủ tục Hành chính",
    senderName: "Lê Thị Hồng",
    phone: "0918******",
    address: "Khu phố 3, Phường Tân Mỹ",
    content: "Cho tôi hỏi nộp hồ sơ xin cấp Giấy xác nhận tình trạng hôn nhân trực tuyến qua Cổng Dịch vụ công mất bao nhiêu ngày làm việc?",
    status: "resolved",
    createdAt: "08/08/2026",
    response: "Theo quy định, thời hạn giải quyết là 03 ngày làm việc kể từ ngày nhận đủ hồ sơ hợp lệ. Công dân có thể nhận kết quả qua bưu điện hoặc tại Bộ phận Một cửa."
  },
  {
    id: "PA-2026-003",
    title: "Phản ánh tiếng ồn sau 22h khu vực đường Nguyễn Thị Thập",
    category: "An ninh Trật tự",
    senderName: "Nguyễn Hoàng Anh",
    phone: "0972******",
    address: "Đường Nguyễn Thị Thập, Phường Tân Mỹ",
    content: "Một số quán ăn phát âm thanh công suất lớn sau 22h đêm ảnh hưởng người dân xung quanh.",
    status: "processing",
    createdAt: "12/08/2026",
    response: "Công an Phường Tân Mỹ đã ghi nhận và đang phối hợp Tổ công tác liên ngành kiểm tra xử lý."
  }
];

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", ward: "Phường Tân Mỹ, TP. Hồ Chí Minh", timestamp: new Date().toISOString() });
});

// Citizen feedback endpoints
app.get("/api/feedback", (req, res) => {
  res.json({ success: true, data: mockFeedbacks });
});

app.post("/api/feedback", (req, res) => {
  const { title, category, senderName, phone, address, content } = req.body;
  if (!title || !content || !senderName) {
    return res.status(400).json({ success: false, error: "Vui lòng điền đầy đủ thông tin bắt buộc!" });
  }

  const newFeedback: FeedbackItem = {
    id: `PA-2026-${String(mockFeedbacks.length + 1).padStart(3, "0")}`,
    title,
    category: category || "Chung",
    senderName,
    phone: phone || "Chưa cung cấp",
    address: address || "Phường Tân Mỹ",
    content,
    status: "pending",
    createdAt: new Date().toLocaleDateString("vi-VN"),
    response: "Hệ thống đã tiếp nhận phản ánh. Bộ phận chuyên môn UBND Phường Tân Mỹ sẽ xử lý và phản hồi trong thời gian sớm nhất."
  };

  mockFeedbacks.unshift(newFeedback);
  res.json({ success: true, message: "Gửi phản ánh thành công!", data: newFeedback });
});

// DTI data endpoint
app.get("/api/dti-data", (req, res) => {
  res.json({
    ward: "Phường Tân Mỹ",
    city: "Thành phố Hồ Chí Minh",
    year: 2026,
    totalScore: 885.5,
    maxScore: 1000,
    rank: "Hạng 1 (Khối Phường/Xã)",
    categories: [
      { id: "the-che", name: "Thể chế số", score: 95.0, maxScore: 100, description: "Kế hoạch, quy chế quản lý và kinh phí chuyển đổi số" },
      { id: "ha-tang", name: "Hạ tầng số", score: 138.5, maxScore: 150, description: "Mạng LAN, wifi công cộng, máy tính, phòng họp số" },
      { id: "nhan-luc", name: "Nhân lực số", score: 92.0, maxScore: 100, description: "Đào tạo, nâng cao kỹ năng số cho cán bộ công chức" },
      { id: "an-toan", name: "An toàn thông tin số", score: 90.0, maxScore: 100, description: "Bảo mật dữ liệu, chứng thư số, phân quyền hệ thống" },
      { id: "chinh-quyen", name: "Hoạt động Chính quyền số", score: 235.0, maxScore: 250, description: "Hồ sơ điện tử toàn trình, ký số, họp không giấy" },
      { id: "kinh-te", name: "Kinh tế số", score: 115.0, maxScore: 150, description: "Thanh toán không tiền mặt, chợ số Tân Mỹ, Hộ kinh doanh số" },
      { id: "xa-hoi", name: "Xã hội số", score: 120.0, maxScore: 150, description: "VNeID mức 2, sổ sức khỏe điện tử, tương tác công dân" }
    ]
  });
});

// AI Chatbot endpoint using Gemini API
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Tin nhắn không được để trống!" });
    }

    const ai = getAiClient();
    if (!ai) {
      return res.json({
        reply: "Hệ thống Trợ lý AI đang được bảo trì hoặc chưa cấu hình API Key. Vui lòng liên hệ UBND Phường Tân Mỹ qua đường dây nóng: (028) 3873 1234 để được hỗ trợ trực tiếp!"
      });
    }

    const systemInstruction = `Bạn là Trợ lý Ảo AI Dịch vụ Công chính thức của Ủy ban Nhân dân Phường Tân Mỹ, Thành phố Hồ Chí Minh.
Nhiệm vụ của bạn là giải đáp thân thiện, chính xác, lịch sự và rõ ràng các câu hỏi của người dân về:
1. Thủ tục hành chính (Đăng ký khai sinh, kết hôn, xác nhận tình trạng hôn nhân, cấp bản sao trích luc, tạm trú, chứng thực chữ ký/giấy tờ, trợ cấp xã hội, cấp phép sửa chữa nhà ở...).
2. Trụ sở UBND Phường Tân Mỹ: Số 7 Tân Phú, Khu đô thị Phú Mỹ Hưng, Phường Tân Mỹ, Thành phố Hồ Chí Minh.
3. Thời gian làm việc Bộ phận Một cửa: Sáng từ 7h30 - 11h30, Chiều từ 13h00 - 17h00 (Thứ 2 đến Thứ 6), Sáng Thứ 7 làm việc từ 7h30 - 11h30. Chủ nhật & Ngày lễ nghỉ.
4. Hotline phản ánh & tiếp nhận hồ sơ: (028) 3873 1234.
5. Hướng dẫn sử dụng Cổng dịch vụ công trực tuyến TP.HCM (dichvucong.hochiminhcity.gov.vn) và ứng dụng VNeID.

Quy tắc trả lời:
- Luôn giữ thái độ chuẩn mực, chu đáo, trang trọng của cơ quan hành chính nhà nước ("Kính chào Ông/Bà", "Trân trọng").
- Trình bày thông tin ngắn gọn, chia thành các bước (Bước 1, Bước 2...), danh sách giấy tờ cần chuẩn bị rõ ràng.
- Sử dụng tiếng Việt chuẩn.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: message,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "Rất tiếc, tôi chưa thể xử lý yêu cầu này lúc này. Xin vui lòng thử lại hoặc liên hệ hotline UBND Phường Tân Mỹ.";
    res.json({ reply: replyText });
  } catch (error: any) {
    console.error("Gemini Chatbot Error:", error);
    res.status(500).json({
      error: "Có lỗi xảy ra trong quá trình xử lý.",
      reply: "Dịch vụ Trợ lý AI Phường Tân Mỹ gặp sự cố kết nối tạm thời. Vui lòng thử lại sau ít phút!"
    });
  }
});

// Vite middleware for development & Static files for production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server Phường Tân Mỹ running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
