import { ALL_EMPTY_SLOTS, type ProductSlot } from './slots';
import type { Language } from '../i18n/translations';

export type OutfitRole =
  | 'top'
  | 'dress'
  | 'outerwear'
  | 'bottom'
  | 'shoes'
  | 'bag'
  | 'accessory'
  | 'watch'
  | 'fragrance'
  | 'kids-top'
  | 'kids-outerwear'
  | 'kids-knitwear'
  | 'kids-accessory'
  | 'home-textile'
  | 'home-decor'
  | 'home-lighting'
  | 'home-rug'
  | 'home-dining'
  | 'home-fragrance'
  | 'gift';

export interface StyledPairingItem {
  slot: ProductSlot;
  role: OutfitRole;
  roleLabelEn: string;
  roleLabelVi: string;
}

const ROLE_LABELS: Record<OutfitRole, { en: string; vi: string }> = {
  top: { en: 'BASE LAYER / TOP', vi: 'ÁO / LỚP NỀN' },
  dress: { en: 'DRESS', vi: 'VÁY ĐẦM' },
  outerwear: { en: 'OUTERWEAR LAYER', vi: 'ÁO KHOÁC NGOÀI' },
  bottom: { en: 'TAILORED BOTTOMS', vi: 'QUẦN / CHÂN VÁY' },
  shoes: { en: 'FOOTWEAR', vi: 'GIÀY / BỐT DA' },
  bag: { en: 'SIGNATURE HANDBAG', vi: 'TÚI XÁCH DA' },
  accessory: { en: 'LEATHER & SILK ACCESSORY', vi: 'PHỤ KIỆN PHỐI KÈM' },
  watch: { en: 'FINE TIMEPIECE', vi: 'ĐỒNG HỒ' },
  fragrance: { en: 'SIGNATURE FRAGRANCE', vi: 'NƯỚC HOA' },
  'kids-top': { en: 'KIDS BASE LAYER', vi: 'TRANG PHỤC CHÍNH' },
  'kids-outerwear': { en: 'KIDS OUTERWEAR', vi: 'ÁO KHOÁC BÉ' },
  'kids-knitwear': { en: 'KNIT LAYER', vi: 'ÁO LEN KHOÁC' },
  'kids-accessory': { en: 'FINISHING SET', vi: 'PHỤ KIỆN BÉ' },
  'home-textile': { en: 'BEDDING & THROW', vi: 'CHĂN GA & DỆT MAY' },
  'home-decor': { en: 'ATELIER DECOR', vi: 'ĐỒ TRANG TRÍ' },
  'home-lighting': { en: 'TABLE LIGHTING', vi: 'ĐÈN BÀN' },
  'home-rug': { en: 'WOOL AREA RUG', vi: 'THẢM LEN' },
  'home-dining': { en: 'TABLE LINENS', vi: 'BÀN ĂN' },
  'home-fragrance': { en: 'HOME SCENT', vi: 'HƯƠNG THƠM PHÒNG' },
  gift: { en: 'COMPLEMENTARY GIFT', vi: 'QUÀ TẶNG KẾT HỢP' },
};

/** Quiet-luxury color harmony scoring (higher = more refined Parisian atelier pairing). */
const COLOR_HARMONY: Record<string, string[]> = {
  navy: ['ivory', 'khaki', 'camel', 'cognac', 'taupe', 'obsidian'],
  ivory: ['navy', 'camel', 'khaki', 'cognac', 'burgundy', 'olive'],
  camel: ['ivory', 'navy', 'obsidian', 'cognac', 'burgundy', 'taupe'],
  khaki: ['navy', 'ivory', 'cognac', 'olive', 'camel'],
  olive: ['ivory', 'khaki', 'camel', 'cognac', 'navy'],
  taupe: ['ivory', 'navy', 'cognac', 'obsidian', 'camel'],
  cognac: ['navy', 'ivory', 'khaki', 'camel', 'olive', 'obsidian'],
  burgundy: ['ivory', 'navy', 'camel', 'obsidian', 'taupe'],
  obsidian: ['ivory', 'camel', 'taupe', 'burgundy', 'cognac'],
};

function detectColorKey(slot: ProductSlot): string {
  const firstId = (slot.swatches[0]?.id ?? '').toLowerCase();
  const titleLow = slot.title.toLowerCase();
  for (const key of Object.keys(COLOR_HARMONY)) {
    if (firstId.includes(key) || titleLow.includes(key)) return key;
  }
  if (titleLow.includes('white') || titleLow.includes('cream') || titleLow.includes('oatmeal')) return 'ivory';
  if (titleLow.includes('chestnut') || titleLow.includes('saddle')) return 'cognac';
  if (titleLow.includes('black')) return 'obsidian';
  return 'navy';
}

