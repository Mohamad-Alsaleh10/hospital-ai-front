// src/components/Tips.jsx

import { ChevronDown } from 'lucide-react';
import React, { useState, useEffect } from 'react'; // إضافة useEffect
import axios from 'axios';

export default function Tips() {
  const [openAccordion, setOpenAccordion] = useState(null);
  const [tips, setTips] = useState([]); // استخدام حالة لتخزين النصائح

  useEffect(() => {
    // جلب النصائح من الـ API عند تحميل المكون
    const fetchTips = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/tips');
        setTips(response.data);
      } catch (error) {
        console.error("Error fetching tips:", error);
      }
    };
    
    fetchTips();
  }, []);

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow container mx-auto p-4 md:p-8" id="tips">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-8 text-right relative pb-2">
          نصائح
          <span className="absolute bottom-0 right-0 w-16 h-1 bg-blue-600 rounded-full"></span>
        </h2>

        <div className="space-y-4">
          {tips.length > 0 ? (
            tips.map((tip, index) => (
              <div key={tip.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <button
                  className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 focus:outline-none text-right"
                  onClick={() => toggleAccordion(index)}
                >
                  <span className="text-lg font-semibold text-gray-800">{tip.title}</span>
                  <ChevronDown
                    size={24}
                    className={`text-gray-600 transition-transform duration-300 ${
                      openAccordion === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === index && (
                  <div
                    className="p-4 text-gray-700 leading-relaxed text-right"
                    dangerouslySetInnerHTML={{ __html: tip.content }}
                  ></div>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center">لا توجد نصائح لعرضها حاليًا.</p>
          )}
        </div>
      </main>
    </div>
  );
}