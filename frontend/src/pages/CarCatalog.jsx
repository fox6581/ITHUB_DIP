import React, { useEffect, useState, useRef } from "react";
import { apiRequest, API_URL } from "../utils/api";
import { Send } from "lucide-react";
import Header from "../сomponents/header/Header";
import Footer from "../сomponents/footer/Footer";
import {  X } from "lucide-react";
import Contacts from "../сomponents/Contacts";
export default function CarCatalog() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCar, setSelectedCar] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", comment: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    loadCars();
  }, []);

  useEffect(() => {
    if (selectedCar) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [selectedCar]);

  const loadCars = async () => {
    try {
      const allCars = await apiRequest("/cars");
      const carsWithImages = await Promise.all(
        allCars.map(async (car) => {
          const images = await apiRequest(`/car-images/car/${car.id}`);
          const mainImage =
            images.find((img) => img.isMain) || images[0] || null;
          return { ...car, mainImage };
        })
      );
      setCars(carsWithImages);
    } catch (err) {
      console.error("Ошибка при загрузке:", err);
      setError("Не удалось загрузить автомобили");
    } finally {
      setLoading(false);
    }
  };

  const openModal = (car) => {
    setSelectedCar(car);
    setForm({ name: "", phone: "", comment: "" });
  };

  const closeModal = () => setSelectedCar(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      alert("Введите имя и телефон");
      return;
    }

    setIsSubmitting(true);
    try {
      await apiRequest("/requests", "POST", {
        carId: selectedCar.id,
        name: form.name,
        phone: form.phone,
        comment: form.comment,
      });
      alert("Заявка успешно отправлена 🚗");
      closeModal();
    } catch (err) {
      console.error("Ошибка при отправке:", err);
      alert("Ошибка при отправке заявки");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading)
    return <div className="text-center p-6 text-gray-600">Загрузка...</div>;
  if (error) return <div className="text-center p-6 text-red-600">{error}</div>;

  return (
    <div>
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          Каталог автомобилей
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {cars.map((car) => (
            <div
              key={car.id}
              className="bg-white border rounded-lg shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
            >
              <div className="h-24 overflow-hidden bg-gray-100">
                {car.mainImage ? (
                  <img
                    src={`${API_URL}${car.mainImage.imageUrl}`}
                    alt={car.model}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400 text-xs">
                    Нет фото
                  </div>
                )}
              </div>
              <div className="p-2 flex flex-col flex-grow">
                <h2 className="text-xs font-semibold text-gray-900 truncate">
                  {car.brand} {car.model}
                </h2>
                <p className="text-[11px] text-gray-500 mb-1">
                  {car.year} г. • {car.color || "—"}
                </p>
                <p className="text-blue-600 font-bold text-sm mb-2">
                  {car.price?.toLocaleString()} ₽
                </p>
                <button
                  onClick={() => openModal(car)}
                  className="rounded-md bg-gray-950/5 px-2.5 py-1.5 text-sm font-semibold text-gray-900 hover:bg-gray-950/10"
                >
                  📩 Отправить заявку
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Модальное окно */}
        <dialog
          ref={dialogRef}
          className="car-catalog-modal rounded-lg shadow-xl w-full max-w-md p-6 bg-white border border-gray-200"
          onClose={closeModal}
        >
          {selectedCar && (
            <>
              {/* Крестик для закрытия */}
              <button
                type="button"
                onClick={closeModal}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                aria-label="Закрыть"
              >
                <X size={20} />
              </button>

              <h2 className="text-lg font-bold text-gray-800 mb-4">
                Заявка на {selectedCar.brand} {selectedCar.model}
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700">
                    Имя
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700">
                    Телефон
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700">
                    Комментарий (необязательно)
                  </label>
                  <textarea
                    name="comment"
                    value={form.comment}
                    onChange={handleChange}
                    rows="3"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 flex items-center gap-1 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      "Отправка..."
                    ) : (
                      <>
                        Отправить <Send size={16} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </>
          )}
        </dialog>
      </main>
      <Contacts />
      <Footer />
    </div>
  );
}
