import React, { useState } from 'react';

interface ShippingDetails {
  fullName: string;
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
    addressLine1: '',
    addressLine2: '',
    city: '',
    postalCode: '',
    phone: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add validation here if needed
    onNext(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto p-4 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Shipping Details</h2>
      
      <div>
        <label className="block text-sm font-medium mb-1">Full Name</label>
        <input required type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full p-2 border rounded-md" />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Address Line 1</label>
        <input required type="text" name="addressLine1" value={formData.addressLine1} onChange={handleChange} className="w-full p-2 border rounded-md" />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Address Line 2 (Optional)</label>
        <input type="text" name="addressLine2" value={formData.addressLine2} onChange={handleChange} className="w-full p-2 border rounded-md" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">City</label>
          <input required type="text" name="city" value={formData.city} onChange={handleChange} className="w-full p-2 border rounded-md" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Postal Code</label>
          <input required type="text" name="postalCode" value={formData.postalCode} onChange={handleChange} className="w-full p-2 border rounded-md" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Phone Number</label>
        <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full p-2 border rounded-md" />
      </div>

      <button type="submit" className="w-full bg-black text-white p-3 rounded-md font-semibold hover:bg-gray-800 transition">
        Continue to Payment
      </button>
    </form>
  );
};