import { useState } from 'react';
import { MagicSymbol } from './MagicSymbol';
import { AnimatedContainer } from './ui/animated-container';

interface CartItem {
  id: string;
  title: string;
  price: string;
  category: string;
  description: string;
  image?: string;
  quantity: number;
}

interface CheckoutPageProps {
  onNavigateToHome: () => void;
  onNavigateToCart: () => void;
  cartItems: CartItem[];
  onOrderComplete: () => void;
}

export function CheckoutPage({
  onNavigateToHome,
  onNavigateToCart,
  cartItems,
  onOrderComplete
}: CheckoutPageProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'amazon'>('card');
  
  // Form states
  const [contactInfo, setContactInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    country: 'United States'
  });

  // Calculate totals
  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace('$', ''));
      return total + price;
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const tax = subtotal * 0.08; // 8% tax
  const shipping = subtotal > 50 ? 0 : 5.99; // Free shipping over $50
  const total = subtotal + tax + shipping;

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      alert('Thank you for your purchase! You will receive an email confirmation shortly with access to your digital resources.');
      onOrderComplete();
    }, 2000);
  };

  return (
    <div style={{ backgroundColor: '#FEE6AF' }} className="min-h-screen">
      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <MagicSymbol type="circle" size={60} position="absolute" top="10%" left="5%" className="opacity-20" />
        <MagicSymbol type="triangle" size={40} position="absolute" top="60%" left="10%" rotate={30} className="opacity-15" />
        <MagicSymbol type="pentagram" size={50} position="absolute" top="20%" right="15%" rotate={15} className="opacity-20" />
        <MagicSymbol type="square" size={35} position="absolute" bottom="20%" right="8%" rotate={45} className="opacity-15" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 pt-24 max-w-2xl">
        {/* Header */}
        <AnimatedContainer animation="appear" delay={100} className="mb-8">
          <div className="mb-4">
            <button
              onClick={onNavigateToCart}
              className="inline-flex items-center gap-2 text-[#314E52] hover:text-[#0A7373] transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Back to Cart</span>
            </button>
          </div>
          <div className="text-center">
            <h1 className="font-['Cormorant_Garamond'] text-[#314E52] mb-4">
              Secure Checkout
            </h1>
          </div>
        </AnimatedContainer>

        <form onSubmit={handleSubmit}>
          <AnimatedContainer animation="appear" delay={200}>
            <div className="bg-white rounded-xl shadow-lg border-2 border-gray-300 p-8">
              
              {/* Contact Information */}
              <div className="space-y-4 mb-8">
                <div>
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    value={contactInfo.name}
                    onChange={(e) => setContactInfo({ ...contactInfo, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A7373] focus:border-transparent transition-all"
                  />
                </div>
                
                <div>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    required
                    value={contactInfo.email}
                    onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A7373] focus:border-transparent transition-all"
                  />
                </div>
                
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                    <svg width="20" height="14" viewBox="0 0 640 480" className="rounded-sm">
                      <path fill="#b22234" d="M0 0h640v480H0z"/>
                      <path d="M0 55.3h640v73H0zm0 146.6h640v73H0z" fill="#fff"/>
                      <path fill="#3c3b6e" d="M0 0h364.8v258.5H0z"/>
                    </svg>
                  </div>
                  <input
                    type="tel"
                    placeholder="012 345 6789"
                    required
                    value={contactInfo.phone}
                    onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                    className="w-full pl-16 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A7373] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Order Summary */}
              <div className="mb-8">
                <div className="border-t border-b border-gray-300 py-4 mb-4">
                  <h3 className="font-['Cormorant_Garamond'] text-[#314E52] text-center mb-4">
                    Order Summary
                  </h3>
                </div>

                {/* Items Table */}
                <div className="space-y-3 mb-4">
                  {/* Items */}
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <div className="flex-1 flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-gradient-to-r from-[#314E52] to-[#0A7373] flex items-center justify-center text-white text-xs flex-shrink-0">
                          🔮
                        </div>
                        <span className="text-sm text-[#314E52]">{item.title}</span>
                      </div>
                      <span className="font-medium text-[#0A7373]">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-gray-800">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping</span>
                    <span className="text-gray-800">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax</span>
                    <span className="text-gray-800">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-semibold pt-2 border-t border-gray-200">
                    <span className="text-[#314E52]">Order Total</span>
                    <span className="text-[#314E52]">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Payment Method Selection */}
              <div className="mb-6">
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 border-2 rounded-lg transition-all ${
                      paymentMethod === 'card'
                        ? 'border-[#0A7373] bg-[#0A7373]/5'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
                        <path d="M2 10H22" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      <span className="text-sm font-medium">Card</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('paypal')}
                    className={`p-4 border-2 rounded-lg transition-all ${
                      paymentMethod === 'paypal'
                        ? 'border-[#0A7373] bg-[#0A7373]/5'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-lg">💳</span>
                      <span className="text-sm font-medium">PayPal</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('amazon')}
                    className={`p-4 border-2 rounded-lg transition-all ${
                      paymentMethod === 'amazon'
                        ? 'border-[#0A7373] bg-[#0A7373]/5'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-lg">🛒</span>
                      <span className="text-sm font-medium">Amazon Pay</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Payment Details - Only show for card */}
              {paymentMethod === 'card' && (
                <>
                  <div className="mb-4 flex items-center gap-2 text-sm text-[#0A7373]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 22C17.5 22 22 17.5 22 12S17.5 2 12 2 2 6.5 2 12 6.5 22 12 22Z" stroke="currentColor" strokeWidth="2"/>
                      <path d="M12 8V12L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    <span className="font-medium">Secure, fast checkout with Link</span>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="1234 1234 1234 1234"
                        required={paymentMethod === 'card'}
                        maxLength={19}
                        value={paymentInfo.cardNumber}
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, cardNumber: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A7373] focus:border-transparent transition-all"
                      />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        <div className="w-8 h-5 bg-blue-600 rounded text-white text-[8px] flex items-center justify-center font-bold">VISA</div>
                        <div className="w-8 h-5 bg-red-600 rounded"></div>
                        <div className="w-8 h-5 bg-blue-500 rounded"></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <input
                          type="text"
                          placeholder="MM / YY"
                          required={paymentMethod === 'card'}
                          maxLength={7}
                          value={paymentInfo.expiryDate}
                          onChange={(e) => setPaymentInfo({ ...paymentInfo, expiryDate: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A7373] focus:border-transparent transition-all"
                        />
                        <label className="block text-xs text-gray-600 mt-1 ml-1">Expiration date</label>
                      </div>

                      <div className="relative">
                        <input
                          type="text"
                          placeholder="CVC"
                          required={paymentMethod === 'card'}
                          maxLength={4}
                          value={paymentInfo.cvv}
                          onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A7373] focus:border-transparent transition-all"
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                          <svg width="32" height="20" viewBox="0 0 32 20" fill="none" className="text-gray-400">
                            <rect x="0.5" y="0.5" width="31" height="19" rx="2.5" stroke="currentColor"/>
                            <path d="M0 6H32" stroke="currentColor"/>
                            <rect x="20" y="12" width="8" height="4" rx="0.5" fill="currentColor"/>
                          </svg>
                        </div>
                        <label className="block text-xs text-gray-600 mt-1 ml-1">Security code</label>
                      </div>
                    </div>

                    <div>
                      <select
                        required={paymentMethod === 'card'}
                        value={paymentInfo.country}
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, country: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A7373] focus:border-transparent transition-all appearance-none bg-white"
                      >
                        <option value="United States">United States</option>
                        <option value="Canada">Canada</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Australia">Australia</option>
                        <option value="Thailand">Thailand</option>
                        <option value="Other">Other</option>
                      </select>
                      <label className="block text-xs text-gray-600 mt-1 ml-1">Country</label>
                    </div>
                  </div>
                </>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className={`w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#0A7373] text-white rounded-xl hover:bg-[#0A7373]/90 transition-all duration-300 group font-['Space_Grotesk'] font-medium ${
                  isProcessing ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isProcessing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing...</span>
                  </div>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.5 5.1 16.5H17M17 16.5C15.9 16.5 15 17.4 15 18.5S15.9 20.5 17 20.5 19 19.6 19 18.5 18.1 16.5 17 16.5ZM9 18.5C9 19.6 8.1 20.5 7 20.5S5 19.6 5 18.5 5.9 16.5 7 16.5 9 17.4 9 18.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>Complete Order</span>
                  </>
                )}
              </button>

              <p className="text-center text-xs text-gray-600 mt-4">
                * 100% Secure & Safe Payments *
              </p>
            </div>
          </AnimatedContainer>
        </form>
      </div>
    </div>
  );
}