import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  ShoppingBag,
  User,
  ChevronLeft,
  AlertTriangle,
  CheckCircle,
  Sparkles,
  X,
  ArrowRight,
  Bell,
  Moon,
  RotateCcw,
  RefreshCw,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────
// REAL PRODUCT IMAGES (Unsplash)
// ─────────────────────────────────────────────────────────────────
function ProductIllustration({ productId, size = 64 }) {
  const images = {
    1: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=200&q=80",
    2: "https://images.unsplash.com/photo-1629198725970-80d227f91754?auto=format&fit=crop&w=200&q=80",
    3: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=200&q=80",
    4: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=200&q=80",
    5: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=200&q=80",
    6: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&w=200&q=80",
    7: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=200&q=80",
    8: "https://images.unsplash.com/photo-1611079830811-865ff4428d17?auto=format&fit=crop&w=200&q=80",
    9: "https://images.unsplash.com/photo-1570194065650-d62f928eeb70?auto=format&fit=crop&w=200&q=80",
    10: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=200&q=80",
    11: "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=200&q=80",
    12: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=200&q=80",
    13: "https://images.unsplash.com/photo-1629198725970-80d227f91754?auto=format&fit=crop&w=200&q=80",
    14: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=200&q=80",
    15: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=200&q=80",
  };

  const src = images[productId] || images[1];

  return (
    <img
      src={src}
      alt={`Product ${productId}`}
      onError={(e) => {
        e.target.src =
          "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=200&q=80";
      }}
      style={{
        width: size,
        height: size,
        objectFit: "cover",
        borderRadius: size >= 60 ? 12 : 8,
        display: "block",
        border: "1px solid var(--line)",
      }}
    />
  );
}

// ─────────────────────────────────────────────────────────────────
// DB
// ─────────────────────────────────────────────────────────────────
const DB = {
  SKIN_CONCERNS: [
    { id: 1, name: "트러블" },
    { id: 2, name: "홍조" },
    { id: 3, name: "미백" },
    { id: 4, name: "모공" },
    { id: 5, name: "보습" },
    { id: 6, name: "탄력" },
    { id: 7, name: "각질" },
    { id: 8, name: "민감함" },
  ],

  INGREDIENTS: [
    {
      id: 1,
      ko_name: "어성초추출물",
      en_name: "Houttuynia Cordata Extract",
      efficacy_tags: ["진정", "항균", "트러블"],
      description:
        "강력한 항균 및 항염 효과를 지닌 성분입니다. 트러블균(P.acnes) 억제에 탁월합니다.",
    },
    {
      id: 2,
      ko_name: "판테놀",
      en_name: "Panthenol",
      efficacy_tags: ["보습", "진정", "재생"],
      description:
        "비타민 B5 유도체로 피부 장벽을 강화하고 깊은 보습을 제공합니다.",
    },
    {
      id: 3,
      ko_name: "비타민C",
      en_name: "Ascorbic Acid",
      efficacy_tags: ["미백", "항산화", "콜라겐"],
      description:
        "강력한 항산화제로 멜라닌 생성을 억제하여 미백 효과를 냅니다.",
    },
    {
      id: 4,
      ko_name: "나이아신아마이드",
      en_name: "Niacinamide",
      efficacy_tags: ["미백", "모공", "장벽강화"],
      description:
        "멜라닌 이동을 차단하여 미백 효과와 모공 축소에 효과적입니다.",
    },
    {
      id: 5,
      ko_name: "레티놀",
      en_name: "Retinol",
      efficacy_tags: ["모공", "탄력", "주름"],
      description:
        "세포 재생을 촉진하고 콜라겐 생성을 늘려 주름 개선과 모공 케어에 효과적입니다.",
    },
    {
      id: 6,
      ko_name: "세라마이드",
      en_name: "Ceramide",
      efficacy_tags: ["보습", "장벽강화", "민감"],
      description:
        "피부 장벽의 핵심 구성 성분으로 수분 손실을 막고 외부 자극을 차단합니다.",
    },
    {
      id: 7,
      ko_name: "살리실산",
      en_name: "Salicylic Acid (BHA)",
      efficacy_tags: ["트러블", "모공", "각질"],
      description: "모공 속 피지와 각질을 녹여 모공을 깨끗이 합니다.",
    },
    {
      id: 8,
      ko_name: "글리콜산",
      en_name: "Glycolic Acid (AHA)",
      efficacy_tags: ["각질", "미백", "탄력"],
      description: "수용성 각질 제거 성분으로 묵은 각질을 제거합니다.",
    },
    {
      id: 9,
      ko_name: "히알루론산",
      en_name: "Hyaluronic Acid",
      efficacy_tags: ["보습", "탄력", "진정"],
      description:
        "자기 무게의 1000배 이상의 수분을 머금을 수 있는 고효능 보습 성분입니다.",
    },
    {
      id: 10,
      ko_name: "EGF",
      en_name: "Epidermal Growth Factor",
      efficacy_tags: ["탄력", "재생", "주름"],
      description:
        "세포 재생을 촉진하는 성장인자로 피부 탄력 회복에 효과적입니다.",
    },
    {
      id: 11,
      ko_name: "아데노신",
      en_name: "Adenosine",
      efficacy_tags: ["주름", "탄력", "재생"],
      description: "식약처 인증 주름 개선 기능성 성분입니다.",
    },
    {
      id: 12,
      ko_name: "알파-아부틴",
      en_name: "Alpha-Arbutin",
      efficacy_tags: ["미백", "잡티"],
      description:
        "멜라닌 생성 효소를 억제하여 잡티와 기미를 줄이는 미백 성분입니다.",
    },
    {
      id: 13,
      ko_name: "바쿠치올",
      en_name: "Bakuchiol",
      efficacy_tags: ["탄력", "모공", "진정"],
      description:
        "레티놀과 유사한 효능을 가진 순한 식물성 성분으로, 민감성 피부에도 사용 가능합니다.",
    },
  ],

  PRODUCTS: [
    {
      product_id: 1,
      brand_name: "아누아",
      product_name: "어성초 77 수딩 토너",
      category: "토너",
      price: "18,000",
      rating: 4.8,
      review_count: 12483,
      ingredient_ids: [1, 2, 9],
      concern_ids: [1, 2, 5],
      efficacy_group: "soothing_toner",
      suitability: {
        지성: "권장",
        건성: "권장",
        복합성: "권장",
        민감성: "권장",
      },
      tag: "진정 특화",
      is_safe_alternative: true,
    },
    {
      product_id: 2,
      brand_name: "구달",
      product_name: "청귤 비타C 잡티 세럼",
      category: "세럼",
      price: "22,000",
      rating: 4.6,
      review_count: 8921,
      ingredient_ids: [3, 4, 12],
      concern_ids: [3, 4],
      efficacy_group: "brightening_serum",
      suitability: {
        지성: "주의",
        건성: "권장",
        복합성: "권장",
        민감성: "주의",
      },
      tag: "미백 특화",
    },
    {
      product_id: 3,
      brand_name: "아이오페",
      product_name: "레티놀 엑스퍼트 0.1%",
      category: "세럼",
      price: "45,000",
      rating: 4.7,
      review_count: 6234,
      ingredient_ids: [5, 6, 11],
      concern_ids: [4, 6],
      efficacy_group: "anti_aging_serum",
      suitability: {
        지성: "주의",
        건성: "권장",
        복합성: "권장",
        민감성: "비권장",
      },
      tag: "탄력·모공",
    },
    {
      product_id: 4,
      brand_name: "COSRX",
      product_name: "살리실산 0.5% 클리어링 토너",
      category: "토너",
      price: "19,000",
      rating: 4.5,
      review_count: 15672,
      ingredient_ids: [7, 2, 9],
      concern_ids: [1, 4, 7],
      efficacy_group: "bha_exfoliant",
      suitability: {
        지성: "권장",
        건성: "주의",
        복합성: "권장",
        민감성: "주의",
      },
      tag: "트러블·모공",
    },
    {
      product_id: 5,
      brand_name: "닥터자르트",
      product_name: "세라마이딘 크림",
      category: "크림",
      price: "38,000",
      rating: 4.9,
      review_count: 22109,
      ingredient_ids: [6, 2, 9],
      concern_ids: [2, 5, 6],
      efficacy_group: "barrier_cream",
      suitability: {
        지성: "권장",
        건성: "권장",
        복합성: "권장",
        민감성: "권장",
      },
      tag: "장벽 강화",
    },
    {
      product_id: 6,
      brand_name: "폴라초이스",
      product_name: "BHA 2% 스킨 퍼펙팅 리퀴드",
      category: "토너",
      price: "32,000",
      rating: 4.7,
      review_count: 19834,
      ingredient_ids: [7, 8, 2],
      concern_ids: [1, 4, 7],
      efficacy_group: "bha_exfoliant",
      suitability: {
        지성: "권장",
        건성: "주의",
        복합성: "권장",
        민감성: "주의",
      },
      tag: "각질·모공",
    },
    {
      product_id: 7,
      brand_name: "이니스프리",
      product_name: "히알루론산 수분 앰플",
      category: "앰플",
      price: "25,000",
      rating: 4.5,
      review_count: 9876,
      ingredient_ids: [9, 2, 6],
      concern_ids: [5, 6],
      efficacy_group: "hydrating_ampoule",
      suitability: {
        지성: "권장",
        건성: "권장",
        복합성: "권장",
        민감성: "권장",
      },
      tag: "집중 보습",
    },
    {
      product_id: 8,
      brand_name: "에스트라",
      product_name: "아토베리어 365 크림",
      category: "크림",
      price: "28,000",
      rating: 4.8,
      review_count: 7654,
      ingredient_ids: [6, 2, 9, 11],
      concern_ids: [2, 5, 6],
      efficacy_group: "barrier_cream",
      suitability: {
        지성: "주의",
        건성: "권장",
        복합성: "권장",
        민감성: "권장",
      },
      tag: "민감 특화",
    },
    {
      product_id: 9,
      brand_name: "이니스프리",
      product_name: "바이옴 바쿠치올 세럼",
      category: "세럼",
      price: "35,000",
      rating: 4.5,
      review_count: 3241,
      ingredient_ids: [13, 6, 9],
      concern_ids: [4, 6],
      efficacy_group: "anti_aging_serum",
      suitability: {
        지성: "권장",
        건성: "권장",
        복합성: "권장",
        민감성: "권장",
      },
      tag: "탄력·순한",
      is_safe_alternative: true,
    },
    {
      product_id: 10,
      brand_name: "SOME BY MI",
      product_name: "AHA 30 BHA 2 PHA 10 필링젤",
      category: "토너",
      price: "16,000",
      rating: 4.3,
      review_count: 7812,
      ingredient_ids: [8, 2, 6],
      concern_ids: [1, 4, 7],
      efficacy_group: "gentle_exfoliant",
      suitability: {
        지성: "권장",
        건성: "주의",
        복합성: "권장",
        민감성: "주의",
      },
      tag: "각질 순한",
      is_safe_alternative: true,
    },
    {
      product_id: 11,
      brand_name: "라운드랩",
      product_name: "1025 독도 세럼",
      category: "세럼",
      price: "20,000",
      rating: 4.6,
      review_count: 9102,
      ingredient_ids: [4, 9, 2],
      concern_ids: [3, 4, 5],
      efficacy_group: "brightening_serum",
      suitability: {
        지성: "권장",
        건성: "권장",
        복합성: "권장",
        민감성: "권장",
      },
      tag: "미백·진정",
      is_safe_alternative: true,
    },
    {
      product_id: 12,
      brand_name: "디오디너리",
      product_name: "글리콜릭 애시드 7% 토닝 솔루션",
      category: "토너",
      price: "15,000",
      rating: 4.4,
      review_count: 25121,
      ingredient_ids: [8, 2, 9],
      concern_ids: [7, 3],
      efficacy_group: "aha_exfoliant",
      suitability: {
        지성: "권장",
        건성: "주의",
        복합성: "권장",
        민감성: "비권장",
      },
      tag: "강력 각질",
    },
    {
      product_id: 13,
      brand_name: "키엘",
      product_name: "파워풀 비타민C 에센스",
      category: "에센스",
      price: "115,000",
      rating: 4.5,
      review_count: 5211,
      ingredient_ids: [3, 9, 2],
      concern_ids: [3, 6],
      efficacy_group: "brightening_serum",
      suitability: {
        지성: "권장",
        건성: "권장",
        복합성: "권장",
        민감성: "주의",
      },
      tag: "집중 미백",
    },
    {
      product_id: 14,
      brand_name: "라로슈포제",
      product_name: "레티놀 B3 세럼",
      category: "세럼",
      price: "55,000",
      rating: 4.7,
      review_count: 8120,
      ingredient_ids: [5, 4, 9],
      concern_ids: [4, 6],
      efficacy_group: "anti_aging_serum",
      suitability: {
        지성: "주의",
        건성: "권장",
        복합성: "권장",
        민감성: "주의",
      },
      tag: "탄력 케어",
    },
    {
      product_id: 15,
      brand_name: "넘버즈인",
      product_name: "1번 진정 맑은 윤기 토너",
      category: "토너",
      price: "22,000",
      rating: 4.8,
      review_count: 15622,
      ingredient_ids: [1, 2, 6],
      concern_ids: [1, 2, 5],
      efficacy_group: "soothing_toner",
      suitability: {
        지성: "권장",
        건성: "권장",
        복합성: "권장",
        민감성: "권장",
      },
      tag: "초진정",
      is_safe_alternative: true,
    },
  ],

  INGREDIENT_CLASH: [
    {
      clash_id: 1,
      ingredient_a_id: 3,
      ingredient_b_id: 5,
      clash_reason:
        "비타민C(산성)와 레티놀을 동시 사용 시 레티놀이 산화되어 효능이 떨어지고 피부 자극이 심해집니다.",
      solution:
        "아침에 비타민C, 저녁에 레티놀로 나누거나 레티놀을 바쿠치올로 교체하세요.",
      alt_for_a_group: "brightening_serum",
      alt_for_b_group: "anti_aging_serum",
    },
    {
      clash_id: 2,
      ingredient_a_id: 8,
      ingredient_b_id: 5,
      clash_reason:
        "AHA(글리콜산)는 레티놀의 피부 침투를 과도하게 증가시켜 심한 자극과 염증을 유발할 수 있습니다.",
      solution: "AHA 사용일에는 레티놀을 중단하거나 격일로 번갈아 사용하세요.",
      alt_for_a_group: "gentle_exfoliant",
      alt_for_b_group: "anti_aging_serum",
    },
    {
      clash_id: 3,
      ingredient_a_id: 7,
      ingredient_b_id: 8,
      clash_reason:
        "BHA(살리실산)와 AHA 동시 사용 시 과도한 각질 제거로 피부 장벽이 완전히 손상될 수 있습니다.",
      solution: "둘 중 하나만 선택하거나, 자극이 적은 진정 토너로 대체하세요.",
      alt_for_a_group: "gentle_exfoliant",
      alt_for_b_group: "soothing_toner",
    },
  ],

  INGREDIENT_SUITABILITY: [
    {
      ingredient_id: 1,
      concern_id: 1,
      target_skin_type: "지성",
      grade: "권장",
    },
    {
      ingredient_id: 1,
      concern_id: 2,
      target_skin_type: "민감성",
      grade: "권장",
    },
    {
      ingredient_id: 3,
      concern_id: 3,
      target_skin_type: "건성",
      grade: "권장",
    },
    {
      ingredient_id: 3,
      concern_id: 3,
      target_skin_type: "민감성",
      grade: "주의",
    },
    {
      ingredient_id: 5,
      concern_id: 4,
      target_skin_type: "건성",
      grade: "권장",
    },
    {
      ingredient_id: 5,
      concern_id: 4,
      target_skin_type: "민감성",
      grade: "비권장",
    },
    {
      ingredient_id: 7,
      concern_id: 1,
      target_skin_type: "지성",
      grade: "권장",
    },
    {
      ingredient_id: 9,
      concern_id: 5,
      target_skin_type: "건성",
      grade: "권장",
    },
    {
      ingredient_id: 13,
      concern_id: 4,
      target_skin_type: "민감성",
      grade: "권장",
    },
    {
      ingredient_id: 13,
      concern_id: 6,
      target_skin_type: "민감성",
      grade: "권장",
    },
  ],
};

