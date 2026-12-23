/**
 * NIVRITTI — Transparent Demo Pricing Utilities
 * All gold rates, stone valuations, making charges, and GST values
 * are ILLUSTRATIVE DEMO DATA for academic showcase only.
 */

export const DEMO_RATES = {
  gold22kPerGram: 7350, // DEMO rate in INR per gram
  gold18kPerGram: 6015, // DEMO rate in INR per gram
  platinumPerGram: 3250, // DEMO rate in INR per gram
  gstPercent: 3, // Standard illustrative GST rate for jewellery in India
};

export function calculatePriceBreakdown(product) {
  if (!product) {
    return {
      metalValue: 0,
      stoneValue: 0,
      makingCharges: 0,
      subtotalBeforeGst: 0,
      gstAmount: 0,
      totalPrice: 0,
    };
  }

  let ratePerGram = DEMO_RATES.gold22kPerGram;
  if (product.purity.includes('18K')) {
    ratePerGram = DEMO_RATES.gold18kPerGram;
  } else if (product.purity.includes('Platinum')) {
    ratePerGram = DEMO_RATES.platinumPerGram;
  }

  const metalValue = Math.round(product.weightGrams * ratePerGram);
  const stoneValue = product.stoneValue || 0;
  const makingCharges = Math.round(metalValue * (product.makingChargePercent / 100));
  const subtotalBeforeGst = metalValue + stoneValue + makingCharges;
  const gstAmount = Math.round(subtotalBeforeGst * (DEMO_RATES.gstPercent / 100));
  const totalPrice = subtotalBeforeGst + gstAmount;

  return {
    ratePerGram,
    metalValue,
    stoneValue,
    makingCharges,
    makingChargePercent: product.makingChargePercent,
    subtotalBeforeGst,
    gstPercent: DEMO_RATES.gstPercent,
    gstAmount,
    totalPrice,
  };
}

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
