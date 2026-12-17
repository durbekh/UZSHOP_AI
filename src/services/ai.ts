import { CATEGORY_PRESETS } from '@/data/seed';
import { formatUZS, generateId, slugify } from '@/lib/utils';
import type {
  Order,
  Product,
  Store,
  StoreBuilderInput,
  StoreStyle,
} from '@/types';

export interface GeneratedStoreResult {
  store: Store;
  products: Product[];
}

export interface AIChatContext {
  store?: Store | null;
  products: Product[];
  orders: Order[];
}

export interface AIProvider {
  generateStore(
    input: StoreBuilderInput,
    userId: string,
    onStep?: (stepIndex: number) => void
  ): Promise<GeneratedStoreResult>;

  generateProductDescription(params: {
    name: string;
    category?: string;
    storeName?: string;
  }): Promise<string>;

  chat(
    prompt: string,
    context: AIChatContext,
    onToken?: (partialText: string) => void
  ): Promise<string>;
}

const STYLE_COPY: Record<StoreStyle, { headlinePrefix: string; aboutTone: string }> = {
  minimal: {
    headlinePrefix: 'Sof va ortiqchasiz',
    aboutTone: 'har bir mahsulot minimalistik yondashuv va amaliy qulaylik asosida tanlangan',
  },
  zamonaviy: {
    headlinePrefix: 'Yangi avlod tanlovi',
    aboutTone: 'zamonaviy shahar hayotiga mos tezkor va innovatsion yechimlar taqdim etamiz',
  },
  hashamatli: {
    headlinePrefix: 'Nafis va eksklyuziv',
    aboutTone: 'yuqori did, sara materiallar va alohida eʼtibor bilan xizmat koʻrsatamiz',
  },
  milliy: {
    headlinePrefix: 'Oʻzbekona ruh va zamonaviylik',
    aboutTone: 'milliy qadriyatlarimiz va zamonaviy dizayn anʼanalarini birlashtiramiz',
  },
  yorqin: {
    headlinePrefix: 'Ilhomlantiruvchi va yorqin',
    aboutTone: 'har bir xarid sizga kayfiyat va yangi energiya ulashishi uchun ishlaymiz',
  },
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class MockAIProvider implements AIProvider {
  async generateStore(
    input: StoreBuilderInput,
    userId: string,
    onStep?: (stepIndex: number) => void
  ): Promise<GeneratedStoreResult> {
    const preset = CATEGORY_PRESETS[input.category] ?? CATEGORY_PRESETS.Boshqa;
    const stepDurations = [1100, 1100, 1000, 1300, 1100, 800];

    for (let i = 0; i < stepDurations.length; i++) {
      onStep?.(i);
      await sleep(stepDurations[i]);
    }

    const cleanName = input.storeName.trim() || preset.sampleName;
    const storeSlug = slugify(cleanName);
    const storeId = generateId('str');
    const styleCopy = STYLE_COPY[input.style];
    const customNote = input.customPrompt?.trim();

    const store: Store = {
      id: storeId,
      userId,
      name: cleanName,
      slug: storeSlug,
      category: input.category,
      description:
        customNote ||
        `${cleanName} — ${preset.tagline}. ${input.category} yoʻnalishida sifatli mahsulotlar doʻkoni.`,
      style: input.style,
      colors: input.colors,
      logoText: cleanName.toUpperCase().slice(0, 18),
      heroHeadline:
        customNote && customNote.length > 10 && customNote.length < 70
          ? customNote
          : `${styleCopy.headlinePrefix}: ${preset.heroHeadline}`,
      heroSubheadline: preset.heroSubheadline,
      heroCta: 'Katalogni koʻrish',
      aboutTitle: `${cleanName} haqida`,
      aboutText: `${cleanName} jamoasi sifatida bizda ${styleCopy.aboutTone}. Oʻzbekistonning barcha viloyatlariga qulay va ishonchli yetkazib berish yoʻlga qoʻyilgan.`,
      contact: {
        phone: '+998 90 555 24 24',
        telegram: `@${storeSlug.replace(/-/g, '_')}_uz`,
        instagram: `@${storeSlug.replace(/-/g, '.')}`,
        city: 'Toshkent',
        address: 'Shayxontohur tumani, Navoiy koʻchasi, 18-uy',
      },
      currency: 'UZS',
      language: 'uz',
      notifications: {
        newOrder: true,
        lowStock: true,
        aiTips: true,
      },
      createdAt: new Date().toISOString(),
    };

    const products: Product[] = preset.products.map((item, idx) => ({
      ...item,
      id: generateId(`prd_${idx}`),
      storeId,
      createdAt: new Date(Date.now() - idx * 3600_000).toISOString(),
    }));

    return { store, products };
  }

  async generateProductDescription({
    name,
    category,
    storeName,
  }: {
    name: string;
    category?: string;
    storeName?: string;
  }): Promise<string> {
    await sleep(650);
    const title = name.trim() || 'Yangi mahsulot';
    const cat = category?.trim() || 'sara mahsulotlar';
    const shop = storeName?.trim() || 'doʻkonimiz';

    return `${title} — ${cat} toifasidagi eng talabgir tanlovlardan biri. Yuqori sifatli materiallardan tayyorlangan boʻlib, kundalik foydalanishda qulaylik va uzoq muddatli chidamlilikni taʼminlaydi. ${shop} tomonidan sifat nazoratidan oʻtgan va Oʻzbekiston boʻylab tezkor yetkazib berish bilan taqdim etiladi.`;
  }

  async chat(
    prompt: string,
    context: AIChatContext,
    onToken?: (partialText: string) => void
  ): Promise<string> {
    await sleep(450);

    const q = prompt.toLowerCase();
    const store = context.store;
    const storeName = store?.name ?? 'doʻkoningiz';
    const activeOrders = context.orders.filter((o) => o.status !== 'bekor_qilindi');
    const totalRevenue = activeOrders.reduce((s, o) => s + o.total, 0);
    const newOrders = context.orders.filter((o) => o.status === 'yangi').length;
    const lowStockProducts = context.products.filter((p) => p.stock > 0 && p.stock <= 5);
    const outOfStock = context.products.filter((p) => p.stock === 0);

    let cityCounts: Record<string, number> = {};
    for (const o of activeOrders) {
      cityCounts[o.city] = (cityCounts[o.city] || 0) + 1;
    }
    const topCity =
      Object.entries(cityCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'Toshkent';

    let fullResponse = '';

    if (q.includes('tahlil') || q.includes('savdo') || q.includes('statistika')) {
      const avgOrder = activeOrders.length ? totalRevenue / activeOrders.length : 0;
      fullResponse = `📊 **${storeName} savdo tahlili (jonli maʼlumotlar asosida):**

• **Jami tushum:** ${formatUZS(totalRevenue)} (${activeOrders.length} ta faol buyurtma)
• **Oʻrtacha chek:** ${formatUZS(avgOrder)}
• **Yangi buyurtmalar:** ${newOrders} ta tasdiqlash kutilmoqda
• **Eng faol shahar:** ${topCity}

**Tavsiya:** ${
        lowStockProducts.length > 0
          ? `"${lowStockProducts[0].name}" mahsulotidan omborda atigi ${lowStockProducts[0].stock} dona qoldi — zaxirani yangilang.`
          : 'Mijozlarga 500 000 soʻmdan yuqori xaridlarga bepul yetkazib berish taklif qilsangiz, oʻrtacha chek 15–20% ga oshishi mumkin.'
      }`;
    } else if (q.includes('taʼrif') || q.includes('tarif') || q.includes('yoz')) {
      const sampleProduct = context.products[0]?.name ?? 'Yangi kolleksiya mahsuloti';
      fullResponse = `✍️ **"${sampleProduct}" uchun sotuvchi taʼrif namunasi:**

"Sifat va didni qadrlaydiganlar uchun maxsus tanlov! ${sampleProduct} kundalik hayotingizda qulaylik va zamonaviy koʻrinishni taʼminlaydi.
✅ 100% sifat kafolati
🚚 Toshkent va viloyatlarga 24–48 soatda yetkazib berish
💳 Click, Payme va Uzum orqali qulay toʻlov

Bugunoq buyurtma bering — soni cheklangan!"`;
    } else if (q.includes('reklama') || q.includes('instagram') || q.includes('telegram')) {
      fullResponse = `📣 **${storeName} uchun Telegram va Instagram reklama matni:**

"✨ Yangi mavsum — yangi uslub!
${storeName} doʻkonida eng sara ${store?.category.toLowerCase() ?? 'mahsulotlar'} kolleksiyasi yangilandi.

🎁 Ilk buyurtmangiz uchun tez yetkazib berish va qulay toʻlov usullari (Click, Payme, Uzum).
👇 Katalogni koʻrish va 1 daqiqada buyurtma berish uchun havolaga oʻting:
uzshop.uz/store/${store?.slug ?? 'dokonim'}"`;
    } else if (q.includes('rivojlantir') || q.includes('maslahat') || q.includes('oʻsish')) {
      fullResponse = `🚀 **${storeName} doʻkonini rivojlantirish uchun 3 ta amaliy qadam:**

1. **Chegirmali toʻplamlar:** Eng koʻp sotilayotgan mahsulotingizga kichik aksessuar qoʻshib "Toʻplam" yarating — bu oʻrtacha chekni oshiradi.
2. **Ombor nazorati:** ${
        outOfStock.length > 0
          ? `Hozir ${outOfStock.length} ta mahsulotingiz tugagan, ularni yangilash orqali yoʻqotilgan savdoni qaytaring.`
          : 'Barcha mahsulotlaringiz omborda mavjud, endi Top mahsulotlarni asosiy sahifada birinchi oʻringa chiqaring.'
      }
3. **Tezkor javob:** ${topCity} va qoʻshni viloyatlardan kelayotgan buyurtmalarni 15 daqiqa ichida tasdiqlang — ishonch darajasi keskin oshadi.`;
    } else {
      fullResponse = `Albatta! **${storeName}** boʻyicha yordam berishga tayyorman. Hozirda sizda ${context.products.length} ta mahsulot va ${context.orders.length} ta buyurtma mavjud. 

Xohlasangiz **"Savdolarimni tahlil qil"** deb soʻrang yoki Telegram/Instagram uchun reklama matni yaratib berishimni ayting.`;
    }

    if (onToken) {
      const words = fullResponse.split(' ');
      let acc = '';
      for (let i = 0; i < words.length; i++) {
        acc += (i === 0 ? '' : ' ') + words[i];
        onToken(acc);
        await sleep(22);
      }
    }

    return fullResponse;
  }
}

// Single place to swap MockAIProvider -> RealAIProvider in production
export const aiProvider: AIProvider = new MockAIProvider();
