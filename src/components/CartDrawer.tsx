import {
  AlertCircle,
  Check,
  Copy,
  Gift,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import { useCart } from '../context/CartContext';
import { buildOrderMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function CartDrawer() {
  const {
    items,
    regularItems,
    offerItems,
    freeMiniGiftCount,
    subtotal,
    customerInfo,
    setCustomerInfo,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [copied, setCopied] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCartOpen, setIsCartOpen]);

  const orderMessage = useMemo(
    () =>
      buildOrderMessage({
        regularItems,
        offerItems,
        freeGiftCount: freeMiniGiftCount,
        subtotal,
        customer: customerInfo,
      }),
    [regularItems, offerItems, freeMiniGiftCount, subtotal, customerInfo]
  );

  if (!isCartOpen) return null;

  const validateCustomer = (): boolean => {
    if (!customerInfo.name.trim()) {
      setFormError('من فضلك اكتب اسمك قبل نسخ أو إرسال الطلب.');
      return false;
    }
    if (!customerInfo.phone.trim()) {
      setFormError('من فضلك اكتب رقم الموبايل.');
      return false;
    }
    if (customerInfo.fulfillment === 'delivery' && !customerInfo.address.trim()) {
      setFormError('من فضلك اكتب العنوان بالتفصيل لطلب الدليفري.');
      return false;
    }
    setFormError(null);
    return true;
  };

  const handleCopyMessage = async () => {
    validateCustomer();
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = orderMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2600);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const whatsappEnabled = RESTAURANT_CONFIG.whatsappOrdersConfirmed;
  const whatsappHref = whatsappEnabled ? buildWhatsAppUrl(orderMessage) : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={() => setIsCartOpen(false)}
    >
      <div
        className="w-full max-w-md bg-[#FAF6EE] h-full flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#120907] text-white px-5 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#F59E0B]" aria-hidden="true" />
            <h2 id="cart-drawer-title" className="font-display text-lg font-black">
              سلة طلباتك
            </h2>
          </div>
          <div className="flex items-center gap-1">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-[#D6CBB8] hover:text-white px-2.5 py-2 rounded-lg cursor-pointer"
              >
                تفريغ السلة
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              aria-label="إغلاق السلة"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#D6CBB8] hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center space-y-3">
            <ShoppingBag className="w-12 h-12 text-[#C8B99F]" aria-hidden="true" />
            <h3 className="font-display text-xl font-bold text-[#1C1917]">
              سلتك لسه فاضية
            </h3>
            <p className="text-sm text-[#57534E]">
              اختار من المنيو أو من عروض لقمة وهتظهر هنا فورًا.
            </p>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="bg-[#C81E1E] text-white font-bold text-sm px-6 min-h-[44px] rounded-xl cursor-pointer"
            >
              تصفح المنيو
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-5">
            {/* Regular Items Section */}
            {regularItems.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="font-display text-sm font-black text-[#1C1917]">
                  الأصناف ({regularItems.reduce((s, i) => s + i.quantity, 0)})
                </h3>
                <div className="space-y-2">
                  {regularItems.map((item) => {
                    const addonsTotal = item.addons.reduce((s, a) => s + a.price, 0);
                    const lineTotal = (item.unitPrice + addonsTotal) * item.quantity;
                    return (
                      <div
                        key={item.key}
                        className="bg-white rounded-xl border border-[#E6DCCB] p-3 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-display font-bold text-sm sm:text-base text-[#1C1917]">
                              {item.name}
                            </div>
                            {item.variantLabel && (
                              <div className="text-xs text-[#57534E]">
                                المقاس: {item.variantLabel}
                              </div>
                            )}
                            {item.notes && (
                              <div className="text-xs text-[#78716C] mt-0.5">
                                ملاحظة: {item.notes}
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`حذف ${item.name}`}
                            className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#78716C] hover:text-[#C81E1E] rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between pt-1 border-t border-[#F4EFE4]">
                          <div className="inline-flex items-center border border-[#E6DCCB] rounded-lg bg-[#FAF6EE]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, -1)}
                              aria-label="تقليل الكمية"
                              className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#1C1917] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center font-display font-bold text-sm tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, 1)}
                              aria-label="زيادة الكمية"
                              className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#C81E1E] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="font-display text-base font-black text-[#C81E1E] tabular-nums">
                            {lineTotal} ج
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Offer Bundles Section (Clearly Separated) */}
            {offerItems.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="font-display text-sm font-black text-[#92400E]">
                  عروض لقمة ({offerItems.reduce((s, i) => s + i.quantity, 0)})
                </h3>
                <div className="space-y-2">
                  {offerItems.map((item) => {
                    const lineTotal = item.unitPrice * item.quantity;
                    return (
                      <div
                        key={item.key}
                        className="bg-[#FFFBEB] rounded-xl border border-[#F59E0B]/45 p-3 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-display font-bold text-sm sm:text-base text-[#1C1917]">
                              {item.name}
                            </div>
                            <div className="text-xs text-[#78350F] tabular-nums">
                              سعر العرض: {item.unitPrice} ج للعرض
                            </div>
                            {item.notes && (
                              <div className="text-xs text-[#78716C] mt-0.5">
                                ملاحظة: {item.notes}
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`حذف ${item.name}`}
                            className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#78716C] hover:text-[#C81E1E] rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between pt-1 border-t border-[#F59E0B]/25">
                          <div className="inline-flex items-center border border-[#F59E0B]/40 rounded-lg bg-white">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, -1)}
                              aria-label="تقليل الكمية"
                              className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#1C1917] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center font-display font-bold text-sm tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, 1)}
                              aria-label="زيادة الكمية"
                              className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#C81E1E] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="font-display text-base font-black text-[#C81E1E] tabular-nums">
                            {lineTotal} ج
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Free Gift Section (Clearly Separated) */}
            {freeMiniGiftCount > 0 && (
              <div className="space-y-2">
                <h3 className="font-display text-sm font-black text-[#166534]">
                  الهدايا المجانية
                </h3>
                <div className="bg-[#F0FDF4] border border-[#86EFAC] rounded-xl p-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Gift className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
                    <div>
                      <div className="font-display font-bold text-sm text-[#14532D]">
                        {RESTAURANT_CONFIG.promo.giftItemName} × {freeMiniGiftCount}
                      </div>
                      <div className="text-xs text-[#166534]">
                        مستحقة ضمن عرض الساندوتشين
                      </div>
                    </div>
                  </div>
                  <span className="font-display text-base font-black text-[#15803D] tabular-nums">
                    0 ج
                  </span>
                </div>
              </div>
            )}

            {/* Fulfillment & Customer Form */}
            <div className="space-y-3 pt-2 border-t border-[#E6DCCB]">
              <h3 className="font-display text-sm font-black text-[#1C1917]">
                بيانات الاستلام
              </h3>

              <div className="grid grid-cols-2 gap-2 p-1 bg-[#EDE4D3] rounded-xl">
                <button
                  type="button"
                  onClick={() =>
                    setCustomerInfo((p) => ({ ...p, fulfillment: 'delivery' }))
                  }
                  className={`min-h-[40px] rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                    customerInfo.fulfillment === 'delivery'
                      ? 'bg-white text-[#C81E1E] shadow-xs'
                      : 'text-[#57534E]'
                  }`}
                >
                  دليفري
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCustomerInfo((p) => ({ ...p, fulfillment: 'pickup' }))
                  }
                  className={`min-h-[40px] rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                    customerInfo.fulfillment === 'pickup'
                      ? 'bg-white text-[#C81E1E] shadow-xs'
                      : 'text-[#57534E]'
                  }`}
                >
                  استلام من المطعم
                </button>
              </div>

              <div className="space-y-2.5">
                <div>
                  <label htmlFor="cust-name" className="block text-xs font-bold text-[#57534E] mb-1">
                    الاسم
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    value={customerInfo.name}
                    onChange={(e) =>
                      setCustomerInfo((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="اكتب اسمك"
                    className="w-full rounded-xl bg-white border border-[#E6DCCB] px-3.5 min-h-[44px] text-sm focus:outline-none focus:border-[#C81E1E]"
                  />
                </div>

                <div>
                  <label htmlFor="cust-phone" className="block text-xs font-bold text-[#57534E] mb-1">
                    رقم الموبايل
                  </label>
                  <input
                    id="cust-phone"
                    type="tel"
                    dir="ltr"
                    value={customerInfo.phone}
                    onChange={(e) =>
                      setCustomerInfo((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="01xxxxxxxxx"
                    className="w-full rounded-xl bg-white border border-[#E6DCCB] px-3.5 min-h-[44px] text-sm text-right focus:outline-none focus:border-[#C81E1E]"
                  />
                </div>

                {customerInfo.fulfillment === 'delivery' && (
                  <div>
                    <label htmlFor="cust-address" className="block text-xs font-bold text-[#57534E] mb-1">
                      العنوان بالتفصيل
                    </label>
                    <input
                      id="cust-address"
                      type="text"
                      value={customerInfo.address}
                      onChange={(e) =>
                        setCustomerInfo((p) => ({ ...p, address: e.target.value }))
                      }
                      placeholder="الشارع، رقم العمارة، الدور والشقة"
                      className="w-full rounded-xl bg-white border border-[#E6DCCB] px-3.5 min-h-[44px] text-sm focus:outline-none focus:border-[#C81E1E]"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="cust-notes" className="block text-xs font-bold text-[#57534E] mb-1">
                    ملاحظات عامة للطلب (اختياري)
                  </label>
                  <input
                    id="cust-notes"
                    type="text"
                    value={customerInfo.generalNotes}
                    onChange={(e) =>
                      setCustomerInfo((p) => ({ ...p, generalNotes: e.target.value }))
                    }
                    placeholder="أي ملاحظات إضافية"
                    className="w-full rounded-xl bg-white border border-[#E6DCCB] px-3.5 min-h-[44px] text-sm focus:outline-none focus:border-[#C81E1E]"
                  />
                </div>
              </div>

              {formError && (
                <div className="flex items-center gap-2 rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-3 py-2 text-xs text-[#991B1B]">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Checkout Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#E6DCCB] bg-white px-5 py-3.5 space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#1C1917]">
                  {RESTAURANT_CONFIG.subtotalLabel}
                </span>
                <span className="font-display text-xl font-black text-[#C81E1E] tabular-nums">
                  {subtotal} ج
                </span>
              </div>
              {customerInfo.fulfillment === 'delivery' && (
                <p className="text-xs text-[#78716C]">
                  {RESTAURANT_CONFIG.deliveryFeeLabel}
                </p>
              )}
            </div>

            <div className="space-y-2">
              {whatsappEnabled ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (!validateCustomer()) e.preventDefault();
                  }}
                  className="w-full bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm min-h-[46px] px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>ابعت الطلب على واتساب</span>
                </a>
              ) : (
                <div className="rounded-xl bg-[#F3ECE0] border border-[#E6DCCB] px-3.5 py-2.5 text-xs text-[#57534E] flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-[#92400E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-bold text-[#1C1917]">
                      واتساب الطلبات غير متاح حاليًا
                    </div>
                    <div className="mt-0.5">
                      انسخ ملخص الطلب بالزر بالأسفل لحين تأكيد رقم طلبات الواتساب من المطعم.
                    </div>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleCopyMessage}
                className="w-full bg-[#C81E1E] hover:bg-[#A81818] active:scale-[0.98] text-white font-bold text-sm min-h-[46px] px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>تم نسخ رسالة الطلب</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>نسخ رسالة الطلب</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