// ─────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────
const getIng = (id) => DB.INGREDIENTS.find((i) => i.id === id);
const getCon = (id) => DB.SKIN_CONCERNS.find((c) => c.id === id);

function detectClashes(shelf) {
  const ids = shelf.flatMap((p) => p.ingredient_ids);
  return DB.INGREDIENT_CLASH.filter(
    (r) => ids.includes(r.ingredient_a_id) && ids.includes(r.ingredient_b_id)
  ).map((r) => ({
    ...r,
    ingA: getIng(r.ingredient_a_id),
    ingB: getIng(r.ingredient_b_id),
    productsA: shelf.filter((p) =>
      p.ingredient_ids.includes(r.ingredient_a_id)
    ),
    productsB: shelf.filter((p) =>
      p.ingredient_ids.includes(r.ingredient_b_id)
    ),
  }));
}

function findAlternatives(clash, shelf, selectedProduct, skinType) {
  const shelfIds = new Set(shelf.map((p) => p.product_id));
  const results = [];
  const selectedId = selectedProduct ? selectedProduct.product_id : -1;

  if (clash.alt_for_a_group) {
    const alts = DB.PRODUCTS.filter(
      (p) =>
        p.efficacy_group === clash.alt_for_a_group &&
        !p.ingredient_ids.includes(clash.ingredient_a_id) &&
        !p.ingredient_ids.includes(clash.ingredient_b_id) &&
        p.product_id !== selectedId &&
        !shelfIds.has(p.product_id) &&
        p.suitability[skinType] !== "비권장"
    );
    alts.forEach((a) =>
      results.push({
        product: a,
        replaces: "A",
        reason: `${clash.ingA?.ko_name} 대체 추천`,
      })
    );
  }

  if (clash.alt_for_b_group) {
    const alts = DB.PRODUCTS.filter(
      (p) =>
        p.efficacy_group === clash.alt_for_b_group &&
        !p.ingredient_ids.includes(clash.ingredient_a_id) &&
        !p.ingredient_ids.includes(clash.ingredient_b_id) &&
        p.product_id !== selectedId &&
        !shelfIds.has(p.product_id) &&
        p.suitability[skinType] !== "비권장"
    );
    alts.forEach((a) =>
      results.push({
        product: a,
        replaces: "B",
        reason: `${clash.ingB?.ko_name} 대체 추천`,
      })
    );
  }

  const seen = new Set();
  return results.filter((r) => {
    if (seen.has(r.product.product_id)) return false;
    seen.add(r.product.product_id);
    return true;
  });
}

