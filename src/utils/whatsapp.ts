import { RESTAURANT_CONFIG } from '../config/restaurant';
import { CartItem, CustomerOrderInfo } from '../types/cart';

export function buildOrderMessage(params: {
  regularItems: CartItem[];
  offerItems: CartItem[];
  freeGiftCount: number;
  subtotal: number;
  customer: CustomerOrderInfo;
}): string {
  const { regularItems, offerItems, freeGiftCount, subtotal, customer } = params;
  const lines: string[] = [];

  lines.push(`*طلب جديد — ${RESTAURANT_CONFIG.nameAr} (${RESTAURANT_CONFIG.nameEn})*`);
  lines.push('------------------------');

  if (regularItems.length > 0) {
    lines.push('*الأصناف:*');
    regularItems.forEach((item, idx) => {
      const sizeText = item.variantLabel ? ` (${item.variantLabel})` : '';
      const addonsTotal = item.addons.reduce((s, a) => s + a.price, 0);
      const lineTotal = (item.unitPrice + addonsTotal) * item.quantity;
      lines.push(`${idx + 1}. ${item.name}${sizeText} × ${item.quantity} = ${lineTotal} ج`);
      if (item.addons.length > 0) {
        lines.push(`   إضافات: ${item.addons.map((a) => `${a.name} (${a.price} ج)`).join('، ')}`);
      }
      if (item.notes?.trim()) {
        lines.push(`   ملاحظات: ${item.notes.trim()}`);
      }
    });
    lines.push('');
  }

  if (offerItems.length > 0) {
    lines.push('*عروض لقمة:*');
    offerItems.forEach((item, idx) => {
      const lineTotal = item.unitPrice * item.quantity;
      lines.push(`${idx + 1}. ${item.name} × ${item.quantity} = ${lineTotal} ج`);
      if (item.notes?.trim()) {
        lines.push(`   ملاحظات: ${item.notes.trim()}`);
      }
    });
    lines.push('');
  }

  if (freeGiftCount > 0) {
    lines.push('*الهدايا المجانية:*');
    lines.push(`• ${RESTAURANT_CONFIG.promo.giftItemName} × ${freeGiftCount} = 0 ج (مجاني ضمن العرض)`);
    lines.push('');
  }

  lines.push('------------------------');
  lines.push(`*إجمالي الأصناف:* ${subtotal} ج`);
  lines.push(
    customer.fulfillment === 'delivery'
      ? `*نوع الطلب:* دليفري (${RESTAURANT_CONFIG.deliveryFeeLabel})`
      : '*نوع الطلب:* استلام من المطعم'
  );
  lines.push('------------------------');
  lines.push(`*الاسم:* ${customer.name.trim() || 'غير محدد'}`);
  lines.push(`*الموبايل:* ${customer.phone.trim() || 'غير محدد'}`);
  if (customer.fulfillment === 'delivery') {
    lines.push(`*العنوان:* ${customer.address.trim() || 'غير محدد'}`);
  }
  if (customer.generalNotes.trim()) {
    lines.push(`*ملاحظات عامة:* ${customer.generalNotes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESTAURANT_CONFIG.whatsappOrdersNumber}?text=${encodeURIComponent(message)}`;
}
