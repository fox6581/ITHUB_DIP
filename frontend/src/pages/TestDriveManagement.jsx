import React, { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../utils/api";

const RESULT_LABELS = {
  scheduled: "Запланирован",
  completed: "Завершён",
  canceled: "Отменён",
};

const RESULT_COLORS = {
  scheduled: "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
  canceled: "bg-red-100 text-red-800",
};

export default function TestDriveManagement() {
  const { role } = useAuth();
  const navigate = useNavigate();

  const [testDrives, setTestDrives] = useState([]);
  const [cars, setCars] = useState([]);
  const [users, setUsers] = useState([]);
  const [managers, setManagers] = useState([]);

  const [selectedTestDrive, setSelectedTestDrive] = useState(null);
  const [formData, setFormData] = useState({
    carId: "",
    userId: "",
    managerId: "",
    date: "",
    result: "scheduled",
    comment: "",
  });
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");

  // 🔹 Только для менеджеров и админов
  useEffect(() => {
    if (!["admin", "manager"].includes(role)) {
      navigate("/dashboard");
    }
  }, [role, navigate]);

  // 🔹 Загрузка данных
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [drives, allUsers, allCars] = await Promise.all([
        apiRequest("/test-drives"), // настоящие тест-драйвы
        apiRequest("/auth/users"),
        apiRequest("/cars"),
      ]);

      setTestDrives(drives);
      setUsers(allUsers);
      setCars(allCars);
      setManagers(
        allUsers.filter(
          (u) => u.roles?.includes("manager") || u.roles?.includes("admin")
        )
      );
    } catch (err) {
      setError(`Ошибка загрузки данных: ${err}`);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const payload = {
      carId: Number(formData.carId),
      userId: Number(formData.userId),
      managerId: Number(formData.managerId),
      date: formData.date,
      result: formData.result,
      comment: formData.comment || null,
    };

    try {
      if (selectedTestDrive) {
        const updated = await apiRequest(
          `/test-drives/${selectedTestDrive.id}`,
          "PATCH",
          payload
        );
        setTestDrives((prev) =>
          prev.map((td) => (td.id === selectedTestDrive.id ? updated : td))
        );
      } else {
        const newTestDrive = await apiRequest("/test-drives", "POST", payload);

        setTestDrives((prev) => [...prev, newTestDrive]);
      }
      await loadData();
      setFormData({
        carId: "",
        userId: "",
        managerId: "",
        date: "",
        result: "scheduled",
        comment: "",
      });
      setSelectedTestDrive(null);
    } catch (err) {
      setError(err.message || "Ошибка сохранения");
    }
  };

  const handleEdit = (testDrive) => {
    setSelectedTestDrive(testDrive);
    setFormData({
      carId: testDrive.carId,
      userId: testDrive.userId,
      managerId: testDrive.managerId,
      date: testDrive.date.split("T")[0], // формат YYYY-MM-DD
      result: testDrive.result,
      comment: testDrive.comment || "",
    });
  };

  // const handleDelete = async (id) => {
  //   if (!window.confirm("Удалить тест-драйв?")) return;
  //   try {
  //     await apiRequest(`/test-drives/${id}`, "DELETE");
  //     setTestDrives((prev) => prev.filter((td) => td.id !== id));
  //     if (selectedTestDrive?.id === id) setSelectedTestDrive(null);
  //   } catch (err) {
  //     setError(`Ошибка удаления ${err}`);
  //   }
  // };

  const filteredDrives = testDrives.filter((td) => {
    if (filter === "all") return true;
    return td.result === filter;
  });

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">
        {selectedTestDrive
          ? "Редактировать тест-драйв"
          : "Назначить тест-драйв"}
      </h2>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 rounded shadow"
      >
        <select
          name="carId"
          value={formData.carId}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Выберите автомобиль</option>
          {cars.map((car) => (
            <option key={car.id} value={car.id}>
              {car.brand} {car.model} ({car.year})
            </option>
          ))}
        </select>

        <select
          name="userId"
          value={formData.userId}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Выберите клиента</option>
          {users
            .filter(
              (u) =>
                !u.roles?.includes("admin") && !u.roles?.includes("manager")
            )
            .map((user) => (
              <option key={user.id} value={user.id}>
                {user.name || user.email}
              </option>
            ))}
        </select>

        <select
          name="managerId"
          value={formData.managerId}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Выберите менеджера</option>
          {managers.map((manager) => (
            <option key={manager.id} value={manager.id}>
              {manager.name || manager.email}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <select
          name="result"
          value={formData.result}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="scheduled">Запланирован</option>
          <option value="completed">Завершён</option>
          <option value="canceled">Отменён</option>
        </select>

        <textarea
          name="comment"
          placeholder="Комментарий"
          value={formData.comment}
          onChange={handleChange}
          className="border p-2 rounded md:col-span-2"
          rows="2"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded md:col-span-2"
        >
          {selectedTestDrive ? "Сохранить изменения" : "Назначить тест-драйв"}
        </button>
      </form>

      {/* Фильтр */}
      <div className="mt-6 flex gap-2">
        <button
          onClick={() => setFilter("all")}
          className={`px-3 py-1 rounded ${
            filter === "all" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          Все
        </button>
        <button
          onClick={() => setFilter("scheduled")}
          className={`px-3 py-1 rounded ${
            filter === "scheduled" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          Запланировано
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={`px-3 py-1 rounded ${
            filter === "completed" ? "bg-green-600 text-white" : "bg-gray-200"
          }`}
        >
          Завершено
        </button>
        <button
          onClick={() => setFilter("canceled")}
          className={`px-3 py-1 rounded ${
            filter === "canceled" ? "bg-red-600 text-white" : "bg-gray-200"
          }`}
        >
          Отменено
        </button>
      </div>

      {/* Список тест-драйвов */}
      <h3 className="text-xl font-semibold mt-6 mb-4">Список тест-драйвов</h3>
      <table className="w-full bg-white shadow rounded overflow-hidden">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2">ID</th>
            <th className="p-2">Автомобиль</th>
            <th className="p-2">Клиент</th>
              <th className="p-2">Телефон</th>
            <th className="p-2">Менеджер</th>
            <th className="p-2">Дата</th>
             <th className="p-2">Коментарии</th>
            <th className="p-2">Статус</th>
            <th className="p-2">Действия</th>
          </tr>
        </thead>
        <tbody>
          {filteredDrives.map((td) => (
            <tr key={td.id} className="border-t">
              <td className="p-2">{td.id}</td>
              <td className="p-2">
                {td.car?.brand} {td.car?.model}
              </td>
              <td className="p-2">{td.user?.name || td.user?.email}</td>
              <div className="p-2 text-sm text-gray-500">{td.user?.phone || "—"}</div>
              <td className="p-2">{td.manager?.name || td.manager?.email}</td>
          
              <td className="p-2">{new Date(td.date).toISOString().split("T")[0]}</td>
              <td className="p-2">{td?.comment || "-"}</td>
              <td className="p-2">
                <span
                  className={`px-2 py-0.5 text-xs rounded-full ${
                    RESULT_COLORS[td.result]
                  }`}
                >
                  {RESULT_LABELS[td.result]}
                </span>
              </td>
              <td className="p-2 space-x-2">
                <button
                  onClick={() => handleEdit(td)}
                  className="px-2 py-1 bg-yellow-500 text-white rounded text-sm"
                >
                  ✏️
                </button>
                {/* <button
                  onClick={() => handleDelete(td.id)}
                  className="px-2 py-1 bg-red-600 text-white rounded text-sm"
                >
                  🗑
                </button> */}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