function getAlternativeBadgeText(product, currentShelf) {
  if (!product.is_safe_alternative || !currentShelf) return null;
  const shelfIngIds = new Set(currentShelf.flatMap((s) => s.ingredient_ids));

  for (const clash of DB.INGREDIENT_CLASH) {
    if (
      product.efficacy_group === clash.alt_for_a_group &&
      shelfIngIds.has(clash.ingredient_b_id)
    ) {
      return `${getIng(clash.ingredient_a_id)?.ko_name} 대체 추천`;
    }
    if (
      product.efficacy_group === clash.alt_for_b_group &&
      shelfIngIds.has(clash.ingredient_a_id)
    ) {
      return `${getIng(clash.ingredient_b_id)?.ko_name} 대체 추천`;
    }
  }
  return null;
}

function getBadge(g) {
  if (g === "권장")
    return { label: "적합", fg: "#1B54A6", bg: "#EBF3FA", bd: "#CDE2F5" };
  if (g === "주의")
    return { label: "주의", fg: "#7A5800", bg: "#FBF6E8", bd: "#E8D898" };
  if (g === "비권장")
    return { label: "비권장", fg: "#8A2020", bg: "#FAF0F0", bd: "#E8BABA" };
  return { label: "보통", fg: "#6B6560", bg: "#F2EEE9", bd: "#DDD8D2" };
}

function scoreProduct(p, profile) {
  let s = profile.concerns.filter((c) => p.concern_ids.includes(c)).length * 10;
  const g = p.suitability[profile.skinType];
  if (g === "권장") s += 20;
  else if (g === "주의") s -= 10;
  else if (g === "비권장") s -= 30;
  return s;
}

// ─────────────────────────────────────────────────────────────────
// SKINMATCH LOGO & CSS & ICONS
// ─────────────────────────────────────────────────────────────────
function SkinMatchLogo({ size = 40, showWordmark = false, theme = "dark" }) {
  const textColor = theme === "dark" ? "#F0F6FC" : "#1B54A6";
  const subColor = theme === "dark" ? "#A3C6F0" : "#2E72D2";
  const bgId = `lbg-${size}`;
  const leafId = `llf-${size}`;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: showWordmark ? 10 : 0,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <defs>
          <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B54A6" />
            <stop offset="100%" stopColor="#123B7A" />
          </linearGradient>
          <linearGradient id={leafId} x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#A3C6F0" />
            <stop offset="100%" stopColor="#4A8FE7" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="20" fill={`url(#${bgId})`} />
        <path
          d="M20 7 C25 10 30 14.5 30 20.5 C30 26 25.5 31 20 31 C14.5 31 10 26 10 20.5 C10 14.5 15 10 20 7Z"
          fill={`url(#${leafId})`}
          opacity="0.88"
        />
        <line
          x1="20"
          y1="10"
          x2="20"
          y2="30"
          stroke="white"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.35"
        />
        <path
          d="M20 16 C17 17.5 14.5 19.5 14 22"
          stroke="white"
          strokeWidth="0.7"
          strokeLinecap="round"
          opacity="0.25"
          fill="none"
        />
        <path
          d="M20 18 C23 19 25.5 21 26 23.5"
          stroke="white"
          strokeWidth="0.7"
          strokeLinecap="round"
          opacity="0.25"
          fill="none"
        />
        <path
          d="M20 13 C20 13 23.5 17 23.5 19.5 C23.5 21.4 21.9 23 20 23 C18.1 23 16.5 21.4 16.5 19.5 C16.5 17 20 13 20 13Z"
          fill="white"
          opacity="0.5"
        />
        <line
          x1="20"
          y1="31"
          x2="20"
          y2="35"
          stroke="#4A8FE7"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      {showWordmark && (
        <div
          style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}
        >
          <span
            style={{
              fontFamily: "'Pretendard',sans-serif",
              fontSize: size * 0.5,
              fontWeight: 700,
              color: textColor,
              letterSpacing: "-0.5px",
            }}
          >
            스킨매치
          </span>
          <span
            style={{
              fontFamily: "'Inter',sans-serif",
              fontSize: size * 0.26,
              fontWeight: 500,
              color: subColor,
              letterSpacing: "1.8px",
              textTransform: "uppercase",
              marginTop: 2,
            }}
          >
            Skinmatch
          </span>
        </div>
      )}
    </div>
  );
}

function KakaoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path
        d="M10 2C5.58 2 2 4.86 2 8.36c0 2.19 1.42 4.12 3.57 5.24l-.91 3.38a.25.25 0 0 0 .37.28L9.1 14.9c.29.03.59.05.9.05 4.42 0 8-2.86 8-6.59S14.42 2 10 2z"
        fill="#191919"
      />
    </svg>
  );
}
function NaverIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect width="20" height="20" rx="4" fill="#03C75A" />
      <path
        d="M5 4.5h3.2l3.6 5.8V4.5H15v11h-3.2L8.2 9.7V15.5H5V4.5z"
        fill="white"
      />
    </svg>
  );
}
function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path
        d="M18.17 10.2c0-.63-.06-1.23-.17-1.82H10v3.44h4.58a3.91 3.91 0 0 1-1.7 2.57v2.13h2.75c1.61-1.48 2.54-3.67 2.54-6.32z"
        fill="#4285F4"
      />
      <path
        d="M10 18.5c2.3 0 4.22-.76 5.63-2.06l-2.75-2.13c-.76.51-1.74.81-2.88.81-2.21 0-4.08-1.49-4.75-3.5H2.4v2.2A8.5 8.5 0 0 0 10 18.5z"
        fill="#34A853"
      />
      <path
        d="M5.25 11.62A5.1 5.1 0 0 1 4.98 10c0-.56.1-1.1.27-1.62V6.18H2.4A8.5 8.5 0 0 0 1.5 10c0 1.37.33 2.67.9 3.82l2.85-2.2z"
        fill="#FBBC05"
      />
      <path
        d="M10 5.88c1.25 0 2.37.43 3.25 1.27l2.44-2.44A8.43 8.43 0 0 0 10 2.5a8.5 8.5 0 0 0-7.6 4.68l2.85 2.2C5.92 7.37 7.79 5.88 10 5.88z"
        fill="#EA4335"
      />
    </svg>
  );
}
function AppleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path
        d="M14.1 10.56c-.02-2.15 1.75-3.18 1.83-3.23-1-1.46-2.55-1.66-3.1-1.68-1.32-.13-2.58.77-3.25.77-.67 0-1.7-.75-2.8-.73-1.44.02-2.77.84-3.51 2.13-1.5 2.6-.38 6.45 1.07 8.56.72 1.03 1.56 2.19 2.67 2.15 1.07-.04 1.48-.69 2.77-.69 1.29 0 1.65.69 2.78.67 1.15-.02 1.88-1.05 2.58-2.08a9.3 9.3 0 0 0 1.18-2.42c-.03-.01-2.22-.85-2.22-3.45zM11.95 4.36A4.1 4.1 0 0 0 12.97 1.5a4.16 4.16 0 0 0-2.69 1.39 3.88 3.88 0 0 0-.96 2.81c1.02.08 2.06-.52 2.63-1.34z"
        fill="white"
      />
    </svg>
  );
}

