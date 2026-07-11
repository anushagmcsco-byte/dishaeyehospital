/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useHospital } from '../context/HospitalContext';
import { ShoppingCart, Trash2, CheckCircle2, Receipt, ShieldCheck, Printer, ArrowRight } from 'lucide-react';
import { Invoice, OpticalProduct } from '../types';

export const OpticalStoreView: React.FC = () => {
  const { 
    opticalProducts, 
    cart, 
    addToCart, 
    removeFromCart, 
    updateCartQuantity, 
    checkoutCart,
    loggedInPatient 
  } = useHospital();

  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Frames' | 'Sunglasses' | 'Contact Lenses' | 'Lens Solutions'>('All');
  const [paymentMode, setPaymentMode] = useState<Invoice['paymentMode']>('UPI');
  const [checkoutName, setCheckoutName] = useState(loggedInPatient?.patientName || '');
  const [checkoutEmail, setCheckoutEmail] = useState(loggedInPatient?.patientEmail || '');
  const [activeInvoice, setActiveInvoice] = useState<Invoice | null>(null);

  const filteredProducts = opticalProducts.filter(p => {
    return selectedCategory === 'All' || p.category === selectedCategory;
  });

  const cartSubtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const cartGst = Math.round(cartSubtotal * 0.18);
  const cartTotal = cartSubtotal + cartGst;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutName || !checkoutEmail) {
      alert('Please fill out Name and Email for Invoice generation.');
      return;
    }

    try {
      const invoice = checkoutCart(paymentMode, checkoutEmail, checkoutName);
      setActiveInvoice(invoice);
      // Reset details
      setCheckoutName('');
      setCheckoutEmail('');
    } catch (err: any) {
      alert(err.message || 'Checkout failed.');
    }
  };

  const printInvoice = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fadeIn pb-24">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">In-House Eyewear Solutions</span>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Disha Optical Centers</h1>
        <p className="text-sm text-slate-500">Premium digitized lens fittings, designer frames, contact lenses, and sterile solution inventory with instant billing.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* Products Grid (Col Span 8) */}
        <div className="xl:col-span-8 space-y-6">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4">
            {(['All', 'Frames', 'Sunglasses', 'Contact Lenses', 'Lens Solutions'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-900 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredProducts.map(prod => (
              <div 
                key={prod.id} 
                className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-2xs hover:shadow-sm transition-all p-4 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="h-40 bg-slate-50 rounded-xl overflow-hidden relative">
                    <img 
                      src={prod.image} 
                      alt={prod.name} 
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-white/95 text-[9px] font-bold text-blue-900 uppercase tracking-wider px-2 py-0.5 rounded-md">
                      {prod.category}
                    </span>
                    {prod.stock <= 5 && prod.stock > 0 && (
                      <span className="absolute bottom-3 right-3 bg-amber-500 text-white text-[9px] font-extrabold px-2 py-0.5 rounded animate-pulse">
                        LOW STOCK: {prod.stock} left
                      </span>
                    )}
                    {prod.stock === 0 && (
                      <span className="absolute inset-0 bg-slate-900/60 flex items-center justify-center text-white text-xs font-extrabold">
                        OUT OF STOCK
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="text-3xs text-emerald-600 font-bold tracking-wider uppercase">{prod.brand}</span>
                    <h3 className="font-extrabold text-slate-900 text-sm leading-snug">{prod.name}</h3>
                    <p className="text-2xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">{prod.description}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                  <span className="text-sm font-black text-slate-900">₹ {prod.price}/-</span>
                  <button
                    disabled={prod.stock === 0}
                    onClick={() => addToCart(prod.id)}
                    className="px-3 py-1.5 bg-emerald-600 text-white hover:bg-emerald-500 text-2xs font-extrabold rounded-lg uppercase tracking-wider disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer transition-colors"
                  >
                    Add to invoice Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Optical Cart & Billing Panel (Col Span 4) */}
        <div className="xl:col-span-4 bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xs space-y-6">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
            <ShoppingCart className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-slate-900 text-base">OPD Optical Checkout Cart</h3>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs space-y-2">
              <p>Your optical checkout cart is currently empty.</p>
              <p className="text-3xs text-slate-300">Click &ldquo;Add to invoice Cart&rdquo; on items to draft a tax bill.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Items List */}
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {cart.map(item => (
                  <div key={item.product.id} className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex justify-between items-start text-xs">
                    <div className="space-y-1 max-w-[70%]">
                      <span className="font-bold text-slate-800 line-clamp-1">{item.product.name}</span>
                      <span className="text-3xs text-emerald-600 uppercase font-semibold">{item.product.brand}</span>
                      <span className="block text-slate-500 text-3xs font-medium">Qty Rate: ₹ {item.product.price}/-</span>
                    </div>

                    <div className="flex flex-col items-end space-y-1">
                      <div className="flex items-center space-x-1.5 bg-white border border-slate-200 rounded px-1.5 py-0.5">
                        <button onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)} className="text-slate-500 hover:text-red-500">-</button>
                        <span className="font-semibold text-slate-800 text-3xs">{item.quantity}</span>
                        <button onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)} className="text-slate-500 hover:text-emerald-500">+</button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-slate-400 hover:text-red-500"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Taxation breakdown */}
              <div className="space-y-1.5 border-t border-b border-slate-100 py-3 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-slate-800">₹ {cartSubtotal}/-</span>
                </div>
                <div className="flex justify-between">
                  <span>GST (standard 18%):</span>
                  <span className="font-semibold text-slate-800">₹ {cartGst}/-</span>
                </div>
                <div className="flex justify-between text-sm text-slate-900 border-t border-slate-50 pt-2 font-bold">
                  <span>Gross Total:</span>
                  <span className="text-emerald-600">₹ {cartTotal}/-</span>
                </div>
              </div>

              {/* Patient Details Form for billing */}
              <form onSubmit={handleCheckout} className="space-y-3">
                <span className="block text-3xs font-extrabold uppercase text-slate-400 tracking-wider">Taxation Invoice Details:</span>
                <div>
                  <label className="block text-[10px] text-slate-500 font-semibold mb-0.5">Patient Full Name *</label>
                  <input 
                    type="text" 
                    required
                    value={checkoutName}
                    onChange={(e) => setCheckoutName(e.target.value)}
                    placeholder="e.g. Anusha Sen"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 font-semibold mb-0.5">Email Address *</label>
                  <input 
                    type="email" 
                    required
                    value={checkoutEmail}
                    onChange={(e) => setCheckoutEmail(e.target.value)}
                    placeholder="e.g. anusha@gmail.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-semibold mb-1">Billing Payment Mode</label>
                  <div className="grid grid-cols-2 gap-1.5 text-3xs">
                    {(['UPI', 'Credit Card', 'Debit Card', 'Cash'] as const).map(mode => (
                      <label 
                        key={mode} 
                        className={`border rounded-lg p-2 flex items-center cursor-pointer justify-between ${
                          paymentMode === mode ? 'border-emerald-500 bg-emerald-50 text-emerald-800 font-bold' : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        <span>{mode}</span>
                        <input 
                          type="radio" 
                          name="payMode" 
                          value={mode}
                          checked={paymentMode === mode}
                          onChange={() => setPaymentMode(mode)}
                          className="hidden" 
                        />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    type="submit" 
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Authorize Optical checkout
                  </button>
                </div>
              </form>

            </div>
          )}

        </div>

      </div>

      {/* Printable GST Invoice overlay Receipt */}
      {activeInvoice && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl border border-slate-200/60 p-6 sm:p-8 space-y-6 flex flex-col justify-between max-h-[90vh] animate-scaleUp">
            
            {/* Invoice Print frame */}
            <div className="overflow-y-auto space-y-6 pr-1 print-area" id="print-receipt-pane">
              
              {/* Header */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <span className="text-xs font-black text-blue-900 tracking-wide">Disha Optical Centers</span>
                  <p className="text-3xs text-slate-400">88, Ghoshpara Road, Barrackpore, WB, 700120</p>
                  <p className="text-3xs text-slate-400">GSTIN: 19AAACD4219A1ZS</p>
                </div>
                <div className="text-right">
                  <span className="bg-emerald-50 border border-emerald-150 text-emerald-700 text-3xs font-extrabold uppercase px-2 py-0.5 rounded">
                    TAX GST INVOICE
                  </span>
                  <p className="text-2xs text-slate-600 font-semibold mt-1">Invoice: {activeInvoice.id}</p>
                  <p className="text-3xs text-slate-400">Date: {activeInvoice.date}</p>
                </div>
              </div>

              {/* Bill To */}
              <div className="text-3xs text-slate-600 space-y-0.5">
                <span className="block text-[9px] font-bold uppercase text-slate-400 tracking-wider">Billed Recipient:</span>
                <p className="text-slate-800 font-bold text-xs">{activeInvoice.patientName}</p>
                <p>{activeInvoice.patientEmail}</p>
                <p>Payment Mode: <strong>{activeInvoice.paymentMode}</strong></p>
              </div>

              {/* Itemized list */}
              <div className="border-t border-b border-slate-100 py-3 text-3xs space-y-2">
                <div className="grid grid-cols-12 font-bold text-slate-400 uppercase pb-1">
                  <span className="col-span-8">Description</span>
                  <span className="col-span-2 text-center">Qty</span>
                  <span className="col-span-2 text-right">Price</span>
                </div>
                {activeInvoice.items.map((item, i) => (
                  <div key={i} className="grid grid-cols-12 text-slate-700 leading-normal">
                    <span className="col-span-8 font-semibold">{item.description}</span>
                    <span className="col-span-2 text-center">{item.quantity}</span>
                    <span className="col-span-2 text-right">₹ {item.amount}/-</span>
                  </div>
                ))}
              </div>

              {/* Calculations */}
              <div className="space-y-1 text-3xs text-slate-600 text-right font-medium">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="text-slate-800">₹ {activeInvoice.subtotal}/-</span>
                </div>
                <div className="flex justify-between">
                  <span>CGST &amp; SGST (9% + 9%):</span>
                  <span className="text-slate-800">₹ {activeInvoice.gstAmount}/-</span>
                </div>
                <div className="flex justify-between text-xs text-slate-900 font-bold border-t border-slate-100 pt-1.5">
                  <span>Gross Total (GST Included):</span>
                  <span className="text-emerald-600 font-black">₹ {activeInvoice.total}/-</span>
                </div>
              </div>

              {/* Security signature */}
              <div className="pt-4 border-t border-slate-100 text-center space-y-1.5">
                <p className="text-4xs text-slate-400">This is a system-generated secure digital invoice requiring no physical signature. Verified under SSL audit compliance.</p>
                <div className="inline-flex items-center text-emerald-600 text-4xs font-bold uppercase bg-emerald-50 px-2 py-0.5 rounded-full">
                  <ShieldCheck className="w-3 h-3 mr-1" />
                  Secured &amp; Backed Up
                </div>
              </div>

            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-100 flex space-x-2">
              <button 
                onClick={printInvoice}
                className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-2xs uppercase tracking-wider flex items-center justify-center cursor-pointer"
              >
                <Printer className="w-4 h-4 mr-1.5" />
                Print Bill
              </button>
              <button 
                onClick={() => setActiveInvoice(null)}
                className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-2xs uppercase tracking-wider text-center cursor-pointer"
              >
                Confirm &amp; Done
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