export function inferOutfitRole(slot: ProductSlot): OutfitRole {
  const sub = slot.subcategory.toLowerCase();
  const title = slot.title.toLowerCase();
  const dept = slot.department;

  if (dept === 'home' || sub === 'home-edit') {
    if (sub === 'lighting' || title.includes('lamp')) return 'home-lighting';
    if (sub === 'rugs' || title.includes('rug')) return 'home-rug';
    if (sub === 'dining' || title.includes('tablecloth')) return 'home-dining';
    if (sub === 'decor' || title.includes('tray') || title.includes('box')) return 'home-decor';
    if (sub === 'fragrance' || title.includes('spray') || title.includes('candle')) return 'home-fragrance';
    return 'home-textile';
  }

  if (dept === 'gifts') return 'gift';

  if (dept === 'kids-baby' || sub === 'kids-edit') {
    if (sub === 'outerwear' || title.includes('jacket')) return 'kids-outerwear';
    if (sub === 'knitwear' || title.includes('cardigan') || title.includes('sweater')) return 'kids-knitwear';
    if (sub === 'accessories' || title.includes('beanie')) return 'kids-accessory';
    return 'kids-top';
  }

  // 1. Authoritative subcategory match first (prevents e.g. "Belted Midi Dress" matching "belt")
  if (sub === 'watches') return 'watch';
  if (sub === 'fragrance') return 'fragrance';
  if (sub === 'bags') return 'bag';
  if (sub === 'shoes' || sub === 'accessories-edit') return 'shoes';
  if (sub === 'accessories') return 'accessory';
  if (sub === 'pants' || sub === 'skirts') return 'bottom';
  if (sub === 'dresses') return 'dress';
  if (sub === 'coats-jackets' || sub === 'jackets' || sub === 'blazers' || sub === 'tailoring') return 'outerwear';
  if (sub === 'sweaters' || sub === 'polo-shirts' || sub === 'shirts' || sub === 'shirts-blouses' || sub === 'sweatshirts') {
    return 'top';
  }

  // 2. Title fallback for Sale / Custom items with generic subcategories
  if (title.includes('watch')) return 'watch';
  if (title.includes('parfum')) return 'fragrance';
  if (title.includes('handbag') || title.includes('tote')) return 'bag';
  if (title.includes('loafer') || title.includes('boot')) return 'shoes';
  if (title.includes('dress')) return 'dress';
  if (title.includes('trouser') || title.includes('chino') || title.includes('pant') || title.includes('skirt')) {
    return 'bottom';
  }
  if (
    title.includes('coat') ||
    title.includes('trench') ||
    title.includes('blazer') ||
    title.includes('tuxedo') ||
    title.includes('jacket')
  ) {
    return 'outerwear';
  }
  if (title.includes('scarf') || title.includes('eyewear') || title.includes('wallet') || /\bbelt\b/.test(title)) {
    return 'accessory';
  }
  return 'top';
}

function resolveGenderPool(slot: ProductSlot): 'women' | 'men' | 'kids-baby' | 'home' | 'gifts' {
  if (slot.department !== 'sale') return slot.department;
  const sub = slot.subcategory.toLowerCase();
  if (sub === 'men-edit' || sub === 'accessories-edit') return 'men';
  if (sub === 'kids-edit') return 'kids-baby';
  if (sub === 'home-edit') return 'home';
  return 'women';
}

