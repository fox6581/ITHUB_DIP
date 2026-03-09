import React from "react";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function UserDashboardContent() {
  const { userName, logout, role } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-start justify-center bg-gray-50 p-6">
      <div className="w-full max-w-xl bg-white rounded shadow p-6">
        <h2 className="text-2xl font-semibold text-gray-800">Личный кабинет</h2>
        <p className="mt-2 text-gray-600">
          Привет, {userName}! <span className="text-sm text-gray-400">Роль: {role}</span>
        </p>

        <div className="mt-6 rounded-lg border bg-gray-50 p-4 text-gray-700">
          <div className="font-semibold">Личный кабинет в разработке</div>
          <div className="mt-1 text-sm text-gray-600">Скоро здесь появятся ваши функции и данные.</div>
        </div>

        <div className="mt-6">
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
          >
            Выйти
          </button>
        </div>
      </div>
    </div>
  );
}
