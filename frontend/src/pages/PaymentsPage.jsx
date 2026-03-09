import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const PAYMENT_TYPE_LABELS = {
  deposit: "Задаток",
  final: "Финальный платёж",
  refund: "Возврат",
};

export default function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);

  const [formData, setFormData] = useState({
    dealId: "",
    amount: "",
    paymentType: "final",
    date: new Date().toISOString().split("T")[0], // ← теперь date
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [paymentsData, dealsData] = await Promise.all([
          apiRequest("/payments"),
          apiRequest("/deals"),
        ]);
        setPayments(Array.isArray(paymentsData) ? paymentsData : []);
        setDeals(Array.isArray(dealsData) ? dealsData : []);
      } catch (err) {
        console.error("Ошибка загрузки данных:", err);
        setError("Не удалось загрузить платежи или сделки");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreate = () => {
    setSelectedPayment(null);
    setFormData({
      dealId: "",
      amount: "",
      paymentType: "final",
      date: new Date().toISOString().split("T")[0],
    });
    setShowForm(true);
  };

  const handleEdit = (payment) => {
    setSelectedPayment(payment);
    setFormData({
      dealId: payment.dealId,
      amount: payment.amount,
      paymentType: payment.paymentType,
      date: payment.date
        ? new Date(payment.date).toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0],
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { dealId, amount, paymentType, date } = formData;
    if (!dealId || !amount || !date) {
      alert("Заполните все обязательные поля");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        dealId: Number(dealId),
        amount: Number(amount),
        paymentType,
        date: new Date(date).toISOString(),
      };

      if (selectedPayment) {
        const updated = await apiRequest(
          `/payments/${selectedPayment.id}`,
          "PATCH",
          payload
        );
        const relatedDeal = deals.find((d) => d.id === updated.dealId);
        const enrichedPayment = relatedDeal
          ? { ...updated, deal: relatedDeal }
          : updated;
        setPayments((prev) =>
          prev.map((p) => (p.id === updated.id ? enrichedPayment : p))
        );
      } else {
        const newPayment = await apiRequest("/payments", "POST", payload);
        const relatedDeal = deals.find((d) => d.id === newPayment.dealId);
        const enrichedPayment = relatedDeal
          ? { ...newPayment, deal: relatedDeal }
          : newPayment;
        setPayments((prev) => [enrichedPayment, ...prev]);
      }

      setShowForm(false);
      alert(selectedPayment ? "Платёж обновлён!" : "Платёж создан!");
    } catch (err) {
      console.error("Ошибка сохранения платежа:", err);
      alert("Не удалось сохранить платёж. Проверьте данные.");
    } finally {
      setIsSubmitting(false);
    }
  };
//   const handleDelete = async (id) => {
//     if (!window.confirm("Удалить платёж?")) return;
//     try {
//       await apiRequest(`/payments/${id}`, "DELETE");
//       setPayments((prev) => prev.filter((p) => p.id !== id));
//     } catch (err) {
//       console.error("Ошибка удаления:", err);
//       alert("Ошибка при удалении платежа");
//     }
//   };

  const getDealInfo = (dealOrId) => {
    const deal =
      typeof dealOrId === "object"
        ? dealOrId
        : deals.find((d) => d.id === dealOrId);

    if (!deal) return "—";

    const carInfo = `${deal.car?.brand || ""} ${deal.car?.model || ""} (${
      deal.car?.year || "—"
    })`;
    const clientEmail = deal.client?.email || "—";
     const clientName = deal.client?.name || "—";
        const clientPhone = deal.client?.phone || "—";
    const managerEmail = deal.manager?.email || "—";

    return `${carInfo} | ${clientName} - ${clientEmail} - ${clientPhone} | ${managerEmail}`;
  };

  if (loading)
    return <div className="p-6 text-center">Загрузка платежей...</div>;
  if (error) return <div className="p-6 text-center text-red-600">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Платежи</h1>
        <button
          onClick={handleCreate}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          ➕ Добавить платёж
        </button>
      </div>

      {showForm && (
        <div className="mb-8 p-4 border rounded-lg bg-white shadow-sm">
          <h2 className="text-lg font-semibold mb-4">
            {selectedPayment ? "Редактировать платёж" : "Новый платёж"}
          </h2>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Сделка *
              </label>
              <select
                name="dealId"
                value={formData.dealId}
                onChange={handleInputChange}
                className="w-full border rounded p-2"
                required
              >
                <option value="">Выберите сделку</option>
                {deals.map((deal) => (
                  <option key={deal.id} value={deal.id}>
                    #{deal.id} — {deal.car?.brand} {deal.car?.model} (
                    {deal.car?.year}) — {deal.client?.email}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Сумма (₽) *
              </label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                className="w-full border rounded p-2"
                required
                min="0"
                step="0.01"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Тип платежа *
              </label>
              <select
                name="paymentType"
                value={formData.paymentType}
                onChange={handleInputChange}
                className="w-full border rounded p-2"
                required
              >
                <option value="deposit">Задаток</option>
                <option value="final">Финальный платёж</option>
                <option value="refund">Возврат</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Дата *
              </label>
              <input
                type="date"
                name="date" // ← имя поля date
                value={formData.date}
                onChange={handleInputChange}
                className="w-full border rounded p-2"
                required
              />
            </div>

            <div className="md:col-span-2 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Отмена
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-60"
              >
                {isSubmitting
                  ? "Сохранение..."
                  : selectedPayment
                  ? "Обновить"
                  : "Создать"}
              </button>
            </div>
          </form>
        </div>
      )}

      {payments.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          <p>Платежей пока нет</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border rounded-lg shadow-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  ID
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Сделка
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Сумма
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Тип
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Дата
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {payments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-mono">#{payment.id}</td>
                  <td className="px-4 py-3 text-sm">
                    {getDealInfo(payment.dealId)}
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold">
                    {payment.amount?.toLocaleString()} ₽
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {PAYMENT_TYPE_LABELS[payment.paymentType] ||
                      payment.paymentType}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">
                    {payment.date
                      ? new Date(payment.date).toLocaleDateString("ru-RU")
                      : "—"}
                  </td>
                  <td className="px-4 py-3 text-sm space-x-2">
                    <button
                      onClick={() => handleEdit(payment)}
                      className="text-blue-600 hover:text-blue-800 text-xs"
                    >
                      Редактировать
                    </button>
                    {/* <button
                      onClick={() => handleDelete(payment.id)}
                      className="text-red-600 hover:text-red-800 text-xs"
                    >
                      Удалить
                    </button> */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