function getTargetRolesFor(dept: 'women' | 'men' | 'kids-baby' | 'home' | 'gifts', role: OutfitRole): OutfitRole[] {
  if (dept === 'men') {
    switch (role) {
      case 'top':
        return ['bottom', 'outerwear', 'shoes', 'accessory', 'watch'];
      case 'bottom':
        return ['top', 'outerwear', 'shoes', 'accessory', 'watch'];
      case 'outerwear':
        return ['top', 'bottom', 'shoes', 'accessory', 'fragrance'];
      case 'shoes':
        return ['bottom', 'top', 'outerwear', 'accessory', 'watch'];
      case 'accessory':
        return ['bottom', 'shoes', 'top', 'outerwear', 'watch'];
      case 'watch':
      case 'fragrance':
        return ['outerwear', 'top', 'bottom', 'shoes', 'accessory'];
      default:
        return ['bottom', 'outerwear', 'shoes', 'accessory', 'watch'];
    }
  }

  if (dept === 'women') {
    switch (role) {
      case 'top':
        return ['bottom', 'outerwear', 'bag', 'shoes', 'accessory'];
      case 'dress':
        return ['outerwear', 'bag', 'shoes', 'accessory', 'fragrance'];
      case 'outerwear':
        return ['top', 'bottom', 'bag', 'shoes', 'accessory'];
      case 'bottom':
        return ['top', 'outerwear', 'bag', 'shoes', 'accessory'];
      case 'bag':
        return ['dress', 'outerwear', 'shoes', 'accessory', 'fragrance'];
      case 'shoes':
        return ['bottom', 'top', 'outerwear', 'bag', 'accessory'];
      case 'accessory':
      case 'fragrance':
        return ['dress', 'outerwear', 'bag', 'shoes', 'top'];
      default:
        return ['bottom', 'outerwear', 'bag', 'shoes', 'accessory'];
    }
  }

  if (dept === 'kids-baby') {
    switch (role) {
      case 'kids-outerwear':
        return ['kids-top', 'kids-knitwear', 'kids-accessory'];
      case 'kids-knitwear':
        return ['kids-top', 'kids-outerwear', 'kids-accessory'];
      case 'kids-accessory':
        return ['kids-top', 'kids-knitwear', 'kids-outerwear'];
      default:
        return ['kids-outerwear', 'kids-knitwear', 'kids-accessory'];
    }
  }

  if (dept === 'home') {
    const allHome: OutfitRole[] = ['home-textile', 'home-decor', 'home-lighting', 'home-rug', 'home-dining', 'home-fragrance'];
    return allHome.filter((r) => r !== role).slice(0, 5);
  }

  return ['gift'];
}

function scoreCandidate(anchor: ProductSlot, candidate: ProductSlot, anchorColor: string): number {
  let score = 0;
  const candColor = detectColorKey(candidate);
  const preferred = COLOR_HARMONY[anchorColor] ?? [];
  const idx = preferred.indexOf(candColor);
  if (idx !== -1) {
    score += 30 - idx * 3;
  }
  // Prefer clean studio photography (avoid lifestyle portraits mixing awkwardly if studio exists)
  if (candidate.image.startsWith('/images/studio/') || candidate.image.startsWith('/images/brand/')) {
    score += 12;
  }
  // Avoid matching exact same color on bottom+top (classic quiet-luxury contrast tailoring!)
  const anchorRole = inferOutfitRole(anchor);
  const candRole = inferOutfitRole(candidate);
  if (
    ((anchorRole === 'top' && candRole === 'bottom') || (anchorRole === 'bottom' && candRole === 'top')) &&
    candColor === anchorColor
  ) {
    score -= 18;
  }
  // Slight deterministic tie-breaker based on slotNumber so different tops get distinct varied looks
  score += ((candidate.slotNumber + anchor.slotNumber) % 5) * 0.5;
  return score;
}

/**
 * Curates a true head-to-toe "Complete the Look" ensemble with 1 item per complementary outfit role
 * (never repeating Polo + Polo or Sweater + Sweater) and quiet-luxury color harmony.
 */
