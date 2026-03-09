import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const PAYMENT_METHOD_LABELS = {
  cash: "Наличные",
  credit: "Кредит",
  leasing: "Лизинг",
};

const STATUS_LABELS = {
  pending: "Ожидает",
  approved: "Одобрена",
  rejected: "Отклонена",
  completed: "Завершена",
};

const STATUS_COLORS = {
  pending: "bg-yellow-100 text-yellow-800",
  approved: "bg-blue-100 text-blue-800",
  rejected: "bg-red-100 text-red-800",
  completed: "bg-green-100 text-green-800",
};

// Проверка ролей
const hasRole = (user, roleName) => user.roles?.includes(roleName);

export default function DealsPage() {
  const [deals, setDeals] = useState([]);
  const [cars, setCars] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(""); // ← вот сюда
  const [createForm, setCreateForm] = useState({
    carId: "",
    clientId: "",
    managerId: "",
    priceFinal: "",
    paymentMethod: "cash",
    status: "pending",
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [dealsData, carsData, usersData] = await Promise.all([
          apiRequest("/deals"),
          apiRequest("/cars"),
          apiRequest("/auth/users"),
        ]);
        setDeals(Array.isArray(dealsData) ? dealsData : []);
        setCars(Array.isArray(carsData) ? carsData : []);
        setUsers(Array.isArray(usersData) ? usersData : []);
      } catch (err) {
        console.error("Ошибка загрузки данных:", err);
        setError("Не удалось загрузить данные. Проверьте консоль (F12).");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);



  const handleCreateChange = (e) => {
    const { name, value } = e.target;
    setCreateForm((prev) => ({ ...prev, [name]: value }));
  };

const handleCreateSubmit = async (e) => {
  e.preventDefault();
  const { carId, clientId, managerId, priceFinal } = createForm;
  if (!carId || !clientId || !managerId || !priceFinal) {
    alert("Заполните все обязательные поля");
    return;
  }

  setIsSubmitting(true);
  try {
    await apiRequest("/deals", "POST", {
      carId: Number(carId),
      clientId: Number(clientId),
      managerId: Number(managerId),
      priceFinal: Number(priceFinal),
      paymentMethod: createForm.paymentMethod,
      status: createForm.status,
    });

    // 🔁 ПЕРЕЗАГРУЗКА ВСЕХ ДАННЫХ
    const [dealsData, carsData, usersData] = await Promise.all([
      apiRequest("/deals"),
      apiRequest("/cars"),
      apiRequest("/auth/users"),
    ]);
    setDeals(Array.isArray(dealsData) ? dealsData : []);
    setCars(Array.isArray(carsData) ? carsData : []);
    setUsers(Array.isArray(usersData) ? usersData : []);

    setShowCreateForm(false);
    setCreateForm({
      carId: "",
      clientId: "",
      managerId: "",
      priceFinal: "",
      paymentMethod: "cash",
      status: "pending",
    });
    alert("Сделка успешно создана!");
  } catch (err) {
    console.error("Ошибка создания сделки:", err);
    alert("Не удалось создать сделку. Убедитесь, что выбранные авто и пользователи существуют.");
  } finally {
    setIsSubmitting(false);
  }
};

const handleUpdateStatus = async (id, newStatus) => {
  if (!window.confirm(`Изменить статус сделки #${id}?`)) return;
  try {
    await apiRequest(`/deals/${id}`, "PATCH", { status: newStatus });

    // 🔁 Перезагрузка
    const dealsData = await apiRequest("/deals");
    setDeals(Array.isArray(dealsData) ? dealsData : []);
  } catch {
    alert("Ошибка обновления статуса");
  }
};

// const handleDelete = async (id) => {
//   if (!window.confirm(`Удалить сделку #${id}?`)) return;
//   try {
//     await apiRequest(`/deals/${id}`, "DELETE");

//     // 🔁 Перезагрузка
//     const dealsData = await apiRequest("/deals");
//     setDeals(Array.isArray(dealsData) ? dealsData : []);
//   } catch {
//     alert("Ошибка удаления");
//   }
// };

  // ✅ Правильная фильтрация по roles (массив)
  const clients = users.filter((user) => hasRole(user, "user"));
  const managers = users.filter(
    (user) => hasRole(user, "manager") || hasRole(user, "admin")
  );

if (loading) return <div className="p-6 text-center">Загрузка сделок...</div>;
if (error) return <div className="p-6 text-center text-red-600">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Сделки</h1>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          {showCreateForm ? "Отменить" : "➕ Создать сделку"}
        </button>
      </div>

      {showCreateForm && (
        <div className="mb-8 p-4 border rounded-lg bg-white shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Новая сделка</h2>
          <form
            onSubmit={handleCreateSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {/* Автомобиль */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Автомобиль *
              </label>
              <select
                name="carId"
                value={createForm.carId}
                onChange={handleCreateChange}
                className="w-full border rounded p-2"
                required
              >
                <option value="">Выберите авто</option>
                {cars.length > 0 ? (
                  cars.map((car) => (
                    <option key={car.id} value={car.id}>
                      {car.brand} {car.model} ({car.year}) —{" "}
                      {car.price?.toLocaleString()} ₽
                    </option>
                  ))
                ) : (
                  <option disabled>Нет автомобилей</option>
                )}
              </select>
            </div>

            {/* Клиент (только с ролью "user") */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Покупатель *
              </label>
              <select
                name="clientId"
                value={createForm.clientId}
                onChange={handleCreateChange}
                className="w-full border rounded p-2"
                required
              >
                <option value="">Выберите клиента</option>
                {clients.length > 0 ? (
                  clients.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.email} {user.name ? `(${user.name})` : ""}
                    </option>
                  ))
                ) : (
                  <option disabled>Нет клиентов (роль "user")</option>
                )}
              </select>
            </div>

            {/* Менеджер (роль "manager" или "admin") */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Менеджер *
              </label>
              <select
                name="managerId"
                value={createForm.managerId}
                onChange={handleCreateChange}
                className="w-full border rounded p-2"
                required
              >
                <option value="">Выберите менеджера</option>
                {managers.length > 0 ? (
                  managers.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.email} {user.name ? `(${user.name})` : ""}
                      {hasRole(user, "admin") ? " 👑" : ""}
                    </option>
                  ))
                ) : (
                  <option disabled>Нет менеджеров/админов</option>
                )}
              </select>
            </div>

            {/* Цена */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Итоговая цена (₽) *
              </label>
              <input
                type="number"
                name="priceFinal"
                value={createForm.priceFinal}
                onChange={handleCreateChange}
                className="w-full border rounded p-2"
                required
                min="0"
                step="0.01"
              />
            </div>

            {/* Метод оплаты */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Метод оплаты
              </label>
              <select
                name="paymentMethod"
                value={createForm.paymentMethod}
                onChange={handleCreateChange}
                className="w-full border rounded p-2"
              >
                <option value="cash">Наличные</option>
                <option value="credit">Кредит</option>
                <option value="leasing">Лизинг</option>
              </select>
            </div>

            {/* Статус */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Статус
              </label>
              <select
                name="status"
                value={createForm.status}
                onChange={handleCreateChange}
                className="w-full border rounded p-2"
              >
                <option value="pending">Ожидает</option>
                <option value="approved">Одобрена</option>
                <option value="rejected">Отклонена</option>
                <option value="completed">Завершена</option>
              </select>
            </div>

            {/* Кнопки */}
            <div className="md:col-span-2 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Отмена
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-60"
              >
                {isSubmitting ? "Создание..." : "Создать сделку"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Таблица сделок */}
      {deals.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          <p>Сделок пока нет</p>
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
                  Авто
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Клиент
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Менеджер
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Цена
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Оплата
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Статус
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Создана
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {deals.map((deal) => (
                <tr key={deal.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-mono">#{deal.id}</td>
                  <td className="px-4 py-3 text-sm">
                    {deal.car
                      ? `${deal.car.brand} ${deal.car.model} (${deal.car.year})`
                      : `Авто ID: ${deal.carId}`}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {deal.client?.name || `ID: ${deal.client?.email}`}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {deal.manager?.name || `ID: ${deal.manager?.email}`}
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold">
                    {deal.priceFinal?.toLocaleString()} ₽
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {PAYMENT_METHOD_LABELS[deal.paymentMethod] ||
                      deal.paymentMethod}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        STATUS_COLORS[deal.status]
                      }`}
                    >
                      {STATUS_LABELS[deal.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">
                    {new Date(deal.createdAt).toLocaleDateString("ru-RU")}
                  </td>
                  <td className="px-4 py-3 text-sm space-x-2">
                    <select
                      value={deal.status}
                      onChange={(e) =>
                        handleUpdateStatus(deal.id, e.target.value)
                      }
                      className="text-xs border rounded px-2 py-1"
                    >
                      <option value="pending">Ожидает</option>
                      <option value="approved">Одобрена</option>
                      <option value="rejected">Отклонена</option>
                      <option value="completed">Завершена</option>
                    </select>
                    {/* <button
                      onClick={() => handleDelete(deal.id)}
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