const CSS = `
@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --w:#FFFFFF; --bg:#F4F7FA; --bg2:#E6EDF2; --line:#E0E6ED; --line2:#C4D0DB;
  --t1:#1A1C20; --t2:#4A4E54; --t3:#8A9099; --t4:#B8BEC4;
  --g1:#1B54A6; --g2:#2E72D2; --g3:#4A8FE7; --g4:#EBF3FA; --g5:#CDE2F5;
  --amb:#7A5800; --amb-bg:#FBF6E8; --amb-bd:#E8D898;
  --red:#8A2020; --red-bg:#FAF0F0; --red-bd:#E8BABA;
  --f:'Pretendard',-apple-system,sans-serif; --fn:'Inter',sans-serif;
}
html,body{font-family:var(--f);font-size:10px;background:var(--bg);color:var(--t1);-webkit-font-smoothing:antialiased;}
.app{width:100%;max-width:390px;height:100svh;background:var(--w);margin:0 auto;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 0 40px rgba(27,84,166,0.1)}
.scr{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
.scr::-webkit-scrollbar{display:none}

.splash{position:absolute;inset:0;background:linear-gradient(160deg,#123B7A 0%,#1B54A6 45%,#2968C2 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;z-index:100;animation:splash-out 0.5s ease-in-out 1.8s forwards;}
@keyframes splash-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.04);pointer-events:none}}
.splash-sub{font-size:11px;color:#629DE0;letter-spacing:2px;font-family:'Inter',sans-serif;text-transform:uppercase;font-weight:500;animation:fade-up 0.6s ease 0.5s both}
@keyframes fade-up{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}

.login{min-height:100%;display:flex;flex-direction:column;background:linear-gradient(160deg,#123B7A 0%,#1B54A6 50%,#225CA8 100%);}
.login-hero{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 32px 40px;gap:16px;}
.login-tagline{font-size:13px;color:#A3C6F0;line-height:1.7;text-align:center;font-weight:300;letter-spacing:0;max-width:240px}
.login-body{background:var(--w);border-radius:24px 24px 0 0;padding:32px 24px 48px;}

.social-btn{width:100%;height:48px;border-radius:10px;border:1px solid var(--line2);display:flex;align-items:center;justify-content:center;gap:10px;cursor:pointer;font-family:var(--f);font-size:13px;font-weight:600;transition:all .15s;margin-bottom:10px;background:var(--w);color:var(--t1);}
.social-btn:hover{border-color:var(--line);background:var(--bg)}
.social-btn.kakao{background:#FEE500;border-color:#F0D900;color:#191919}
.guest-btn{width:100%;padding:13px;background:none;border:1px solid var(--line2);border-radius:10px;font-size:13px;font-weight:500;color:var(--t3);cursor:pointer;font-family:var(--f);transition:all .15s;}

.tb{display:flex;align-items:center;gap:8px;padding:0 16px;height:52px;min-height:52px;background:var(--w);border-bottom:1px solid var(--line);flex-shrink:0}
.tb-logo{font-size:16px;font-weight:700;color:var(--g1);flex:1;letter-spacing:-0.2px}
.tb-back{background:none;border:none;cursor:pointer;display:flex;align-items:center;color:var(--t1);padding:4px;margin-right:6px}
.tb-title{font-size:15px;font-weight:600;color:var(--t1);flex:1;letter-spacing:-0.2px}

.ob{min-height:100%;display:flex;flex-direction:column;background:var(--w)}
.ob-hero{padding:52px 24px 40px;position:relative;overflow:hidden;background:linear-gradient(150deg,#123B7A 0%,#1B54A6 65%,#2E72D2 100%)}
.ob-hero::after{content:'';position:absolute;bottom:-1px;left:0;right:0;height:24px;background:var(--w);border-radius:18px 18px 0 0}
.ob-eyebrow{font-size:10px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:#A3C6F0;margin-bottom:12px}
.ob-title{font-size:26px;font-weight:700;color:#F0F6FC;line-height:1.4;letter-spacing:-0.2px}
.ob-sub{font-size:13px;color:#9BBBE0;line-height:1.7;margin-top:10px;font-weight:400}
.ob-body{flex:1;padding:28px 20px 40px;overflow-y:auto}

.sec-lbl{font-size:12px;font-weight:700;letter-spacing:1px;color:var(--t2);margin-bottom:14px}
.skin-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:40px}
.skin-btn{padding:14px 10px;border-radius:10px;border:1px solid var(--line2);background:var(--bg);font-size:13px;font-weight:500;color:var(--t2);cursor:pointer;text-align:center;font-family:var(--f)}
.skin-btn.on{border-color:var(--g1);background:var(--g1);color:#fff;font-weight:600}

.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:48px} 
.chip{padding:8px 16px;border-radius:100px;border:1px solid var(--line2);background:var(--bg);font-size:12px;color:var(--t2);cursor:pointer;font-family:var(--f)}
.chip.on{border-color:var(--g1);background:var(--g1);color:#fff;font-weight:600}
.cta{width:100%;padding:16px;background:var(--g1);color:#fff;border:none;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;font-family:var(--f);display:flex;align-items:center;justify-content:center;gap:8px;}
.cta:disabled{background:var(--line2);color:var(--t4);cursor:not-allowed}

.sh-wrap{background:var(--w);padding:20px 20px 0;border-bottom:1px solid var(--line)}
.sh-title{font-size:18px;font-weight:700;color:var(--t1);letter-spacing:-0.2px;line-height:1.4;margin-bottom:16px}
.si-wrap{position:relative}
.si{width:100%;height:46px;padding:0 38px 0 42px;border:1px solid var(--line2);border-radius:10px;background:var(--bg);font-size:13px;color:var(--t1);font-family:var(--f);outline:none;}
.si:focus{border-color:var(--g2);background:var(--w)}
.si-ico{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--t3);}
.fbar{display:flex;gap:8px;overflow-x:auto;padding:12px 20px 14px;background:var(--w);border-bottom:1px solid var(--line);-webkit-overflow-scrolling:touch}
.fbar::-webkit-scrollbar{display:none}
.fc{flex-shrink:0;padding:7px 14px;border-radius:100px;border:1px solid var(--line2);background:var(--w);font-size:12px;font-weight:500;color:var(--t2);cursor:pointer;white-space:nowrap;font-family:var(--f);display:flex;align-items:center;gap:4px;}
.fc.on{border-color:var(--g1);background:var(--g1);color:#fff}

.plist{padding:20px 20px 100px}
.pc{background:var(--w);border-radius:10px;border:1px solid var(--line);padding:16px;display:flex;gap:14px;cursor:pointer;margin-bottom:10px;box-shadow:0 2px 8px rgba(27,84,166,.03)}
.pc-thumb{width:72px;height:72px;border-radius:10px;flex-shrink:0;overflow:hidden}
.pc-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
.pc-brand{font-size:11px;font-weight:500;color:var(--t3);letter-spacing:0;font-family:var(--fn); margin-bottom: 2px;}
/* ★ 제품명 2줄 말줄임표 처리 (가독성 개선) */
.pc-name{font-size:14px;font-weight:600;color:var(--t1);letter-spacing:-0.1px;line-height:1.4;margin-bottom:4px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; white-space:normal;}
.bdg{padding:3px 8px;border-radius:4px;font-size:11px;font-weight:500;border:1px solid;font-family:var(--f); white-space:nowrap;}

.det-shell{display:flex;flex-direction:column;height:100%}
.dscr{flex:1;overflow-y:auto;display:flex;flex-direction:column}
.det-prod-hero{display:flex;align-items:center;gap:18px;padding:20px;background:var(--bg);border-bottom:1px solid var(--line)}
.det-info{padding:18px 20px 20px;background:var(--w);border-bottom:1px solid var(--line)}
.det-brand{font-size:11px;font-weight:600;color:var(--g2);letter-spacing:1px;text-transform:uppercase;margin-bottom:6px;font-family:var(--fn)}
.divider{height:8px;background:var(--bg);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.ai-box{padding:20px;background:var(--w);border-bottom:1px solid var(--line)}

.clash-block{background:var(--red-bg);border-bottom:1px solid var(--red-bd); border-radius: 10px; margin: 20px 20px 0; overflow: hidden;}
.clash-inner{padding:18px 20px}
.clash-hd{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:var(--red);margin-bottom:10px}
.clash-body{font-size:12px;color:#6A1818;line-height:1.65;margin-bottom:12px}
.clash-tip{background:var(--w);border-radius:8px;padding:12px 14px;border:1px solid var(--red-bd);font-size:12px;color:var(--t2);line-height:1.6;}

.alt-section{padding:18px 20px 24px;background:var(--amb-bg);border-top:1px solid var(--amb-bd)}
.alt-lbl{font-size:13px;font-weight:700;color:var(--amb);margin-bottom:6px;display:flex;align-items:center;gap:6px}
.alt-sub{font-size:12px;color:var(--t2);margin-bottom:14px;line-height:1.5}
.alt-card{display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--w);border-radius:10px;border:1px solid var(--amb-bd);cursor:pointer;margin-bottom:8px}

.ing-sec{padding:20px;background:var(--w)}
.ing-row{display:flex;align-items:flex-start;gap:12px;padding:14px;border-radius:8px;border:1px solid var(--line);margin-bottom:8px;background:var(--bg)}
.ing-dot{width:6px;height:6px;border-radius:50%;margin-top:5px;flex-shrink:0}
.ing-ko{font-size:13px;font-weight:600;color:var(--t1);}
.save-bar{position:sticky;bottom:0;background:var(--w);border-top:1px solid var(--line);padding:14px 20px 24px}
.save-btn{width:100%;padding:16px;background:var(--g1);color:#fff;border:none;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;}
.save-btn:disabled{background:var(--bg2);color:var(--t4);cursor:not-allowed}

.safe-bar{display:flex;align-items:center;gap:12px;padding:16px;background:var(--g4);border:1px solid var(--g5);border-radius:10px;margin-bottom:12px}
.p-card{display:flex;align-items:flex-start;gap:14px;background:var(--w);border:1px solid var(--line);border-radius:10px;padding:14px 16px;margin-bottom:10px}
.p-thumb{width:56px;height:56px;border-radius:8px;flex-shrink:0;overflow:hidden}
.rm{background:none;border:none;cursor:pointer;color:var(--t4);padding:6px;border-radius:50%;display:flex;align-items:center;margin-left:auto}

/* ★ 제품명 2줄 말줄임 공통 클래스 */
.truncate-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; white-space: normal; }

.my-section{padding:0 20px}
.my-sec-title{font-size:14px;font-weight:700;color:var(--t1);margin:24px 0 12px;letter-spacing:-0.1px}
.my-card{border:1px solid var(--line);border-radius:12px;overflow:hidden;margin-bottom:20px;background:var(--w)}
.my-row{display:flex;align-items:flex-start;padding:16px;border-bottom:1px solid var(--line)}

.empty{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px 20px;text-align:center}
.empty-t{font-size:15px;font-weight:600;color:var(--t2);margin-bottom:6px}
.empty-d{font-size:13px;color:var(--t3);line-height:1.65}

.nav{height:64px;background:var(--w);border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-around;flex-shrink:0}
.nb{background:none;border:none;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 20px;font-family:var(--f);position:relative}
.nl{font-size:10px;font-weight:500;color:var(--t4);letter-spacing:0}
.nb.on .nl{color:var(--g1);font-weight:700}
.nb.on::after{content:'';position:absolute;bottom:-10px;left:50%;transform:translateX(-50%);width:20px;height:2px;background:var(--g1);border-radius:1px}
.ni{position:relative}
.nbadge{position:absolute;top:-4px;right:-8px;background:var(--red);color:#fff;font-size:9px;font-weight:700;width:16px;height:16px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:var(--fn)}

@media (max-width: 360px) {
  .sh-wrap, .plist, .dhero, .det-info, .ai-box, .clash-inner, .alt-section, .ing-sec, .save-bar, .my-section, .safe-bar, .p-card { padding-left: 14px; padding-right: 14px; }
  .pc-name, .dname, .alt-lbl { font-size: 13px; }
  .p-thumb, .alt-thumb { width: 48px; height: 48px; }
  .pc-thumb { width: 64px; height: 64px; }
}
`;

