import React, { useState, useEffect } from 'react';
import { Receipt, X, CheckCircle, Info } from 'lucide-react';

// A custom Modal component to replace alert() and confirm()
const Modal = ({ show, title, message, type, onConfirm, onCancel, onClose }) => {
  if (!show) return null;

  let modalClasses = "bg-white rounded-lg p-6 max-w-sm w-full shadow-lg";
  let icon = null;
  let iconColor = "text-gray-500";

  switch (type) {
    case 'success':
      icon = <CheckCircle size={32} />;
      iconColor = "text-green-500";
      break;
    case 'error':
      icon = <X size={32} />;
      iconColor = "text-red-500";
      break;
    case 'confirm':
      icon = <Info size={32} />;
      iconColor = "text-blue-500";
      break;
    default:
      icon = <Info size={32} />;
      iconColor = "text-gray-500";
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
      <div className={modalClasses}>
        <div className="flex justify-between items-center pb-3 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>
        <div className="py-4 flex flex-col items-center text-center">
          <div className={`mb-4 ${iconColor}`}>{icon}</div>
          <p className="text-sm text-gray-700">{message}</p>
        </div>
        <div className="flex justify-end pt-4 border-t border-gray-200">
          {type === 'confirm' ? (
            <>
              <button
                onClick={onCancel}
                className="bg-gray-200 text-gray-800 px-4 py-2 rounded-full hover:bg-gray-300 transition-colors duration-200 ml-2"
              >
                إلغاء
              </button>
              <button
                onClick={onConfirm}
                className="bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition-colors duration-200"
              >
                تأكيد
              </button>
            </>
          ) : (
            <button
              onClick={onClose}
              className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-colors duration-200"
            >
              موافق
            </button>
          )}
        </div>
      </div>
    </div>
  );
};


const mockInvoices = [
  {
    id: 1,
    invoiceNumber: 'INV001',
    patientName: 'علياء محمود',
    serviceDate: '2025-07-20',
    services: [
      { description: 'فحص طبي عام', quantity: 1, unitPrice: 50 },
      { description: 'تحليل دم', quantity: 1, unitPrice: 30 },
    ],
    discounts: 5,
    insurance: 0,
    total: 75,
    paymentStatus: 'مدفوعة',
    paymentMethod: 'نقدي',
    notes: 'تم الدفع بالكامل.',
  },
  {
    id: 2,
    invoiceNumber: 'INV002',
    patientName: 'سامي خالد',
    serviceDate: '2025-07-18',
    services: [
      { description: 'عملية جراحية بسيطة', quantity: 1, unitPrice: 500 },
      { description: 'أدوية بعد العملية', quantity: 1, unitPrice: 75 },
    ],
    discounts: 0,
    insurance: 100,
    total: 475,
    paymentStatus: 'معلقة',
    paymentMethod: 'بنكي',
    notes: 'بانتظار تحويل التأمين.',
  },
  {
    id: 3,
    invoiceNumber: 'INV003',
    patientName: 'علياء محمود',
    serviceDate: '2025-08-01',
    services: [
      { description: 'جلسة علاج طبيعي', quantity: 2, unitPrice: 40 },
    ],
    discounts: 0,
    insurance: 0,
    total: 80,
    paymentStatus: 'مدفوعة',
    paymentMethod: 'بطاقة ائتمانية',
    notes: 'تم دفع الفاتورة.'
  }
];

