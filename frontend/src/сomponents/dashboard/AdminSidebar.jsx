import React from "react";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function AdminSidebar({ activeSection, setActiveSection }) {
  const { userName, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    logout();
    navigate("/login");
  };

  // ✅ Роль USER: вместо админского меню — заглушка "Личный кабинет в разработке" + выход
  if (role === "user") {
    return (
      <div className="w-64 bg-white shadow-md relative min-h-screen">
        <div className="p-4 border-b">
          <h1 className="text-xl font-bold text-gray-800">Личный кабинет</h1>
          <p className="text-sm text-gray-600">
            Привет, {userName}!<br />
            <span className="text-gray-400 text-xs">Роль: {role}</span>
          </p>
        </div>

        <div className="p-4">
          <div className="rounded-lg border bg-gray-50 p-4 text-gray-700">
            <div className="font-semibold">Личный кабинет в разработке</div>
            <div className="mt-1 text-sm text-gray-600">
              Скоро здесь появятся ваши функции и данные.
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 w-64 p-4 border-t">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
          >
            Выйти
          </button>
        </div>
      </div>
    );
  }

  const navItem = (section, icon, label) => (
    <button
      onClick={() => setActiveSection(section)}
      className={`w-full text-left px-6 py-3 flex items-center space-x-3 transition ${
        activeSection === section
          ? "bg-blue-50 text-blue-700 border-r-4 border-blue-500"
          : "text-gray-700 hover:bg-gray-50"
      }`}
    >
      <span>{icon}</span>
      <span>{label}</span>
    </button>
  );

  return (
    <div className="w-64 bg-white shadow-md relative min-h-screen">
      <div className="p-4 border-b">
        <h1 className="text-xl font-bold text-gray-800">
          Панель администратора
        </h1>
        <p className="text-sm text-gray-600">
          Привет, {userName}!<br />
          <span className="text-gray-400 text-xs">Роль: {role}</span>
        </p>
      </div>

      <nav className="mt-4">
        {["admin", "manager"].includes(role) && navItem("users", "👥", "Пользователи")}
        {["admin", "manager"].includes(role) && navItem("requestspage", "💼", "Заявки")}
        {["admin", "manager"].includes(role) && navItem("cars", "🚗", "Машины")}
        {["admin", "manager"].includes(role) && navItem("testdrives", "🧭", "Тест-драйвы")}
        {["admin", "manager"].includes(role) && navItem("deals", "💼", "Сделки")}
        {["admin", "manager"].includes(role) && navItem("payments", "💳", "История платежей")}
        {role === "admin" && navItem("auditlogs", "🧾", "История действий")}
        {role === "admin" && navItem("account", "🔒", "Сменить пароль")}
      </nav>

      <div className="absolute bottom-0 w-64 p-4 border-t">
        <button
          onClick={handleLogout}
          className="w-full px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
        >
          Выйти
        </button>
      </div>
    </div>
  );
}