export default function SkinMatchApp() {
  const [screen, setScreen] = useState("splash");
  const [profile, setProfile] = useState({ skinType: "", concerns: [] });
  const [shelf, setShelf] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(null);
  const [aiText, setAiText] = useState("");
  const [aiLoad, setAiLoad] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (screen === "splash") {
      const t = setTimeout(() => setScreen("login"), 2200);
      return () => clearTimeout(t);
    }
  }, [screen]);

  async function genSummary(p, prof) {
    setAiLoad(true);
    setAiText("");
    try {
      const ings = p.ingredient_ids.map((id) => getIng(id)?.ko_name).join(", ");
      const cons = prof.concerns.map((id) => getCon(id)?.name).join(", ");
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 300,
          messages: [
            {
              role: "user",
              content: `화장품 성분 전문가로서 분석해주세요.\n제품: ${p.brand_name} ${p.product_name}\n성분: ${ings}\n피부타입: ${prof.skinType} / 고민: ${cons}\n\n"•"로 시작하는 3줄로만 작성:\n1줄: 핵심 효능  2줄: 이 고민에 도움이 되는 이유  3줄: 사용 시 주의사항`,
            },
          ],
        }),
      });
      const d = await r.json();
      setAiText(d.content?.find((c) => c.type === "text")?.text || "");
    } catch {
      setAiText(
        "• 이 제품의 핵심 성분이 피부 고민 개선에 효과적으로 작용합니다.\n• 피부 타입에 맞는 성분 구성으로 꾸준히 사용 시 개선 효과를 기대할 수 있습니다.\n• 소량부터 시작해 피부 반응을 먼저 확인해 보세요."
      );
    }
    setAiLoad(false);
  }

  function openDetail(p) {
    setSelected(p);
    setScreen("detail");
    genSummary(p, profile);
  }

  const q = search.toLowerCase().trim();
  const visibleProducts = DB.PRODUCTS.filter((p) => !p.is_safe_alternative);
  const filtered = visibleProducts
    .filter((p) => {
      if (q) {
        const nm =
          p.product_name.toLowerCase().includes(q) ||
          p.brand_name.toLowerCase().includes(q);
        const ig = p.ingredient_ids.some((id) => {
          const g = getIng(id);
          return (
            g &&
            (g.ko_name.toLowerCase().includes(q) ||
              g.efficacy_tags.some((t) => t.includes(q)))
          );
        });
        if (!nm && !ig) return false;
      }
      if (filter && !p.concern_ids.includes(filter)) return false;
      return true;
    })
    .sort((a, b) => scoreProduct(b, profile) - scoreProduct(a, profile));

  const topId = !q && filtered.length > 0 ? filtered[0].product_id : null;
  const clashes = detectClashes(shelf);

  const savedIngredients = [...new Set(shelf.flatMap((p) => p.ingredient_ids))]
    .map((id) => getIng(id)?.ko_name)
    .filter(Boolean)
    .slice(0, 6);

  // ── SPLASH ──
  function SplashScreen() {
    return (
      <div className="splash">
        <SkinMatchLogo size={72} showWordmark theme="dark" />
        <div className="splash-sub">AI 성분 큐레이션</div>
        <div className="splash-dots">
          <div className="splash-dot" />
          <div className="splash-dot" />
          <div className="splash-dot" />
        </div>
      </div>
    );
  }

  // ── LOGIN ──
  function LoginScreen() {
    return (
      <div className="login">
        <div className="login-hero">
          <SkinMatchLogo size={64} showWordmark theme="dark" />
          <div className="login-tagline">
            내 피부에 딱 맞는 성분과 제품,
            <br />
            AI가 스마트하게 분석해드려요
          </div>
        </div>
        <div className="login-body">
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: "var(--t1)",
              textAlign: "center",
              marginBottom: 8,
            }}
          >
            로그인 / 회원가입
          </div>
          <div
            style={{
              fontSize: 12,
              color: "var(--t3)",
              textAlign: "center",
              marginBottom: 28,
            }}
          >
            SNS 계정으로 간편하게 시작하세요
          </div>
          <button
            className="social-btn kakao"
            onClick={() => setScreen("onboarding")}
          >
            <KakaoIcon /> 카카오로 계속하기
          </button>
          <button
            className="social-btn naver"
            onClick={() => setScreen("onboarding")}
          >
            <NaverIcon /> 네이버로 계속하기
          </button>
          <button
            className="social-btn google"
            onClick={() => setScreen("onboarding")}
          >
            <GoogleIcon /> Google로 계속하기
          </button>
          <button
            className="guest-btn"
            style={{ marginTop: 20 }}
            onClick={() => setScreen("onboarding")}
          >
            로그인 없이 둘러보기
          </button>
        </div>
      </div>
    );
  }

  // ── ONBOARDING ──
  function Onboarding() {
    const [tt, setTt] = useState("");
    const [tc, setTc] = useState([]);
    const ready = tt && tc.length > 0;
    return (
      <div className="ob">
        <div className="ob-hero">
          <div className="ob-eyebrow">AI SKINCARE CURATION</div>
          <div className="ob-title">
            내 피부에 맞는
            <br />
            성분과 제품을 smarter하게
          </div>
          <div className="ob-sub">
            피부 타입과 고민을 알려주시면
            <br />
            AI가 맞춤 성분·제품을 분석합니다
          </div>
        </div>
        <div className="ob-body">
          <div className="sec-lbl" style={{ marginTop: 8 }}>
            나의 피부 타입
          </div>
          <div className="skin-grid">
            {["건성", "지성", "복합성", "민감성"].map((t) => (
              <button
                key={t}
                className={`skin-btn${tt === t ? " on" : ""}`}
                onClick={() => setTt(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="sec-lbl" style={{ marginTop: 8 }}>
            요즘 신경 쓰이는 것들
          </div>
          <div className="chips">
            {DB.SKIN_CONCERNS.map((c) => (
              <button
                key={c.id}
                className={`chip${tc.includes(c.id) ? " on" : ""}`}
                onClick={() =>
                  setTc((p) =>
                    p.includes(c.id)
                      ? p.filter((x) => x !== c.id)
                      : [...p, c.id]
                  )
                }
              >
                {c.name}
              </button>
            ))}
          </div>
          <button
            className="cta"
            disabled={!ready}
            onClick={() => {
              setProfile({ skinType: tt, concerns: tc });
              setScreen("search");
            }}
          >
            <Sparkles size={16} />{" "}
            {ready ? "분석 시작하기" : "피부 타입과 고민을 선택해주세요"}
          </button>
          <button
            className="guest-btn"
            style={{ marginTop: 14, border: "none", background: "transparent" }}
            onClick={() => {
              setProfile({ skinType: "미설정", concerns: [] });
              setScreen("search");
            }}
          >
            건너뛰고 바로 둘러보기
          </button>
        </div>
      </div>
    );
  }

  // ── SEARCH ──
  function SearchScreen() {
    return (
      <>
        <div className="tb">
          <div style={{ flex: 1 }}>
            <SkinMatchLogo size={32} showWordmark theme="light" />
          </div>
        </div>
        <div className="scr">
          <div className="sh-wrap">
            <div className="sh-title">
              <em>
                {profile.skinType === "미설정" ? "나의" : profile.skinType} 피부
              </em>
              를 위한
              <br />
              맞춤 제품 추천
            </div>
            <div className="si-wrap">
              <Search className="si-ico" size={16} />
              <input
                ref={inputRef}
                className="si"
                placeholder="성분명, 효능, 브랜드, 제품명 검색"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoComplete="off"
              />
              {search && (
                <button
                  className="si-x"
                  onClick={() => {
                    setSearch("");
                    inputRef.current?.focus();
                  }}
                >
                  <X size={12} />
                </button>
              )}
            </div>
            <div style={{ height: 16 }} />
          </div>
          <div className="fbar">
            <button
              className={`fc${!filter ? " on" : ""}`}
              onClick={() => setFilter(null)}
            >
              전체
            </button>
            {profile.concerns.map((cid) => {
              const c = getCon(cid);
              if (!c) return null;
              const on = filter === cid;
              return (
                <button
                  key={cid}
                  className={`fc${on ? " on" : ""}`}
                  onClick={() => setFilter(on ? null : cid)}
                >
                  {c.name}
                  {on && (
                    <span className="fc-x">
                      <X size={10} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="plist">
            <div className="list-lbl">
              {filtered.length}개 제품 · 피부 적합도순
            </div>
            {filtered.length === 0 ? (
              <div className="empty">
                <div className="empty-t">검색 결과 없음</div>
                <div className="empty-d">다른 키워드로 검색해보세요</div>
              </div>
            ) : (
              filtered.map((p) => {
                const bdg = getBadge(p.suitability[profile.skinType]);
                const saved = shelf.some((s) => s.product_id === p.product_id);
                const isTop = p.product_id === topId;
                const card = (
                  <div
                    key={p.product_id}
                    className={`pc${isTop ? " top" : ""}`}
                    onClick={() => openDetail(p)}
                  >
                    <div className="pc-thumb">
                      <ProductIllustration productId={p.product_id} size={72} />
                    </div>
                    <div className="pc-info">
                      <div className="pc-brand">{p.brand_name}</div>
                      <div className="pc-name">{p.product_name}</div>
                      <div
                        style={{
                          display: "flex",
                          gap: 6,
                          flexWrap: "wrap",
                          marginBottom: 8,
                        }}
                      >
                        <span
                          className="bdg"
                          style={{
                            color: bdg.fg,
                            background: bdg.bg,
                            borderColor: bdg.bd,
                          }}
                        >
                          {bdg.label}
                        </span>
                        <span
                          className="bdg"
                          style={{
                            color: "var(--t3)",
                            background: "var(--bg)",
                            borderColor: "var(--line2)",
                          }}
                        >
                          {p.tag}
                        </span>
                        {saved && (
                          <span
                            className="bdg"
                            style={{
                              color: "var(--g1)",
                              background: "var(--g4)",
                              borderColor: "var(--g5)",
                            }}
                          >
                            보유
                          </span>
                        )}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                          marginTop: "auto",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--fn)",
                            fontSize: 11,
                            fontWeight: 600,
                            color: "#7A6000",
                            flexShrink: 0,
                          }}
                        >
                          ★ {p.rating}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--fn)",
                            fontSize: 11,
                            color: "var(--t3)",
                            flexShrink: 0,
                          }}
                        >
                          ({p.review_count.toLocaleString()})
                        </span>
                        {/* ★ 가격 볼드 제거, 폰트 사이즈/컬러 수정 */}
                        <span
                          style={{
                            fontFamily: "var(--fn)",
                            fontSize: 12,
                            fontWeight: 500,
                            color: "var(--t2)",
                            marginLeft: "auto",
                            flexShrink: 0,
                          }}
                        >
                          ₩{p.price}
                        </span>
                      </div>
                    </div>
                  </div>
                );
                if (isTop)
                  return (
                    <div key={p.product_id} className="tp-wrap">
                      <div
                        className="tp-banner"
                        style={{ padding: "10px 14px" }}
                      >
                        <div
                          className="tp-dot"
                          style={{ width: 6, height: 6 }}
                        />
                        <Sparkles size={13} />
                        스킨매치 — AI 추천
                      </div>
                      {card}
                    </div>
                  );
                return card;
              })
            )}
          </div>
        </div>
      </>
    );
  }

  // ── DETAIL ──
  function DetailScreen() {
    if (!selected) return null;
    const p = selected;
    const saved = shelf.some((s) => s.product_id === p.product_id);
    const bdg = getBadge(p.suitability[profile.skinType]);
    const preview = saved ? shelf : [...shelf, p];
    const pClash = detectClashes(preview).filter(
      (c) =>
        p.ingredient_ids.includes(c.ingredient_a_id) ||
        p.ingredient_ids.includes(c.ingredient_b_id)
    );

    const allAlternatives = pClash.flatMap((clash) =>
      findAlternatives(clash, shelf, p, profile.skinType)
    );
    const uniqueAlts = [];
    const seenAlt = new Set();
    allAlternatives.forEach((a) => {
      if (!seenAlt.has(a.product.product_id)) {
        seenAlt.add(a.product.product_id);
        uniqueAlts.push(a);
      }
    });

    return (
      <div className="det-shell">
        <div className="tb">
          <button className="tb-back" onClick={() => setScreen("search")}>
            <ChevronLeft size={24} />
          </button>
          <div className="tb-title" style={{ fontSize: 16 }}>
            제품 상세
          </div>
          <span
            className="bdg"
            style={{
              color: bdg.fg,
              background: bdg.bg,
              borderColor: bdg.bd,
              padding: "5px 10px",
              fontSize: 11,
              fontWeight: 600,
            }}
          >
            {bdg.label}
          </span>
        </div>
        <div className="dscr">
          <div className="dbody">
            <div className="det-prod-hero">
              <ProductIllustration productId={p.product_id} size={110} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="det-brand">{p.brand_name}</div>
                <div
                  className="det-name"
                  style={{
                    fontSize: 18,
                    marginBottom: 10,
                    lineHeight: 1.4,
                    wordBreak: "keep-all",
                  }}
                >
                  {p.product_name}
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {p.concern_ids.map((cid) => {
                    const c = getCon(cid);
                    return c ? (
                      <span
                        key={cid}
                        className="bdg"
                        style={{
                          color: "var(--t2)",
                          background: "var(--bg)",
                          borderColor: "var(--line2)",
                        }}
                      >
                        {c.name}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            </div>

            <div className="det-info">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--fn)",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#7A6000",
                    flexShrink: 0,
                  }}
                >
                  ★ {p.rating}
                </span>
                <span
                  style={{
                    fontFamily: "var(--fn)",
                    fontSize: 12,
                    color: "var(--t3)",
                    flexShrink: 0,
                  }}
                >
                  리뷰 {p.review_count.toLocaleString()}개
                </span>
                {/* ★ 가격 볼드 제거, 폰트 사이즈/컬러 수정 */}
                <span
                  style={{
                    fontFamily: "var(--fn)",
                    fontSize: 14,
                    fontWeight: 600,
                    color: "var(--t2)",
                    marginLeft: "auto",
                    flexShrink: 0,
                  }}
                >
                  ₩{p.price}
                </span>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <span
                  className="bdg"
                  style={{
                    color: bdg.fg,
                    background: bdg.bg,
                    borderColor: bdg.bd,
                  }}
                >
                  {bdg.label}
                </span>
                <span
                  className="bdg"
                  style={{
                    color: "var(--t3)",
                    background: "var(--bg)",
                    borderColor: "var(--line2)",
                  }}
                >
                  {p.category}
                </span>
                <span
                  className="bdg"
                  style={{
                    color: "var(--t3)",
                    background: "var(--bg)",
                    borderColor: "var(--line2)",
                  }}
                >
                  {p.tag}
                </span>
              </div>
            </div>

            <div className="divider" />

            {shelf.length > 0 && pClash.length > 0 ? (
              <div className="clash-block">
                {pClash.map((cl, i) => (
                  <div
                    key={i}
                    className="clash-inner"
                    style={{
                      borderBottom:
                        i < pClash.length - 1
                          ? "1px solid var(--red-bd)"
                          : "none",
                    }}
                  >
                    <div className="clash-hd">
                      <AlertTriangle size={15} /> 성분 충돌 주의
                    </div>
                    <div className="clash-body">
                      <strong>{cl.ingA?.ko_name}</strong>(
                      {cl.productsA.map((x) => x.product_name).join(", ")}) +{" "}
                      <strong>{cl.ingB?.ko_name}</strong>(
                      {cl.productsB.map((x) => x.product_name).join(", ")})
                      <br />
                      {cl.clash_reason}
                    </div>
                    <div className="clash-tip">💡 {cl.solution}</div>
                  </div>
                ))}
                {uniqueAlts.length > 0 && (
                  <div className="alt-section">
                    <div className="alt-lbl">
                      <RefreshCw size={14} /> 함께 써도 안전한 대체 제품 추천
                    </div>
                    <div className="alt-sub">
                      기존 제품과 충돌 없이 동일한 효능을 낼 수 있는 제품이에요.
                    </div>
                    {uniqueAlts.map(({ product: alt, reason }) => {
                      const altBdg = getBadge(
                        alt.suitability[profile.skinType]
                      );
                      return (
                        <div
                          key={alt.product_id}
                          className="alt-card"
                          onClick={() => openDetail(alt)}
                        >
                          <div className="alt-thumb">
                            <ProductIllustration
                              productId={alt.product_id}
                              size={56}
                            />
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div className="pc-brand">{alt.brand_name}</div>
                            {/* ★ 제품명 2줄 말줄임표 처리 및 가격 스타일 변경 */}
                            <div
                              className="truncate-2"
                              style={{
                                fontSize: 14,
                                fontWeight: 600,
                                color: "var(--t1)",
                                marginBottom: 6,
                              }}
                            >
                              {alt.product_name}
                            </div>
                            <div
                              style={{
                                display: "flex",
                                gap: 6,
                                flexWrap: "wrap",
                              }}
                            >
                              <span
                                className="bdg"
                                style={{
                                  color: altBdg.fg,
                                  background: altBdg.bg,
                                  borderColor: altBdg.bd,
                                }}
                              >
                                {altBdg.label}
                              </span>
                              <span
                                className="bdg"
                                style={{
                                  color: "var(--t3)",
                                  background: "var(--bg)",
                                  borderColor: "var(--line2)",
                                }}
                              >
                                {alt.tag}
                              </span>
                            </div>
                            <div
                              style={{
                                fontSize: 11,
                                color: "var(--amb)",
                                fontWeight: 600,
                                marginTop: 8,
                              }}
                            >
                              {reason}
                            </div>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-end",
                              marginLeft: 8,
                              flexShrink: 0,
                            }}
                          >
                            <div
                              style={{
                                fontSize: 12,
                                fontWeight: 500,
                                color: "var(--t2)",
                                marginBottom: 8,
                              }}
                            >
                              ₩{alt.price}
                            </div>
                            <ArrowRight size={16} className="alt-arrow" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div
                className="alt-section"
                style={{
                  background: "var(--w)",
                  borderTop: "none",
                  padding: "20px 20px 28px",
                }}
              >
                <div className="alt-lbl" style={{ color: "var(--g1)" }}>
                  <Sparkles size={14} /> 비슷한 피부 고민을 위한 추천 상품
                </div>
                <div className="alt-sub" style={{ marginBottom: 14 }}>
                  이 제품과 함께 많이 찾는 안전한 제품들이에요.
                </div>
                {DB.PRODUCTS.filter(
                  (rp) =>
                    rp.product_id !== p.product_id &&
                    rp.concern_ids.some((c) => p.concern_ids.includes(c))
                )
                  .slice(0, 2)
                  .map((rp) => {
                    const rpBdg = getBadge(rp.suitability[profile.skinType]);
                    return (
                      <div
                        key={rp.product_id}
                        className="alt-card"
                        onClick={() => openDetail(rp)}
                        style={{ borderColor: "var(--line)" }}
                      >
                        <div className="alt-thumb">
                          <ProductIllustration
                            productId={rp.product_id}
                            size={56}
                          />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div className="pc-brand">{rp.brand_name}</div>
                          {/* ★ 제품명 2줄 말줄임표 처리 */}
                          <div
                            className="truncate-2"
                            style={{
                              fontSize: 14,
                              fontWeight: 600,
                              color: "var(--t1)",
                              marginBottom: 6,
                            }}
                          >
                            {rp.product_name}
                          </div>
                          <div
                            style={{
                              display: "flex",
                              gap: 6,
                              flexWrap: "wrap",
                            }}
                          >
                            <span
                              className="bdg"
                              style={{
                                color: rpBdg.fg,
                                background: rpBdg.bg,
                                borderColor: rpBdg.bd,
                              }}
                            >
                              {rpBdg.label}
                            </span>
                            <span
                              className="bdg"
                              style={{
                                color: "var(--t3)",
                                background: "var(--bg)",
                                borderColor: "var(--line2)",
                              }}
                            >
                              {rp.tag}
                            </span>
                          </div>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-end",
                            marginLeft: 8,
                            flexShrink: 0,
                          }}
                        >
                          <div
                            style={{
                              fontSize: 12,
                              fontWeight: 500,
                              color: "var(--t2)",
                              marginBottom: 8,
                            }}
                          >
                            ₩{rp.price}
                          </div>
                          <ArrowRight size={16} className="alt-arrow" />
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}

            <div className="divider" />

            <div className="ai-box">
              <div className="ai-hd">
                <Sparkles size={15} /> AI 맞춤 분석
              </div>
              {aiLoad ? (
                <div style={{ fontSize: 12, color: "var(--t3)" }}>
                  분석 중입니다...
                </div>
              ) : (
                <div className="ai-body">
                  {aiText
                    .split("\n")
                    .filter(Boolean)
                    .map((l, i) => (
                      <div key={i} style={{ marginBottom: i < 2 ? 8 : 0 }}>
                        {l}
                      </div>
                    ))}
                </div>
              )}
            </div>

            <div className="divider" />

            <div className="ing-sec">
              <div className="sec-lbl" style={{ marginBottom: 14 }}>
                핵심 성분
              </div>
              {p.ingredient_ids.map((id) => {
                const ing = getIng(id);
                if (!ing) return null;
                const suit = DB.INGREDIENT_SUITABILITY.find(
                  (s) =>
                    s.ingredient_id === id &&
                    profile.concerns.includes(s.concern_id)
                );
                const dc =
                  suit?.grade === "권장"
                    ? "var(--g2)"
                    : suit?.grade === "주의"
                    ? "var(--amb)"
                    : "var(--t4)";
                return (
                  <div key={id} className="ing-row">
                    <div className="ing-dot" style={{ background: dc }} />
                    <div style={{ flex: 1 }}>
                      <div className="ing-ko">{ing.ko_name}</div>
                      <div
                        style={{
                          fontFamily: "var(--fn)",
                          fontSize: 11,
                          color: "var(--t3)",
                          marginBottom: 6,
                        }}
                      >
                        {ing.en_name}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          gap: 6,
                          flexWrap: "wrap",
                          marginBottom: 6,
                        }}
                      >
                        {ing.efficacy_tags.map((t) => (
                          <span key={t} className="etag">
                            {t}
                          </span>
                        ))}
                        {suit && (
                          <span
                            className="bdg"
                            style={{
                              fontSize: 11,
                              color:
                                suit.grade === "권장"
                                  ? "var(--g1)"
                                  : suit.grade === "주의"
                                  ? "var(--amb)"
                                  : "var(--red)",
                              background:
                                suit.grade === "권장"
                                  ? "var(--g4)"
                                  : suit.grade === "주의"
                                  ? "var(--amb-bg)"
                                  : "var(--red-bg)",
                              borderColor:
                                suit.grade === "권장"
                                  ? "var(--g5)"
                                  : suit.grade === "주의"
                                  ? "var(--amb-bd)"
                                  : "var(--red-bd)",
                            }}
                          >
                            내 고민 {suit.grade}
                          </span>
                        )}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: "var(--t3)",
                          lineHeight: 1.6,
                        }}
                      >
                        {ing.description}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="save-bar">
            <button
              className="save-btn"
              disabled={saved}
              onClick={() => {
                if (!saved) setShelf([...shelf, p]);
                setScreen("pouch");
              }}
            >
              <ShoppingBag size={18} />{" "}
              {saved ? "이미 파우치에 있어요" : "내 파우치에 담기"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── POUCH ──
  function PouchScreen() {
    const allPouchAlternatives = clashes.flatMap((clash) =>
      findAlternatives(clash, shelf, null, profile.skinType)
    );
    const uniquePouchAlts = [];
    const seenPouchAlt = new Set();
    allPouchAlternatives.forEach((a) => {
      if (!seenPouchAlt.has(a.product.product_id)) {
        seenPouchAlt.add(a.product.product_id);
        uniquePouchAlts.push(a);
      }
    });

    return (
      <>
        <div className="tb">
          <div className="tb-title" style={{ fontSize: 16 }}>
            내 파우치
          </div>
          <span
            style={{
              fontFamily: "var(--fn)",
              fontSize: 13,
              color: "var(--t3)",
              fontWeight: 600,
            }}
          >
            {shelf.length}개 제품
          </span>
        </div>
        <div className="scr">
          <div style={{ padding: "20px 20px 100px" }}>
            {shelf.length > 1 && clashes.length > 0 ? (
              <div
                className="clash-block"
                style={{ marginTop: 0, marginBottom: 20 }}
              >
                {clashes.map((cl, i) => (
                  <div
                    key={i}
                    className="clash-inner"
                    style={{
                      borderBottom:
                        i < clashes.length - 1
                          ? "1px solid var(--red-bd)"
                          : "none",
                    }}
                  >
                    <div className="clash-hd">
                      <AlertTriangle size={15} /> 성분 충돌 감지
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: "#6A1818",
                        marginBottom: 8,
                      }}
                    >
                      <strong>{cl.ingA?.ko_name}</strong> (
                      {cl.productsA.map((x) => x.product_name).join(", ")}) ×{" "}
                      <strong>{cl.ingB?.ko_name}</strong> (
                      {cl.productsB.map((x) => x.product_name).join(", ")})
                    </div>
                    <div className="clash-body">{cl.clash_reason}</div>
                    <div className="clash-tip">💡 {cl.solution}</div>
                  </div>
                ))}

                {uniquePouchAlts.length > 0 && (
                  <div className="alt-section">
                    <div className="alt-lbl">
                      <RefreshCw size={14} /> 함께 써도 안전한 대체 제품 추천
                    </div>
                    <div className="alt-sub">
                      파우치 내 제품과 충돌 없이 동일한 효능을 낼 수 있는
                      제품이에요.
                    </div>
                    {uniquePouchAlts.map(({ product: alt, reason }) => {
                      const altBdg = getBadge(
                        alt.suitability[profile.skinType]
                      );
                      return (
                        <div
                          key={alt.product_id}
                          className="alt-card"
                          onClick={() => openDetail(alt)}
                        >
                          <div className="alt-thumb">
                            <ProductIllustration
                              productId={alt.product_id}
                              size={56}
                            />
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div className="pc-brand">{alt.brand_name}</div>
                            {/* ★ 제품명 2줄 말줄임표 처리 및 가격 위치 조정 */}
                            <div
                              className="truncate-2"
                              style={{
                                fontSize: 14,
                                fontWeight: 600,
                                color: "var(--t1)",
                                marginBottom: 6,
                              }}
                            >
                              {alt.product_name}
                            </div>
                            <div
                              style={{
                                display: "flex",
                                gap: 6,
                                flexWrap: "wrap",
                              }}
                            >
                              <span
                                className="bdg"
                                style={{
                                  color: altBdg.fg,
                                  background: altBdg.bg,
                                  borderColor: altBdg.bd,
                                }}
                              >
                                {altBdg.label}
                              </span>
                              <span
                                className="bdg"
                                style={{
                                  color: "var(--t3)",
                                  background: "var(--bg)",
                                  borderColor: "var(--line2)",
                                }}
                              >
                                {alt.tag}
                              </span>
                            </div>
                            <div
                              style={{
                                fontSize: 11,
                                color: "var(--amb)",
                                fontWeight: 600,
                                marginTop: 8,
                              }}
                            >
                              {reason}
                            </div>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-end",
                              marginLeft: 8,
                              flexShrink: 0,
                            }}
                          >
                            <div
                              style={{
                                fontSize: 12,
                                fontWeight: 500,
                                color: "var(--t2)",
                                marginBottom: 8,
                              }}
                            >
                              ₩{alt.price}
                            </div>
                            <ArrowRight size={16} className="alt-arrow" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              shelf.length > 0 && (
                <div className="safe-bar">
                  <CheckCircle size={20} color="var(--g1)" />
                  <div>
                    <h4 style={{ fontSize: 14 }}>성분 궁합 이상 없음</h4>
                    <p style={{ fontSize: 12, marginTop: 2 }}>
                      파우치 제품을 안전하게 함께 사용할 수 있어요
                    </p>
                  </div>
                </div>
              )
            )}
            {shelf.length === 0 ? (
              <div className="empty">
                <div className="empty-t" style={{ fontSize: 16 }}>
                  파우치가 비어있어요
                </div>
                <div className="empty-d" style={{ fontSize: 14 }}>
                  제품을 담으면 성분 궁합을 자동으로 스캔해드려요
                </div>
              </div>
            ) : (
              <>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "var(--t3)",
                    marginBottom: 10,
                    letterSpacing: 1.5,
                  }}
                >
                  보유 제품
                </div>
                {shelf.map((p) => {
                  const bdg = getBadge(p.suitability[profile.skinType]);
                  const altBadgeText = getAlternativeBadgeText(p, shelf);
                  return (
                    <div
                      key={p.product_id}
                      className="p-card"
                      style={{ alignItems: "flex-start" }}
                    >
                      <div className="p-thumb">
                        <ProductIllustration
                          productId={p.product_id}
                          size={56}
                        />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="pc-brand">{p.brand_name}</div>
                        {/* ★ 보유 제품 텍스트 2줄 처리 및 가격 스타일 변경 */}
                        <div
                          className="truncate-2"
                          style={{
                            fontSize: 14,
                            fontWeight: 600,
                            color: "var(--t1)",
                            marginBottom: 6,
                          }}
                        >
                          {p.product_name}
                        </div>
                        <div
                          style={{
                            display: "flex",
                            gap: 6,
                            alignItems: "center",
                            flexWrap: "wrap",
                          }}
                        >
                          <span
                            className="bdg"
                            style={{
                              color: bdg.fg,
                              background: bdg.bg,
                              borderColor: bdg.bd,
                            }}
                          >
                            {bdg.label}
                          </span>
                          {altBadgeText && (
                            <span
                              className="bdg"
                              style={{
                                color: "var(--amb)",
                                background: "var(--amb-bg)",
                                borderColor: "var(--amb-bd)",
                              }}
                            >
                              {altBadgeText}
                            </span>
                          )}
                        </div>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "flex-end",
                          marginLeft: 8,
                          flexShrink: 0,
                        }}
                      >
                        <button
                          className="rm"
                          style={{ padding: 0, marginBottom: 8 }}
                          onClick={() =>
                            setShelf(
                              shelf.filter((s) => s.product_id !== p.product_id)
                            )
                          }
                        >
                          <X size={18} />
                        </button>
                        <div
                          style={{
                            fontSize: 12,
                            fontWeight: 500,
                            color: "var(--t2)",
                          }}
                        >
                          ₩{p.price}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </div>
      </>
    );
  }

  // ── MY ──
  function MyScreen() {
    const cons = profile.concerns.map((id) => getCon(id)).filter(Boolean);
    return (
      <>
        <div className="tb">
          <div className="tb-title" style={{ fontSize: 16 }}>
            My
          </div>
          <div
            className="tb-actions"
            style={{ display: "flex", gap: 14, alignItems: "center" }}
          >
            <button
              style={{
                background: "none",
                border: "none",
                fontSize: 13,
                color: "var(--g2)",
                fontWeight: 600,
                cursor: "pointer",
              }}
              onClick={() => setScreen("onboarding")}
            >
              프로필 수정
            </button>
          </div>
        </div>
        <div className="scr">
          <div className="my-section">
            <div className="my-sec-title">나의 피부 프로필</div>
            <div className="my-card">
              <div className="my-row">
                <div className="my-row-lbl">피부 타입</div>
                <div className="my-row-val" style={{ fontSize: 13 }}>
                  {profile.skinType === "미설정" || !profile.skinType ? (
                    <span style={{ color: "var(--t4)" }}>설정되지 않음</span>
                  ) : (
                    profile.skinType
                  )}
                </div>
              </div>
              <div className="my-row">
                <div className="my-row-lbl">관심 고민</div>
                <div className="my-con-chips">
                  {cons.length > 0 ? (
                    cons.map((c) => (
                      <span
                        key={c.id}
                        className="my-chip"
                        style={{ fontSize: 11, padding: "4px 10px" }}
                      >
                        {c.name}
                      </span>
                    ))
                  ) : (
                    <span style={{ color: "var(--t4)", fontSize: 12 }}>
                      설정되지 않음
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="my-sec-title">저장한 성분</div>
            <div className="my-card">
              {savedIngredients.length > 0 ? (
                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    flexWrap: "wrap",
                    padding: "16px",
                  }}
                >
                  {savedIngredients.map((s, i) => (
                    <span
                      key={i}
                      className="bdg"
                      style={{
                        borderColor: "var(--line2)",
                        color: "var(--t2)",
                        background: "var(--bg)",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              ) : (
                <div
                  style={{ padding: "16px", fontSize: 12, color: "var(--t4)" }}
                >
                  파우치에 제품을 담으면 성분이 자동으로 저장돼요
                </div>
              )}
            </div>

            <div className="my-sec-title">저장한 제품</div>
            <div className="my-card">
              {shelf.length === 0 ? (
                <div
                  style={{ padding: "16px", fontSize: 12, color: "var(--t4)" }}
                >
                  저장된 제품이 없어요
                </div>
              ) : (
                shelf.map((p) => (
                  <div
                    key={p.product_id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      padding: "16px",
                      borderBottom: "1px solid var(--line)",
                    }}
                  >
                    <ProductIllustration productId={p.product_id} size={52} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        className="truncate-2"
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: "var(--t1)",
                        }}
                      >
                        {p.product_name}
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--fn)",
                          fontSize: 10,
                          color: "var(--t3)",
                          marginTop: 4,
                          letterSpacing: "0",
                        }}
                      >
                        {p.category}
                      </div>
                    </div>
                    <button
                      style={{
                        fontSize: 12,
                        color: "var(--t3)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontFamily: "var(--f)",
                      }}
                      onClick={() =>
                        setShelf(
                          shelf.filter((s) => s.product_id !== p.product_id)
                        )
                      }
                    >
                      편집
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="my-sec-title">설정</div>
            <div className="my-card">
              <div className="setting-item">
                <span className="setting-lbl" style={{ fontSize: 13 }}>
                  알림 받기
                </span>
                <button className="toggle">
                  <div className="toggle-knob" />
                </button>
              </div>
            </div>
          </div>
          <div style={{ height: 40 }} />
        </div>
      </>
    );
  }

  const noNav =
    screen === "onboarding" || screen === "splash" || screen === "login";

  return (
    <>
      <style>{CSS}</style>
      <div
        style={{
          minHeight: "100svh",
          background: "#D5D9D0",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div className="app" style={{ position: "relative" }}>
          {screen === "splash" && <SplashScreen />}
          {screen === "login" && (
            <div className="scr">
              <LoginScreen />
            </div>
          )}
          {screen === "onboarding" && (
            <div className="scr">
              <Onboarding />
            </div>
          )}
          {screen === "search" && (
            <>
              <div style={{ display: "contents" }}>
                <SearchScreen />
              </div>
            </>
          )}
          {screen === "detail" && <DetailScreen />}
          {screen === "pouch" && (
            <>
              <div style={{ display: "contents" }}>
                <PouchScreen />
              </div>
            </>
          )}
          {screen === "my" && (
            <>
              <div style={{ display: "contents" }}>
                <MyScreen />
              </div>
            </>
          )}

          {!noNav && screen !== "detail" && (
            <nav className="nav">
              <button
                className={`nb${screen === "search" ? " on" : ""}`}
                onClick={() => setScreen("search")}
              >
                <div className="ni">
                  <Search
                    size={22}
                    color={screen === "search" ? "var(--g1)" : "var(--t4)"}
                  />
                </div>
                <div className="nl">탐색</div>
              </button>
              <button
                className={`nb${screen === "pouch" ? " on" : ""}`}
                onClick={() => setScreen("pouch")}
              >
                <div className="ni">
                  <ShoppingBag
                    size={22}
                    color={screen === "pouch" ? "var(--g1)" : "var(--t4)"}
                  />
                  {shelf.length > 0 && (
                    <div className="nbadge">{shelf.length}</div>
                  )}
                </div>
                <div className="nl">파우치</div>
              </button>
              <button
                className={`nb${screen === "my" ? " on" : ""}`}
                onClick={() => setScreen("my")}
              >
                <div className="ni">
                  <User
                    size={22}
                    color={screen === "my" ? "var(--g1)" : "var(--t4)"}
                  />
                </div>
                <div className="nl">마이</div>
              </button>
            </nav>
          )}
        </div>
      </div>
    </>
  );
}
