import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  { q: "How do I reset my password?", a: "You can reset it from the login screen using the 'Reset' link." },
  { q: "Is this dashboard mobile friendly?", a: "Yes, it is built with responsive Tailwind classes." },
  { q: "Can I export data?", a: "Currently data export is disabled in the demo version." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((item, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
            <button 
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex justify-between items-center p-5 text-left font-medium text-gray-800 hover:bg-gray-50 transition"
            >
              {item.q}
              {openIndex === idx ? <ChevronUp className="text-blue-500" /> : <ChevronDown className="text-gray-400" />}
            </button>
            {openIndex === idx && (
              <div className="p-5 pt-0 text-gray-600 bg-gray-50 animate-in slide-in-from-top-2">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}