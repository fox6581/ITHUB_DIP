import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Clock, Car } from "lucide-react";
import { apiRequest } from "../utils/api"; // твоя утилита для запросов

const Contacts = () => {
  const [cars, setCars] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    comment: "",
    carId: "",
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // 🔹 Загружаем список автомобилей
  useEffect(() => {
    const fetchCars = async () => {
      try {
        const data = await apiRequest("/cars"); // или /api/cars — в зависимости от твоего backend
        setCars(data);
      } catch (err) {
        console.error("Ошибка при загрузке автомобилей:", err);
      }
    };
    fetchCars();
  }, []);

  // 🔹 Обновление полей формы
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🔹 Отправка заявки
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    try {
      const payload = {
        name: formData.name,
        phone: formData.phone,
        comment: formData.comment,
        carId: Number(formData.carId), // обязательно число!
      };

      if (!payload.carId) {
        setError("Пожалуйста, выберите автомобиль.");
        return;
      }

      await apiRequest("/requests", "POST", payload);
      setSuccess(true);
      setFormData({ name: "", phone: "", comment: "", carId: "" });
    } catch (err) {
      console.error(err);
      setError("Ошибка при отправке заявки. Попробуйте позже.");
    }
  };

  return (
    <section id="contact" className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-12">
      <div className="max-w-4xl w-full bg-white shadow-lg rounded-2xl p-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Контактная информация
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Левая часть — контакты */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Phone className="text-blue-600" size={24} />
              <div>
                <p className="font-medium text-gray-900">Телефон</p>
                <p className="text-gray-600">+7 (999) 123-45-67</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Mail className="text-blue-600" size={24} />
              <div>
                <p className="font-medium text-gray-900">Email</p>
                <p className="text-gray-600">info@example.ru</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-blue-600" size={24} />
              <div>
                <p className="font-medium text-gray-900">Адрес</p>
                <p className="text-gray-600">г. Санкт-Петербург, Невский пр. 123</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Clock className="text-blue-600" size={24} />
              <div>
                <p className="font-medium text-gray-900">Режим работы</p>
                <p className="text-gray-600">Пн–Пт: 10:00–19:00</p>
              </div>
            </div>
          </div>

          {/* Правая часть — форма заявки */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 bg-gray-50 p-6 rounded-xl border border-gray-200 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Car className="text-blue-600" /> Оставить заявку
            </h3>

            {/* Выбор машины */}
            <select
              name="carId"
              value={formData.carId}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            >
              <option value="">Выберите автомобиль</option>
              {cars.map((car) => (
                <option key={car.id} value={car.id}>
                  {car.name || `${car.brand} ${car.model}`}
                </option>
              ))}
            </select>

            <input
              type="text"
              name="name"
              placeholder="Ваше имя"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Ваш телефон"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />

            <textarea
              name="comment"
              placeholder="Комментарий"
              rows="4"
              value={formData.comment}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            ></textarea>

            {success && (
              <div className="p-2 text-green-700 bg-green-100 rounded-md text-sm">
                ✅ Ваша заявка успешно отправлена!
              </div>
            )}
            {error && (
              <div className="p-2 text-red-700 bg-red-100 rounded-md text-sm">
                ❌ {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
            >
              Отправить
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
