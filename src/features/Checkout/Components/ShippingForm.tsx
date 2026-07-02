import React, { useState } from 'react';

export interface ShippingDetails {
  fullName: string;
  email: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  postalCode: string;
  phone: string;
}

interface ShippingFormProps {
  onNext: (data: ShippingDetails) => void;
}

export const ShippingForm: React.FC<ShippingFormProps> = ({ onNext }) => {
  const [formData, setFormData] = useState<ShippingDetails>({
    fullName: '',
    email: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    postalCode: '',
    phone: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Fires payload securely back to routes/checkout.tsx including email
    onNext(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
      <div>
        <h2 className="text-xl font-bold tracking-widest text-[#1E1E1E] uppercase mb-1">
          Delivery Details
        </h2>
        <p className="text-xs text-[#4A4A4A] font-light mb-6">
          Please enter your shipping information below to proceed to the secure PayFast payment gateway.
        </p>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4A4A] mb-1.5">
            Full Name
          </label>
          <input 
            required 
            type="text" 
            name="fullName" 
            value={formData.fullName} 
            onChange={handleChange} 
            className="w-full px-4 py-3 bg-[#F8F7F4] border border-[#EAE4D5] rounded-xl text-sm focus:outline-none focus:border-[#1E1E1E] transition-colors text-[#1E1E1E]" 
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4A4A] mb-1.5">
            Email Address
          </label>
          <input 
            required 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            className="w-full px-4 py-3 bg-[#F8F7F4] border border-[#EAE4D5] rounded-xl text-sm focus:outline-none focus:border-[#1E1E1E] transition-colors text-[#1E1E1E]" 
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4A4A] mb-1.5">
            Address Line 1
          </label>
          <input 
            required 
            type="text" 
            name="addressLine1" 
            value={formData.addressLine1} 
            onChange={handleChange} 
            className="w-full px-4 py-3 bg-[#F8F7F4] border border-[#EAE4D5] rounded-xl text-sm focus:outline-none focus:border-[#1E1E1E] transition-colors text-[#1E1E1E]" 
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4A4A] mb-1.5">
            Address Line 2 (Optional)
          </label>
          <input 
            type="text" 
            name="addressLine2" 
            value={formData.addressLine2} 
            onChange={handleChange} 
            className="w-full px-4 py-3 bg-[#F8F7F4] border border-[#EAE4D5] rounded-xl text-sm focus:outline-none focus:border-[#1E1E1E] transition-colors text-[#1E1E1E]" 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4A4A] mb-1.5">
              City
            </label>
            <input 
              required 
              type="text" 
              name="city" 
              value={formData.city} 
              onChange={handleChange} 
              className="w-full px-4 py-3 bg-[#F8F7F4] border border-[#EAE4D5] rounded-xl text-sm focus:outline-none focus:border-[#1E1E1E] transition-colors text-[#1E1E1E]" 
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4A4A] mb-1.5">
              Postal Code
            </label>
            <input 
              required 
              type="text" 
              name="postalCode" 
              value={formData.postalCode} 
              onChange={handleChange} 
              className="w-full px-4 py-3 bg-[#F8F7F4] border border-[#EAE4D5] rounded-xl text-sm focus:outline-none focus:border-[#1E1E1E] transition-colors text-[#1E1E1E]" 
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4A4A] mb-1.5">
            Phone Number
          </label>
          <input 
            required 
            type="tel" 
            name="phone" 
            value={formData.phone} 
            onChange={handleChange} 
            className="w-full px-4 py-3 bg-[#F8F7F4] border border-[#EAE4D5] rounded-xl text-sm focus:outline-none focus:border-[#1E1E1E] transition-colors text-[#1E1E1E]" 
          />
        </div>
      </div>

      <div className="pt-4">
        <button 
          type="submit" 
          className="w-full inline-flex items-center justify-center rounded-xl bg-[#1E1E1E] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-black focus:outline-none shadow-sm"
        >
          Proceed to Payment
        </button>
      </div>
    </form>
  );
};