export function getCompleteTheLook(
  anchor: ProductSlot,
  catalog: ProductSlot[] = ALL_EMPTY_SLOTS
): StyledPairingItem[] {
  const genderDept = resolveGenderPool(anchor);
  const anchorRole = inferOutfitRole(anchor);
  const anchorColor = detectColorKey(anchor);
  const targetRoles = getTargetRolesFor(genderDept, anchorRole);

  const deptCandidates = catalog.filter(
    (s) => s.id !== anchor.id && (s.department === genderDept || resolveGenderPool(s) === genderDept)
  );

  const picked: StyledPairingItem[] = [];
  const usedIds = new Set<string>([anchor.id]);
  const usedSubcats = new Set<string>([anchor.subcategory]);

  if (genderDept === 'gifts') {
    const giftPool = deptCandidates
      .filter((s) => !usedSubcats.has(s.subcategory))
      .sort((a, b) => scoreCandidate(anchor, b, anchorColor) - scoreCandidate(anchor, a, anchorColor));
    for (const item of giftPool) {
      if (picked.length >= 5) break;
      if (usedSubcats.has(item.subcategory)) continue;
      usedSubcats.add(item.subcategory);
      picked.push({
        slot: item,
        role: 'gift',
        roleLabelEn: ROLE_LABELS.gift.en,
        roleLabelVi: ROLE_LABELS.gift.vi,
      });
    }
    return picked;
  }

  for (const role of targetRoles) {
    const matches = deptCandidates
      .filter((s) => !usedIds.has(s.id) && inferOutfitRole(s) === role)
      .sort((a, b) => scoreCandidate(anchor, b, anchorColor) - scoreCandidate(anchor, a, anchorColor));

    if (matches.length > 0) {
      const best = matches[0];
      usedIds.add(best.id);
      usedSubcats.add(best.subcategory);
      picked.push({
        slot: best,
        role,
        roleLabelEn: ROLE_LABELS[role].en,
        roleLabelVi: ROLE_LABELS[role].vi,
      });
    }
  }

  // Fallback fill if kids-baby has fewer distinct roles (still never duplicating the anchor's subcategory)
  if (picked.length < 3) {
    const extras = deptCandidates
      .filter((s) => !usedIds.has(s.id) && !usedSubcats.has(s.subcategory))
      .sort((a, b) => scoreCandidate(anchor, b, anchorColor) - scoreCandidate(anchor, a, anchorColor));
    for (const extra of extras) {
      if (picked.length >= 4) break;
      const role = inferOutfitRole(extra);
      usedIds.add(extra.id);
      usedSubcats.add(extra.subcategory);
      picked.push({
        slot: extra,
        role,
        roleLabelEn: ROLE_LABELS[role].en,
        roleLabelVi: ROLE_LABELS[role].vi,
      });
    }
  }

  return picked;
}

export function getStylistNote(anchor: ProductSlot, lang: Language): string {
  const dept = resolveGenderPool(anchor);
  const role = inferOutfitRole(anchor);
  const isVi = lang === 'vi';

  if (dept === 'men') {
    if (role === 'top') {
      return isVi
        ? 'Công thức phối chuẩn Quiet Luxury: kết hợp lớp áo trên cùng quần chino ống đứng tương phản màu, áo khoác len/overcoat, giày lười da và đồng hồ cổ điển.'
        : 'Signature Quiet Luxury formula: pair this top with contrasting tailored chinos, structured outerwear, burnished calfskin loafers, and a classic dress watch.';
    }
    if (role === 'outerwear') {
      return isVi
        ? 'Hoàn thiện lớp áo khoác cùng áo sơ mi hoặc áo len lớp trong, quần tây đứng dáng, thắt lưng da đồng màu giày và hương nước hoa Pour Homme.'
        : 'Anchor this outerwear with a crisp inner layer, tailored trousers, matching calfskin belt & loafers, and Solène Pour Homme.';
    }
    return isVi
      ? 'Mỗi thiết kế bên dưới được tuyển chọn theo từng vai trò riêng biệt (Áo · Quần · Khoác · Giày · Phụ kiện) để tạo nên một bộ trang phục hoàn chỉnh.'
      : 'Each curated piece below fulfills a distinct wardrobe role (Top · Bottom · Outerwear · Footwear · Accessory) for a cohesive head-to-toe look.';
  }

  if (dept === 'women') {
    if (role === 'dress') {
      return isVi
        ? 'Phối đầm thanh lịch chuẩn Paris: khoác nhẹ blazer hoặc trench coat dáng dài, điểm xuyết túi xách da Turn-Lock, bốt Chelsea và khăn lụa MS.'
        : 'Effortless Parisian styling: layer with a tailored blazer or gabardine trench, finished with our Turn-Lock handbag, Chelsea boots, and silk scarf.';
    }
    return isVi
      ? 'Bộ phối hài hòa sắc độ từ trên xuống dưới: kết hợp quần ống rộng/chân váy xếp ly, áo khoác may đo, túi da bê và phụ kiện lụa Maison Solène.'
      : 'Color-harmonized head-to-toe curation pairing tailored bottoms, structured outerwear, signature calfskin leather, and silk accents.';
  }

  if (dept === 'home') {
    return isVi
      ? 'Kết hợp hài hòa các lớp chất liệu nội thất (dệt may · đèn bàn · thảm len · hương thơm phòng) mang đậm tinh thần Maison Solène.'
      : 'Layered interior curation harmonizing natural textiles, warm brass lighting, wool rugs, and signature room fragrance.';
  }

  return isVi
    ? 'Gợi ý phối kết hợp các món bổ trợ hài hòa màu sắc và chất liệu từ bộ sưu tập Maison Solène.'
    : 'Thoughtfully paired complementary pieces harmonized in color palette and natural fabrication.';
}
