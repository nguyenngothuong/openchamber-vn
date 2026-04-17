export type FAQItem = {
  question: string;
  answer: string;
};

export type FAQCategory = {
  id: string;
  name: string;
  items: FAQItem[];
};

export const faqCategories: FAQCategory[] = [
  {
    id: 'claude',
    name: 'Claude Pro/Max',
    items: [
      {
        question: 'Mua Claude Pro/Max thì cần lưu ý gì?',
        answer:
          'Hàng gift link - chỉ cần nick đang ở Free plan hoặc plan thấp hơn gói định mua. Ví dụ: mua Max 5x thì nick phải đang Free hoặc Pro. Sau khi mua, bạn nhận link gift, ấn vào là nâng cấp xong.',
      },
      {
        question: 'Claude có bảo hành không?',
        answer:
          'CÓ bảo hành các vấn đề liên quan đến thanh toán hoặc gói bị thu về Free. KHÔNG bảo hành nếu tài khoản bị ban - đây là chính sách chung của tất cả shop VN vì Anthropic thi thoảng quét tài khoản.',
      },
      {
        question: 'Làm sao để tránh bị ban Claude?',
        answer:
          'KHÔNG share tài khoản với người khác. KHÔNG dùng VPN khiến IP nhảy lung tung. Chỉ cần dùng bình thường, 1 người 1 tài khoản là ổn.',
      },
    ],
  },
  {
    id: 'antigravity',
    name: 'Antigravity & Google One',
    items: [
      {
        question: 'Mua Antigravity thì cần lưu ý gì?',
        answer:
          'Trước khi mua, bạn cần check mail và thử đăng nhập vào Antigravity trước. Nếu login được thì mới tiến hành add vào family plan.',
      },
      {
        question: 'Google AI Pro hay Ultra cho Antigravity?',
        answer:
          'Pro (300k/năm slot family) có thể bị limit lúc được lúc không. Ultra (1tr9/năm) ít bị limit hơn, kèm 30TB Drive dùng chung. Nếu dùng Antigravity nhiều, khuyên chọn Ultra để không lo về limit.',
      },
      {
        question: 'Antigravity tính tín dụng như thế nào?',
        answer:
          'Antigravity không tính theo tín dụng, mà tính theo quota. Google chưa công bố số liệu cụ thể. Riêng 6k tín dụng/tháng/người là cho Veo3 (tạo video, ảnh AI) - không liên quan Antigravity.',
      },
      {
        question: 'Add family là gì? Tối đa bao nhiêu người?',
        answer:
          'Add family = được thêm vào nhóm gia đình của gói Premium. Tối đa 5 người, tất cả đều dùng được đầy đủ tính năng của gói (Gemini Pro/Ultra, Drive, v.v.).',
      },
    ],
  },
  {
    id: 'terms',
    name: 'Thuật ngữ',
    items: [
      {
        question: 'BHF và KBH nghĩa là gì?',
        answer:
          'BHF = Bảo hành full (đổi mới nếu có vấn đề). KBH = Không bảo hành (giá rẻ hơn, phù hợp dùng thử).',
      },
      {
        question: 'Gói "cấp" nghĩa là gì?',
        answer:
          'Gói cấp = bạn được cấp nguyên account, đổi pass thoải mái, là chủ family (owner). Bạn có thể add thêm 5 người khác vào (vợ/chồng, bạn bè...) tuỳ ý.',
      },
      {
        question: 'Tài khoản chính chủ khác gì slot gia đình?',
        answer:
          'Chính chủ = bạn là owner, toàn quyền. Slot gia đình = được add vào family plan, dùng đầy đủ tính năng nhưng không phải owner.',
      },
    ],
  },
  {
    id: 'purchase',
    name: 'Mua hàng & Hỗ trợ',
    items: [
      {
        question: 'Thanh toán như thế nào?',
        answer:
          'Chuyển khoản ngân hàng / Momo / ZaloPay. Nhận account ngay sau khi confirm.',
      },
      {
        question: 'Mình có thể dùng thử trước không?',
        answer:
          'Một số gói có trial/slot ngắn hạn. Inbox mình check từng case cụ thể nhé!',
      },
      {
        question: 'Có hỗ trợ setup không?',
        answer:
          'Có! Mình guide bạn từ A-Z, đặc biệt với Cursor, Antigravity, ChatGPT Team.',
      },
      {
        question: 'Mua combo nhiều tool có giảm giá không?',
        answer: 'Có giá ưu đãi cho combo. Inbox để mình báo giá đẹp nhất!',
      },
    ],
  },
];

// Flat list for backward compatibility
export const faqData: FAQItem[] = faqCategories.flatMap((cat) => cat.items);
