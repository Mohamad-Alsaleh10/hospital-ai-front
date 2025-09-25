import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash, FileText, Calendar, User, Stethoscope, Loader, Pill as PillIcon, User as UserIcon, MessageSquare } from 'lucide-react';
import api from '../../services/api';
import { PiBellSimple } from 'react-icons/pi';

const DoctorPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [patients, setPatients] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [newPrescription, setNewPrescription] = useState({
    patient_id: '',
    medicine_ids: [],
    quantity: '',
    notes: '',
  });
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [prescriptionsRes, patientsRes, medicinesRes] = await Promise.all([
          api.get('/prescriptions'),
          api.get('/patients'),
          api.get('/medicines'),
        ]);

        if (prescriptionsRes.data.status === 'success') {
          setPrescriptions(prescriptionsRes.data.prescriptions);
        } else {
          setError(prescriptionsRes.data.message || 'حدث خطأ أثناء جلب الوصفات الطبية.');
        }

        if (patientsRes.data.status === 'success') {
          setPatients(patientsRes.data.patients);
        }

        if (medicinesRes.data.status === 'success') {
          setMedicines(medicinesRes.data.medicines);
        }

      } catch (err) {
        console.error('Failed to fetch data:', err);
        setError('تعذر الاتصال بالخادم. يرجى المحاولة مرة أخرى لاحقًا.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, options } = e.target;
    if (type === 'select-multiple') {
      const selectedOptions = Array.from(options)
        .filter(option => option.selected)
        .map(option => option.value);
      setNewPrescription(prevState => ({
        ...prevState,
        medicine_ids: selectedOptions,
      }));
    } else {
      setNewPrescription(prevState => ({
        ...prevState,
        [name]: value
      }));
    }
  };

  const handleAddPrescription = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMessage(null);
    try {
      await api.post('/prescriptions', newPrescription);
      setSuccessMessage('تمت إضافة الوصفة بنجاح.');
      const updatedPrescriptionsRes = await api.get('/prescriptions');
      if (updatedPrescriptionsRes.data.status === 'success') {
        setPrescriptions(updatedPrescriptionsRes.data.prescriptions);
      }
      setNewPrescription({ patient_id: '', medicine_ids: [], quantity: '', notes: '' });
      setIsAdding(false);
    } catch (err) {
      setError('فشل إضافة الوصفة. تأكد من إدخال جميع البيانات المطلوبة.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !prescriptions.length) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader className="animate-spin text-blue-500" size={48} />
        <span className="mr-4 text-xl font-semibold text-gray-700">جاري تحميل البيانات...</span>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md min-h-[80vh]">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-blue-800">وصفات الأدوية</h3>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition-colors duration-200"
        >
          <Plus size={20} className="ml-2" />
          {isAdding ? 'إلغاء' : 'إضافة وصفة جديدة'}
        </button>
      </div>

      {successMessage && (
        <div className="bg-green-100 text-green-700 p-3 rounded-md mb-4 text-center">
          {successMessage}
        </div>
      )}
      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-center">
          {error}
        </div>
      )}

      {isAdding && (
        <div className="bg-gray-50 p-6 rounded-lg shadow-inner mb-6">
          <h4 className="text-xl font-semibold text-gray-700 mb-4">إضافة وصفة جديدة</h4>
          <form onSubmit={handleAddPrescription}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-1">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="patient_id">
                  اسم المريض
                </label>
                <select
                  id="patient_id"
                  name="patient_id"
                  value={newPrescription.patient_id}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  required
                >
                  <option value="" disabled>اختر المريض</option>
                  {patients.map(patient => (
                    <option key={patient.id} value={patient.id}>
                      {patient.user.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-1">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="medicine_ids">
                  الأدوية
                </label>
                <select
                  id="medicine_ids"
                  name="medicine_ids"
                  multiple
                  value={newPrescription.medicine_ids}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-32"
                  required
                >
                  {medicines.map(medicine => (
                    <option key={medicine.id} value={medicine.id}>
                      {medicine.name}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-gray-500 mt-1">يمكنك اختيار أكثر من دواء بالضغط على `Ctrl` أو `Cmd`.</p>
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="quantity">
                الكمية/الجرعة
              </label>
              <input
                type="text"
                id="quantity"
                name="quantity"
                value={newPrescription.quantity}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="مثال: حبة واحدة يومياً لمدة أسبوع"
                required
              />
            </div>
            <div className="mt-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="notes">
                ملاحظات
              </label>
              <textarea
                id="notes"
                name="notes"
                value={newPrescription.notes}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                rows="3"
                placeholder="أضف ملاحظات إضافية هنا..."
              ></textarea>
            </div>
            <div className="flex items-center justify-end mt-6">
              <button
                type="submit"
                className={`flex items-center px-6 py-2 rounded-lg text-white font-semibold transition-colors duration-200 ${
                  loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                }`}
                disabled={loading}
              >
                {loading ? <Loader size={20} className="animate-spin ml-2" /> : <Plus size={20} className="ml-2" />}
                {loading ? 'جاري الإضافة...' : 'إضافة الوصفة'}
              </button>
            </div>
          </form>
        </div>
      )}

      {prescriptions.length === 0 && !loading && !isAdding ? (
        <div className="text-center p-8 text-gray-500">
          <p className="text-lg">لا يوجد لديك وصفات طبية لعرضها في الوقت الحالي.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {prescriptions.map((prescription) => (
            <div
              key={prescription.id}
              className="bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-200 transition-transform transform hover:scale-105"
            >
              <div className="flex items-center mb-3 text-blue-600">
                <FileText size={20} className="ml-2" />
                <span className="font-semibold">وصفة رقم: {prescription.id}</span>
              </div>
              <div className="flex items-center mb-3 text-gray-600">
                <User size={20} className="ml-2" />
                <span className="font-medium">المريض: {prescription.patient.user.name}</span>
              </div>
              <div className="flex items-center mb-3 text-gray-600">
                <Stethoscope size={20} className="ml-2" />
                <span className="font-medium">الطبيب: {prescription.doctor.user.name}</span>
              </div>
              <div className="flex items-center mb-3 text-gray-600">
                <Calendar size={20} className="ml-2" />
                <span className="font-medium">التاريخ: {prescription.issue_date}</span>
              </div>
              <div className="mt-4">
                <div className="flex items-center text-gray-700 mb-2 font-bold">
                  <PiBellSimple size={20} className="ml-2" />
                  <span>الأدوية:</span>
                </div>
                <ul className="list-disc pr-6">
                  {prescription.medicines.map((medicine) => (
                    <li key={medicine.id} className="text-sm text-gray-800">
                      {medicine.name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DoctorPrescriptions;
