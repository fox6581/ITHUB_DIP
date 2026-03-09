// src/pages/RequestsPage.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const STATUS_LABELS = {
  new: "Новая",
  in_progress: "В работе",
  contacted: "Связались",
  rejected: "Отклонена",
  converted: "Переведена в сделку",
};

const STATUS_COLORS = {
  new: "bg-blue-100 text-blue-800",
  in_progress: "bg-yellow-100 text-yellow-800",
  contacted: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  converted: "bg-purple-100 text-purple-800",
};

export default function RequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusComment, setStatusComment] = useState("");

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      const data = await apiRequest("/requests");
      setRequests(data);
    } catch (err) {
      console.error("Ошибка загрузки заявок:", err);
      alert("Не удалось загрузить заявки");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    if (!window.confirm(`Изменить статус заявки #${id}?`)) return;

    try {
      const updated = await apiRequest(`/requests/${id}/status`, "PATCH", {
        status: newStatus,
        statusComment: statusComment.trim() || undefined,
      });
      setRequests((prev) =>
        prev.map((r) => (r.id === id ? updated : r))
      );
      setStatusComment(""); // сброс комментария после отправки
    } catch (err) {
      console.error("Ошибка обновления статуса:", err);
      alert("Не удалось обновить статус заявки");
    }
  };

  if (loading) {
    return <div className="p-6 text-center">Загрузка заявок...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Заявки от клиентов</h1>

      {requests.length === 0 ? (
        <p className="text-gray-500 text-center py-8">Нет заявок</p>
      ) : (
        <div className="space-y-4">
          {requests.map((req) => (
            <div
              key={req.id}
              className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                <div>
                  <h3 className="font-bold text-gray-900">
                    {req.name} — <span className="text-gray-600">{req.phone}</span>
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Авто: {req.car?.brand} {req.car?.model} ({req.car?.year})
                  </p>
                  {req.comment && (
                    <p className="text-sm text-gray-500 mt-1">
                      Комментарий клиента: {req.comment}
                    </p>
                  )}
                </div>
                <span
                  className={`px-2 py-1 text-xs rounded-full whitespace-nowrap ${
                    STATUS_COLORS[req.status]
                  }`}
                >
                  {STATUS_LABELS[req.status]}
                </span>
              </div>

              {req.manager && (
                <div className="mt-2 text-xs text-gray-500">
                  Менеджер: {req.manager.email}
                  {req.statusComment && ` — ${req.statusComment}`}
                </div>
              )}

              <div className="mt-3 flex flex-col sm:flex-row gap-2">
                <select
                  value={req.status}
                  onChange={(e) => handleStatusChange(req.id, e.target.value)}
                  className="text-sm border rounded px-2 py-1"
                >
                  <option value="new">Новая</option>
                  <option value="in_progress">В работе</option>
                  <option value="contacted">Связались</option>
                  <option value="rejected">Отклонена</option>
                  <option value="converted">Переведена в сделку</option>
                </select>

                <input
                  type="text"
                  placeholder="Комментарий (опционально)"
                  value={statusComment}
                  onChange={(e) => setStatusComment(e.target.value)}
                  className="text-sm border rounded px-2 py-1 flex-1 min-w-0"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}