// تم تعديل المكون ليقبل اسم المريض كخاصية (prop)
const PatientInvoices = ({ patientName }) => {
  const [invoices, setInvoices] = useState([]);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [viewMode, setViewMode] = useState('list');
  
  useEffect(() => {
    // تصفية الفواتير لعرض فواتير المريض الحالي فقط بناءً على الخاصية
    const patientInvoices = mockInvoices.filter(
      (invoice) => invoice.patientName === patientName
    );
    setInvoices(patientInvoices);
  }, [patientName]); // إضافة patientName كـ dependency للتحديث عند تغيره

  const handleViewInvoice = (invoice) => {
    setSelectedInvoice(invoice);
    setViewMode('view');
  };

  const handleCloseView = () => {
    setSelectedInvoice(null);
    setViewMode('list');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-semibold text-gray-800 mb-6">فواتيري</h3>

      {invoices.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead>
              <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
                <th className="py-3 px-6 text-right">رقم الفاتورة</th>
                <th className="py-3 px-6 text-right">تاريخ الخدمة</th>
                <th className="py-3 px-6 text-right">الإجمالي</th>
                <th className="py-3 px-6 text-right">الحالة</th>
                <th className="py-3 px-6 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 text-sm font-light">
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-3 px-6 text-right whitespace-nowrap">{invoice.invoiceNumber}</td>
                  <td className="py-3 px-6 text-right whitespace-nowrap">{invoice.serviceDate}</td>
                  <td className="py-3 px-6 text-right whitespace-nowrap">{invoice.total.toFixed(2)} $</td>
                  <td className="py-3 px-6 text-right whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      invoice.paymentStatus === 'مدفوعة' ? 'bg-green-200 text-green-800' :
                      invoice.paymentStatus === 'معلقة' ? 'bg-yellow-200 text-yellow-800' :
                      'bg-red-200 text-red-800'
                    }`}>
                      {invoice.paymentStatus}
                    </span>
                  </td>
                  <td className="py-3 px-6 text-center whitespace-nowrap">
                    <button
                      onClick={() => handleViewInvoice(invoice)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-colors duration-200"
                    >
                      عرض التفاصيل
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center text-gray-500 py-4">
          لا يوجد لديك فواتير حالياً.
        </div>
      )}

      {viewMode === 'view' && selectedInvoice && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-2xl text-right relative">
            <h4 className="text-2xl font-semibold text-gray-800 mb-6">تفاصيل الفاتورة: {selectedInvoice.invoiceNumber}</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <p><strong>اسم المريض:</strong> {selectedInvoice.patientName}</p>
              <p><strong>تاريخ الخدمة:</strong> {selectedInvoice.serviceDate}</p>
              <p><strong>حالة الدفع:</strong> <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  selectedInvoice.paymentStatus === 'مدفوعة' ? 'bg-green-200 text-green-800' :
                  selectedInvoice.paymentStatus === 'معلقة' ? 'bg-yellow-200 text-yellow-800' :
                  'bg-red-200 text-red-800'
                }`}>{selectedInvoice.paymentStatus}</span></p>
              <p><strong>طريقة الدفع:</strong> {selectedInvoice.paymentMethod || 'غير محدد'}</p>
            </div>

            <h5 className="text-lg font-semibold text-gray-700 mb-3">الخدمات المقدمة:</h5>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-gray-50 border border-gray-200 rounded-lg">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 uppercase text-xs leading-normal">
                    <th className="py-2 px-4 text-right">الوصف</th>
                    <th className="py-2 px-4 text-right">الكمية</th>
                    <th className="py-2 px-4 text-right">سعر الوحدة</th>
                    <th className="py-2 px-4 text-right">الإجمالي</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 text-sm font-light">
                  {selectedInvoice.services.map((service, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="py-2 px-4 text-right">{service.description}</td>
                      <td className="py-2 px-4 text-right">{service.quantity}</td>
                      <td className="py-2 px-4 text-right">{service.unitPrice.toFixed(2)} $</td>
                      <td className="py-2 px-4 text-right">{(service.quantity * service.unitPrice).toFixed(2)} $</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="text-left space-y-2 mb-6">
              <p><strong>الخصومات:</strong> {selectedInvoice.discounts.toFixed(2)} $</p>
              <p><strong>التأمين:</strong> {selectedInvoice.insurance.toFixed(2)} $</p>
              <p className="text-xl font-bold text-blue-800">الإجمالي الكلي: {selectedInvoice.total.toFixed(2)} $</p>
            </div>

            <p className="mb-6"><strong>ملاحظات:</strong> {selectedInvoice.notes || 'لا توجد ملاحظات.'}</p>

            <div className="flex justify-end">
              <button
                onClick={handleCloseView}
                className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors duration-200"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientInvoices;
