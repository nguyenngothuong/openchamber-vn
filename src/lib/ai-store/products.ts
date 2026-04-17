export interface Product {
  id: string;
  name: string;
  package: string;
  price: number;
  note?: string;
}

export const products: Record<string, Product> = {
  // ============== CLAUDE ==============
  'claude-pro': {
    id: 'claude-pro',
    name: 'Claude',
    package: 'Pro (Gift Link)',
    price: 450000,
    note: 'Yêu cầu: Tài khoản đang ở Free plan. Bảo hành lỗi thanh toán/gói - KHÔNG bảo hành nếu bị ban.',
  },
  'claude-max-5x': {
    id: 'claude-max-5x',
    name: 'Claude',
    package: 'Max 5x (Gift Link)',
    price: 1700000,
    note: 'Yêu cầu: Tài khoản đang ở Free hoặc Pro. Bảo hành lỗi thanh toán/gói - KHÔNG bảo hành nếu bị ban.',
  },
  'claude-max-20x': {
    id: 'claude-max-20x',
    name: 'Claude',
    package: 'Max 20x (Gift Link)',
    price: 3000000,
    note: 'Yêu cầu: Tài khoản đang ở Free/Pro/Max 5x. Bảo hành lỗi thanh toán/gói - KHÔNG bảo hành nếu bị ban.',
  },

  // ============== CURSOR ==============
  'cursor-pro': {
    id: 'cursor-pro',
    name: 'Cursor',
    package: 'Pro',
    price: 320000,
    note: 'Chính chủ hoặc cấp. Bảo hành full.',
  },
  'cursor-pro-plus': {
    id: 'cursor-pro-plus',
    name: 'Cursor',
    package: 'Pro+',
    price: 950000,
    note: 'Chính chủ hoặc cấp. Bảo hành full.',
  },
  'cursor-ultra': {
    id: 'cursor-ultra',
    name: 'Cursor',
    package: 'Ultra',
    price: 3000000,
    note: 'Chính chủ hoặc cấp. Bảo hành full.',
  },

  // ============== CHATGPT ==============
  'chatgpt-pro': {
    id: 'chatgpt-pro',
    name: 'ChatGPT',
    package: 'Pro',
    price: 3500000,
    note: 'Bảo hành full.',
  },
  'chatgpt-plus-team': {
    id: 'chatgpt-plus-team',
    name: 'ChatGPT',
    package: 'Plus add team mail chính chủ',
    price: 90000,
    note: 'Add vào team mail chính chủ của bạn. Bảo hành full.',
  },
  'chatgpt-business': {
    id: 'chatgpt-business',
    name: 'ChatGPT',
    package: 'Business acc cấp add 5 slot',
    price: 250000,
    note: 'Được cấp account Business, add được 5 slot. Bảo hành full.',
  },
  'chatgpt-plus-cap': {
    id: 'chatgpt-plus-cap',
    name: 'ChatGPT',
    package: 'Plus acc cấp',
    price: 120000,
    note: 'Được cấp account Plus. Bảo hành full.',
  },

  // ============== GROK ==============
  'grok-super': {
    id: 'grok-super',
    name: 'Grok',
    package: 'Super Grok 4 chính chủ',
    price: 320000,
    note: 'Tài khoản chính chủ. Bảo hành full.',
  },

  // ============== JETBRAINS ==============
  'jetbrains-edu': {
    id: 'jetbrains-edu',
    name: 'JetBrains',
    package: 'Edu chính chủ (1 năm)',
    price: 100000,
    note: 'Tài khoản Edu chính chủ. Bảo hành full.',
  },

  // ============== ANTIGRAVITY ==============
  'antigravity-12k5': {
    id: 'antigravity-12k5',
    name: 'Antigravity + Gemini Ultra + Veo 3',
    package: '30TB + 12k5 credit chính chủ',
    price: 450000,
    note: 'Tài khoản chính chủ. Bảo hành full.',
  },
  'antigravity-25k': {
    id: 'antigravity-25k',
    name: 'Antigravity + Gemini Ultra + Veo 3',
    package: '30TB + 25k credit chính chủ',
    price: 550000,
    note: 'Tài khoản chính chủ. Bảo hành full.',
  },
  'antigravity-6k': {
    id: 'antigravity-6k',
    name: 'Antigravity + Gemini Ultra + Veo 3',
    package: '30TB + 6k credit chính chủ (1 năm)',
    price: 1900000,
    note: 'Tài khoản chính chủ. Bảo hành full.',
  },

  // ============== CANVA ==============
  'canva-edu': {
    id: 'canva-edu',
    name: 'Canva',
    package: 'Edu chính chủ (1 năm)',
    price: 60000,
    note: 'Tài khoản Edu chính chủ. Bảo hành full.',
  },
  'canva-pro': {
    id: 'canva-pro',
    name: 'Canva',
    package: 'Pro chính chủ (1 năm)',
    price: 200000,
    note: 'Tài khoản Pro chính chủ. Bảo hành full.',
  },

  // ============== CAPCUT ==============
  'capcut-pro': {
    id: 'capcut-pro',
    name: 'Capcut',
    package: 'Pro',
    price: 60000,
    note: 'Bảo hành full.',
  },

  // ============== FIGMA ==============
  'figma-edu': {
    id: 'figma-edu',
    name: 'Figma',
    package: 'Edu chính chủ (1 năm)',
    price: 180000,
    note: 'Tài khoản Edu chính chủ. Bảo hành full.',
  },

  // ============== VEO ==============
  'veo-ultra': {
    id: 'veo-ultra',
    name: 'Veo Ultra',
    package: '45k credit + Gemini Ultra (cấp)',
    price: 100000,
    note: 'Được cấp account. Bảo hành full.',
  },

  // ============== PERPLEXITY ==============
  'perplexity-kbh': {
    id: 'perplexity-kbh',
    name: 'Perplexity',
    package: 'Pro 1 năm (KBH)',
    price: 50000,
    note: 'Không bảo hành. Giá rẻ, phù hợp dùng thử.',
  },
  'perplexity-bhf': {
    id: 'perplexity-bhf',
    name: 'Perplexity',
    package: 'Pro 1 năm (BHF)',
    price: 280000,
    note: 'Bảo hành full.',
  },

  // ============== MICROSOFT 365 ==============
  'microsoft-365': {
    id: 'microsoft-365',
    name: 'Microsoft 365',
    package: '+ Copilot + 1TB OneDrive chính chủ (1 năm)',
    price: 250000,
    note: 'Tài khoản chính chủ. Bảo hành full.',
  },

  // ============== GOOGLE ONE ==============
  'google-one-2tb-owner': {
    id: 'google-one-2tb-owner',
    name: 'Google One',
    package: '2TB + Gem Pro chính chủ (1 năm)',
    price: 250000,
    note: 'Tài khoản chính chủ. Bảo hành full.',
  },
  'google-one-2tb-fam': {
    id: 'google-one-2tb-fam',
    name: 'Google One',
    package: '2TB + Gem Pro (fam 5 slot, 1 năm)',
    price: 600000,
    note: 'Family 5 slot. Bảo hành full.',
  },
  'google-one-5tb-fam': {
    id: 'google-one-5tb-fam',
    name: 'Google One',
    package: '5TB + Gem Pro (fam 5 slot, 1 năm)',
    price: 950000,
    note: 'Family 5 slot. Bảo hành full.',
  },
  'google-one-30tb-fam': {
    id: 'google-one-30tb-fam',
    name: 'Google One',
    package: '30TB + Gem Pro (fam 5 slot, 1 năm)',
    price: 3000000,
    note: 'Family 5 slot. Bảo hành full.',
  },
};

export function getProductById(productId: string): Product | undefined {
  return products[productId];
}

export function getAllProductIds(): string[] {
  return Object.keys(products);
}
