// src/admin-sections/AdminTips.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminTips = () => {
  const [tips, setTips] = useState([]);
  const [newTip, setNewTip] = useState({ title: '', content: '' });
  const [editingTip, setEditingTip] = useState(null);

  // جلب النصائح من الـ API
  useEffect(() => {
    fetchTips();
  }, []);

  const fetchTips = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/tips');
      setTips(response.data);
    } catch (error) {
      console.error("Error fetching tips:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewTip(prev => ({ ...prev, [name]: value }));
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingTip(prev => ({ ...prev, [name]: value }));
  };

  // إضافة/تحديث نصيحة
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTip) {
        // تحديث
        await axios.put(`http://127.0.0.1:8000/api/tips/${editingTip.id}`, editingTip);
        setEditingTip(null);
      } else {
        // إضافة جديدة
        await axios.post('http://127.0.0.1:8000/api/tips', newTip);
        setNewTip({ title: '', content: '' });
      }
      fetchTips(); // إعادة جلب البيانات بعد الإضافة/التحديث
    } catch (error) {
      console.error("Error submitting tip:", error);
    }
  };

  // حذف نصيحة
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/tips/${id}`);
      fetchTips(); // إعادة جلب البيانات بعد الحذف
    } catch (error) {
      console.error("Error deleting tip:", error);
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h3 className="text-xl font-bold mb-4">إدارة النصائح</h3>
      
      {/* Form لإضافة وتعديل النصائح */}
      <form onSubmit={handleSubmit} className="space-y-4 mb-8">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">العنوان</label>
          <input
            type="text"
            id="title"
            name="title"
            value={editingTip ? editingTip.title : newTip.title}
            onChange={editingTip ? handleEditChange : handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            required
          />
        </div>
        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700">المحتوى (HTML)</label>
          <textarea
            id="content"
            name="content"
            value={editingTip ? editingTip.content : newTip.content}
            onChange={editingTip ? handleEditChange : handleChange}
            rows="5"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          {editingTip ? 'تحديث النصيحة' : 'إضافة نصيحة جديدة'}
        </button>
      </form>

      {/* جدول لعرض النصائح الحالية */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                العنوان
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                الإجراءات
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {tips.map((tip) => (
              <tr key={tip.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {tip.title}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => setEditingTip(tip)}
                    className="text-indigo-600 hover:text-indigo-900 ml-2"
                  >
                    تعديل
                  </button>
                  <button
                    onClick={() => handleDelete(tip.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    حذف
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminTips;