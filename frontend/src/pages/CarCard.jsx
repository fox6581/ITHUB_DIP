import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { apiRequest, API_URL } from "../utils/api";

export default function CarCard() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [images, setImages] = useState([]);
  const [specs, setSpecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", phone: "", comment: "" });
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadCar();
  }, [id]);

  const loadCar = async () => {
    try {
      const carData = await apiRequest(`/cars/${id}`);
      const carImages = await apiRequest(`/car-images/car/${id}`);
      const carSpecs = await apiRequest(`/car-specs/car/${id}`);
      setCar(carData);
      setImages(carImages);
      setSpecs(carSpecs);
    } catch (err) {
      setError(`Ошибка при загрузке автомобиля ${err}` );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.name.trim() || !form.phone.trim()) {
      setError("Введите имя и телефон");
      return;
    }

    try {
      await apiRequest("/requests", "POST", {
        carId: Number(id),
        ...form,
      });
      setSuccess("Заявка успешно отправлена! Мы свяжемся с вами.");
      setForm({ name: "", phone: "", comment: "" });
    } catch (err) {
      setError(`Ошибка при загрузке автомобиля ${err}` );
    }
  };

  if (loading) return <div className="p-6 text-center">Загрузка...</div>;
  if (error) return <div className="p-6 text-center text-red-600">{error}</div>;
  if (!car) return <div className="p-6 text-center">Автомобиль не найден</div>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Фото */}
      {images.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {images.map((img) => (
            <img
              key={img.id}
              src={`${API_URL}${img.imageUrl}`}
              alt={car.model}
              className={`rounded shadow ${img.isMain ? "md:col-span-2" : ""}`}
            />
          ))}
        </div>
      )}

      {/* Инфо */}
      <h1 className="text-3xl font-bold mb-2">
        {car.brand} {car.model}
      </h1>
      <p className="text-gray-600 mb-4">
        {car.year} г. • {car.color} • {car.mileage?.toLocaleString()} км
      </p>

      <div className="text-2xl font-semibold mb-6">
        {car.price?.toLocaleString()} ₽
      </div>

      {/* Характеристики */}
      {specs.length > 0 && (
        <div className="bg-gray-50 p-4 rounded-lg shadow mb-6">
          <h3 className="text-lg font-semibold mb-2">Характеристики</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {specs.map((s) => (
              <li key={s.id}>
                <strong>{s.specName}:</strong> {s.specValue}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Описание */}
      {car.description && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-2">Описание</h3>
          <p className="text-gray-700">{car.description}</p>
        </div>
      )}

      {/* Форма заявки */}
      <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto">
        <h3 className="text-xl font-semibold mb-4">
          Оставить заявку на автомобиль
        </h3>
        {success && <p className="text-green-600 mb-2">{success}</p>}
        {error && <p className="text-red-600 mb-2">{error}</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            name="name"
            placeholder="Ваше имя"
            value={form.name}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Телефон"
            value={form.phone}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <textarea
            name="comment"
            placeholder="Комментарий (необязательно)"
            value={form.comment}
            onChange={handleChange}
            className="border p-2 rounded"
            rows="3"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            📩 Отправить заявку
          </button>
        </form>
      </div>
    </div>
  );
}
