export type PricingItem = {
  tool: string;
  package: string;
  price: string;
  note?: string;
  warranty?: 'BHF' | 'KBH' | 'LIMITED';
  isHighlight?: boolean;
  isOwner?: boolean;
  isAutoCheckout?: boolean;
  productId?: string;
};

export type PricingCategory = {
  id: string;
  name: string;
  description: string;
  items: PricingItem[];
};

export const pricingData: PricingCategory[] = [
  {
    id: 'ai-coding',
    name: 'AI Coding',
    description: 'Công cụ AI hỗ trợ code, debug, và tăng tốc workflow',
    items: [
      // === CLAUDE ===
      {
        tool: 'Claude',
        package: 'Pro (Gift Link)',
        price: '450k/tháng',
        warranty: 'LIMITED',
        note: 'Yêu cầu: nick đang Free plan. BH lỗi thanh toán - KHÔNG BH nếu bị ban',
        isAutoCheckout: true,
        productId: 'claude-pro',
      },
      {
        tool: 'Claude',
        package: 'Max 5x (Gift Link)',
        price: '1.7tr/tháng',
        warranty: 'LIMITED',
        note: 'Yêu cầu: nick đang Free/Pro. BH lỗi thanh toán - KHÔNG BH nếu bị ban',
        isHighlight: true,
        isAutoCheckout: true,
        productId: 'claude-max-5x',
      },
      {
        tool: 'Claude',
        package: 'Max 20x (Gift Link)',
        price: '3tr/tháng',
        warranty: 'LIMITED',
        note: 'Yêu cầu: nick đang Free/Pro/Max5x. BH lỗi thanh toán - KHÔNG BH nếu bị ban',
        isAutoCheckout: true,
        productId: 'claude-max-20x',
      },
      // === CURSOR ===
      {
        tool: 'Cursor',
        package: 'Pro',
        price: '320k/tháng',
        note: 'Chính chủ hoặc cấp',
        warranty: 'BHF',
        isHighlight: true,
        isAutoCheckout: true,
        productId: 'cursor-pro',
      },
      {
        tool: 'Cursor',
        package: 'Pro+',
        price: '950k/tháng',
        note: 'Chính chủ hoặc cấp',
        warranty: 'BHF',
        isAutoCheckout: true,
        productId: 'cursor-pro-plus',
      },
      {
        tool: 'Cursor',
        package: 'Ultra',
        price: '3tr/tháng',
        note: 'Chính chủ hoặc cấp',
        warranty: 'BHF',
        isAutoCheckout: true,
        productId: 'cursor-ultra',
      },
      // === CHATGPT ===
      {
        tool: 'ChatGPT',
        package: 'Pro',
        price: '3tr5/tháng',
        warranty: 'BHF',
        isHighlight: true,
        isAutoCheckout: true,
        productId: 'chatgpt-pro',
      },
      {
        tool: 'ChatGPT',
        package: 'Plus add team mail chính chủ',
        price: '90k/tháng',
        warranty: 'BHF',
        isOwner: true,
        isAutoCheckout: true,
        productId: 'chatgpt-plus-team',
      },
      {
        tool: 'ChatGPT',
        package: 'Business acc cấp add 5 slot',
        price: '250k/tháng',
        warranty: 'BHF',
        isAutoCheckout: true,
        productId: 'chatgpt-business',
      },
      {
        tool: 'ChatGPT',
        package: 'Plus acc cấp',
        price: '120k/tháng',
        warranty: 'BHF',
        isAutoCheckout: true,
        productId: 'chatgpt-plus-cap',
      },
      // === GROK ===
      {
        tool: 'Grok',
        package: 'Super Grok 4 chính chủ',
        price: '320k/tháng',
        warranty: 'BHF',
        isOwner: true,
        isAutoCheckout: true,
        productId: 'grok-super',
      },
      // === JETBRAINS ===
      {
        tool: 'JetBrains',
        package: 'Edu chính chủ',
        price: '100k/năm',
        warranty: 'BHF',
        isOwner: true,
        isAutoCheckout: true,
        productId: 'jetbrains-edu',
      },
      // === ANTIGRAVITY ===
      {
        tool: 'Antigravity + Gemini Ultra + Veo 3',
        package: '30TB + 12k5 credit chính chủ',
        price: '450k/tháng',
        warranty: 'BHF',
        isOwner: true,
        isHighlight: true,
        isAutoCheckout: true,
        productId: 'antigravity-12k5',
      },
      {
        tool: 'Antigravity + Gemini Ultra + Veo 3',
        package: '30TB + 25k credit chính chủ',
        price: '550k/tháng',
        warranty: 'BHF',
        isOwner: true,
        isAutoCheckout: true,
        productId: 'antigravity-25k',
      },
      {
        tool: 'Antigravity + Gemini Ultra + Veo 3',
        package: '30TB + 6k credit chính chủ',
        price: '1tr9/năm',
        warranty: 'BHF',
        isOwner: true,
        isAutoCheckout: true,
        productId: 'antigravity-6k',
      },
    ],
  },
  {
    id: 'ai-creative',
    name: 'AI Creative',
    description: 'Design, video, và các công cụ sáng tạo nội dung',
    items: [
      // === CANVA ===
      {
        tool: 'Canva',
        package: 'Edu chính chủ',
        price: '60k/năm',
        warranty: 'BHF',
        isOwner: true,
        isAutoCheckout: true,
        productId: 'canva-edu',
      },
      {
        tool: 'Canva',
        package: 'Pro chính chủ',
        price: '200k/năm',
        warranty: 'BHF',
        isOwner: true,
        isAutoCheckout: true,
        productId: 'canva-pro',
      },
      // === CAPCUT ===
      {
        tool: 'Capcut',
        package: 'Pro',
        price: '60k/tháng',
        warranty: 'BHF',
        isAutoCheckout: true,
        productId: 'capcut-pro',
      },
      // === FIGMA ===
      {
        tool: 'Figma',
        package: 'Edu chính chủ',
        price: '180k/năm',
        warranty: 'BHF',
        isOwner: true,
        isAutoCheckout: true,
        productId: 'figma-edu',
      },
      // === VEO ===
      {
        tool: 'Veo Ultra',
        package: '45k credit + Gemini Ultra (cấp)',
        price: '100k/tháng',
        warranty: 'BHF',
        isAutoCheckout: true,
        productId: 'veo-ultra',
      },
      // === PERPLEXITY ===
      {
        tool: 'Perplexity',
        package: 'Pro 1 năm (KBH)',
        price: '50k',
        warranty: 'KBH',
        isAutoCheckout: true,
        productId: 'perplexity-kbh',
      },
      {
        tool: 'Perplexity',
        package: 'Pro 1 năm (BHF)',
        price: '280k',
        warranty: 'BHF',
        isAutoCheckout: true,
        productId: 'perplexity-bhf',
      },
      // === CÁC APP KHÁC ===
      {
        tool: 'Các app khác',
        package: 'Kling, Runway, Suno, Heygen...',
        price: 'Inbox check giá',
        note: 'Higgsfield, Warp, Leonardo, Framer, Hailuo, OpenArt, Remaker, Manus, Genspark, Runninghub, Opusclip, z.ai, Flora Ai, Vidu, Gamma, Make, Mapify, Consensus, kits.ai...',
        warranty: 'BHF',
      },
    ],
  },
  {
    id: 'cloud-storage',
    name: 'Cloud & Storage',
    description: 'Lưu trữ đám mây và công cụ năng suất',
    items: [
      // === MICROSOFT 365 ===
      {
        tool: 'Microsoft 365',
        package: '+ Copilot + 1TB OneDrive chính chủ',
        price: '250k/năm',
        warranty: 'BHF',
        isOwner: true,
        isAutoCheckout: true,
        productId: 'microsoft-365',
      },
      // === GOOGLE ONE ===
      {
        tool: 'Google One',
        package: '2TB + Gem Pro (chính chủ)',
        price: '250k/năm',
        warranty: 'BHF',
        isOwner: true,
        isAutoCheckout: true,
        productId: 'google-one-2tb-owner',
      },
      {
        tool: 'Google One',
        package: '2TB + Gem Pro (fam 5 slot)',
        price: '600k/năm',
        warranty: 'BHF',
        isAutoCheckout: true,
        productId: 'google-one-2tb-fam',
      },
      {
        tool: 'Google One',
        package: '5TB + Gem Pro (fam 5 slot)',
        price: '950k/năm',
        warranty: 'BHF',
        isAutoCheckout: true,
        productId: 'google-one-5tb-fam',
      },
      {
        tool: 'Google One',
        package: '30TB + Gem Pro (fam 5 slot)',
        price: '3tr/năm',
        warranty: 'BHF',
        isHighlight: true,
        isAutoCheckout: true,
        productId: 'google-one-30tb-fam',
      },
    ],
  },
];
