import React, { useEffect, useState } from "react";
import { apiRequest, API_URL } from "../utils/api";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const STATUSES = [
  { value: "available", label: "Доступен" },
  { value: "reserved", label: "Зарезервировано" },
  { value: "sold", label: "Продано" },
];

export default function CarManagement() {
  const { role } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortStatus, setSortStatus] = useState(""); // пусто = без фильтра
  const [cars, setCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [carSpecs, setCarSpecs] = useState([]);
  const [carImages, setCarImages] = useState([]); // 🔹 фото машин
  const [specForm, setSpecForm] = useState({ name: "", value: "" });

  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    year: "",
    price: "",
    color: "",
    mileage: "",
    status: "available",
    description: "",
  });
  const [error, setError] = useState("");

  // 🔹 Защита маршрута
  useEffect(() => {
    if (!["admin", "manager"].includes(role)) {
      navigate("/dashboard");
    }
  }, [role, navigate]);

  // 🔹 Загрузка машин
  useEffect(() => {
    fetchCars();
  }, []);

  useEffect(() => {
    if (selectedCar) {
      loadCarSpecs(selectedCar.id);
      loadCarImages(selectedCar.id);
    }
  }, [selectedCar]);

  const fetchCars = async () => {
    try {
      const data = await apiRequest("/cars");
      setCars(data);
    } catch (err) {
      console.error("Ошибка при загрузке машин:", err);
      setError("Не удалось загрузить список автомобилей");
    }
  };
  const filteredCars = cars
    .filter((car) => {
      const query = searchQuery.toLowerCase();
      return (
        car.brand.toLowerCase().includes(query) ||
        car.model.toLowerCase().includes(query) ||
        car.year.toString().includes(query) ||
        car.price.toString().includes(query) ||
        car.color?.toLowerCase().includes(query) ||
        car.status?.toLowerCase().includes(query) ||
        car.mileage?.toString().includes(query) ||
        car.description?.toLowerCase().includes(query)
      );
    })
    .filter((car) => (sortStatus ? car.status === sortStatus : true));

  const loadCarSpecs = async (carId) => {
    try {
      const specs = await apiRequest(`/car-specs/car/${carId}`);
      setCarSpecs(specs);
    } catch (err) {
      console.error("Ошибка загрузки характеристик:", err);
    }
  };

  const loadCarImages = async (carId) => {
    try {
      const images = await apiRequest(`/car-images/car/${carId}`);
      setCarImages(images);
    } catch (err) {
      console.error("Ошибка загрузки фото:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSpecChange = (e) => {
    const { name, value } = e.target;
    setSpecForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const payload = {
      brand: formData.brand,
      model: formData.model,
      year: Number(formData.year),
      price: Number(formData.price),
      color: formData.color || null,
      mileage: formData.mileage ? Number(formData.mileage) : null,
      status: formData.status,
      description: formData.description || null,
    };

    try {
      if (selectedCar) {
        const updated = await apiRequest(
          `/cars/${selectedCar.id}`,
          "PATCH",
          payload
        );
        setCars((prev) =>
          prev.map((car) => (car.id === selectedCar.id ? updated : car))
        );
      } else {
        const newCar = await apiRequest("/cars", "POST", payload);
        setCars((prev) => [...prev, newCar]);
      }

      setFormData({
        brand: "",
        model: "",
        year: "",
        price: "",
        color: "",
        mileage: "",
        status: "available",
        description: "",
      });
      setSelectedCar(null);
      setCarSpecs([]);
      setCarImages([]);
    } catch (err) {
      setError(err.message || "Ошибка при сохранении");
    }
  };

  const handleEdit = (car) => {
    setSelectedCar(car);
    setFormData({
      brand: car.brand || "",
      model: car.model || "",
      year: car.year || "",
      price: car.price || "",
      color: car.color || "",
      mileage: car.mileage || "",
      status: car.status || "available",
      description: car.description || "",
    });
    loadCarSpecs(car.id);
    loadCarImages(car.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Удалить автомобиль?")) return;
    try {
      await apiRequest(`/cars/${id}`, "DELETE");

      // После успешного удаления обновляем данные
      await fetchCars(); // 🔄 снова загрузим список машин

      // Если удалённая машина была выбрана — очистим форму
      if (selectedCar?.id === id) {
        setSelectedCar(null);
        setCarSpecs([]);
        setCarImages([]);
      }
    } catch (err) {
      console.error("Ошибка при удалении:", err);
      setError("Ошибка при удалении");
    }
  };

  // 🔹 Работа с характеристиками
  const handleAddSpec = async (e) => {
    e.preventDefault();

    const name = specForm.name.trim();
    const value = specForm.value.trim();
    const carId = selectedCar?.id;

    if (!carId || !name || !value) {
      alert("Все поля обязательны");
      return;
    }

    try {
      const payload = {
        specName: specForm.name.trim(),
        specValue: specForm.value.trim(),
        carId: Number(selectedCar.id),
      };

      const newSpec = await apiRequest("/car-specs", "POST", payload);
      setCarSpecs((prev) => [...prev, newSpec]);
      setSpecForm({ name: "", value: "" });
    } catch (err) {
      alert("Не удалось добавить: " + (err.message || "проверьте данные"));
    }
  };

  const handleUpdateSpec = async (specId, name, value) => {
    try {
      const updated = await apiRequest(`/car-specs/${specId}`, "PATCH", {
        specName: name,
        specValue: value,
      });
      setCarSpecs((prev) => prev.map((s) => (s.id === specId ? updated : s)));
    } catch {
      alert("Ошибка при обновлении характеристики");
    }
  };

  const handleDeleteSpec = async (specId) => {
    if (!window.confirm("Удалить характеристику?")) return;
    try {
      await apiRequest(`/car-specs/${specId}`, "DELETE");
      setCarSpecs((prev) => prev.filter((s) => s.id !== specId));
    } catch {
      alert("Ошибка при удалении характеристики");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">
        {selectedCar ? "Редактировать автомобиль" : "Добавить новый автомобиль"}
      </h2>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 rounded shadow"
      >
        <input
          type="text"
          name="brand"
          placeholder="Марка"
          value={formData.brand}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          name="model"
          placeholder="Модель"
          value={formData.model}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="number"
          name="year"
          placeholder="Год выпуска"
          min="1900"
          max="2030"
          value={formData.year}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Цена (в рублях)"
          min="1"
          value={formData.price}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          name="color"
          placeholder="Цвет"
          value={formData.color}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="number"
          name="mileage"
          placeholder="Пробег (км)"
          min="0"
          value={formData.mileage}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          {STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        <textarea
          name="description"
          placeholder="Описание"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 rounded md:col-span-2"
          rows="3"
        />
        <button
          type="submit"
          className="md:col-span-2 bg-blue-600 text-white rounded p-2"
        >
          {selectedCar ? "Сохранить изменения" : "Добавить автомобиль"}
        </button>
      </form>

      {/* 🔹 Характеристики */}
      {selectedCar && (
        <>
          <div className="mt-8 p-4 bg-white rounded shadow">
            <h3 className="text-xl font-semibold mb-4">Характеристики</h3>
            <form
              onSubmit={handleAddSpec}
              className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4"
            >
              <input
                type="text"
                name="name"
                placeholder="Название"
                value={specForm.name}
                onChange={handleSpecChange}
                className="border p-2 rounded"
                required
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  name="value"
                  placeholder="Значение"
                  value={specForm.value}
                  onChange={handleSpecChange}
                  className="border p-2 rounded flex-1"
                  required
                />
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-3 rounded"
                >
                  +
                </button>
              </div>
            </form>

            {carSpecs.length === 0 ? (
              <p className="text-gray-500">Нет характеристик</p>
            ) : (
              carSpecs.map((spec) => (
                <div
                  key={spec.id}
                  className="flex items-center justify-between p-2 bg-gray-50 rounded mb-2"
                >
                  <div>
                    <strong>{spec.specName}:</strong> {spec.specValue}
                  </div>
                  <div className="space-x-2">
                    <button
                      onClick={() => {
                        const newName = prompt("Новое название", spec.specName);
                        const newValue = prompt(
                          "Новое значение",
                          spec.specValue
                        );
                        if (newName && newValue) {
                          handleUpdateSpec(spec.id, newName, newValue);
                        }
                      }}
                      className="text-yellow-600 hover:text-yellow-800"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDeleteSpec(spec.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      🗑
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* 🔹 Фото автомобиля */}
          <div className="mt-8 p-4 bg-white rounded shadow">
            <h3 className="text-xl font-semibold mb-4">
              Фотографии автомобиля
            </h3>

            {/* Загрузка */}
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const fileInput = e.target.elements.image;
                const file = fileInput.files[0];
                if (!file) return alert("Выберите файл!");

                const formData = new FormData();
                formData.append("image", file);
                formData.append("carId", selectedCar.id);
                formData.append("isMain", false);

                try {
                  const res = await fetch(`${API_URL}/car-images/upload`, {
                    method: "POST",
                    body: formData,
                  });
                  if (!res.ok) throw new Error("Ошибка при загрузке файла");
                  const newImage = await res.json();
                  setCarImages((prev) => [...prev, newImage]);
                  fileInput.value = "";
                } catch (err) {
                  alert("Ошибка: " + err.message);
                }
              }}
              className="flex items-center gap-2 mb-4"
            >
              <input
                type="file"
                name="image"
                accept="image/*"
                className="border p-2 rounded"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-3 py-1 rounded"
              >
                📤 Загрузить
              </button>
            </form>

            {/* Список фото */}
            {carImages.length === 0 ? (
              <p className="text-gray-500">Нет фотографий</p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {carImages.map((img) => (
                  <div
                    key={img.id}
                    className="relative border rounded overflow-hidden"
                  >
                    <img
                      src={`${API_URL}${img.imageUrl}`}
                      alt="car"
                      className="w-full h-32 object-cover"
                    />
                    {img.isMain && (
                      <span className="absolute top-1 left-1 bg-green-600 text-white text-xs px-2 py-0.5 rounded">
                        Главное
                      </span>
                    )}
                    <div className="absolute bottom-1 right-1 flex gap-1">
                      {!img.isMain && (
                        <button
                          onClick={async () => {
                            await apiRequest(`/car-images/${img.id}`, "PATCH", {
                              isMain: true,
                            });
                            loadCarImages(selectedCar.id);
                          }}
                          className="bg-yellow-500 text-white text-xs px-2 py-0.5 rounded"
                        >
                          ⭐
                        </button>
                      )}
                      <button
                        onClick={async () => {
                          if (!window.confirm("Удалить фото?")) return;
                          try {
                            await apiRequest(`/car-images/${img.id}`, "DELETE");
                            loadCarImages(selectedCar.id); // 🔄 обновляем список с сервера
                          } catch (err) {
                            alert(`Ошибка при удалении фото ${err}`);
                          }
                        }}
                        className="bg-red-600 text-white text-xs px-2 py-0.5 rounded"
                      >
                        🗑
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* Список машин */}
      <h3 className="text-xl font-semibold mt-8 mb-4">Список автомобилей</h3>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Поиск по всем полям..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <select
          value={sortStatus}
          onChange={(e) => setSortStatus(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Все статусы</option>
          {STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <table className="w-full bg-white shadow rounded overflow-hidden">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2">ID</th>
            <th className="p-2">Марка</th>
            <th className="p-2">Модель</th>
            <th className="p-2">Год</th>
            <th className="p-2">Цена</th>
            <th className="p-2">Цвет</th>
            <th className="p-2">Статус</th>
            <th className="p-2">Пробег</th>
            <th className="p-2">Описание</th>
            <th className="p-2 text-right">Действия</th>
          </tr>
        </thead>
        <tbody>
          {filteredCars.map((car) => (
            <tr key={car.id} className="border-t">
              {selectedCar?.id === car.id ? (
                // 🔹 Режим редактирования
                <>
                  <td className="p-2">{car.id}</td>
                  <td className="p-2">
                    <input
                      type="text"
                      name="brand"
                      value={formData.brand}
                      onChange={handleChange}
                      className="border p-1 rounded w-full"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="text"
                      name="model"
                      value={formData.model}
                      onChange={handleChange}
                      className="border p-1 rounded w-full"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="number"
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                      className="border p-1 rounded w-full"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      className="border p-1 rounded w-full"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="text"
                      name="color"
                      value={formData.color}
                      onChange={handleChange}
                      className="border p-1 rounded w-full"
                    />
                  </td>
                  <td className="p-2">
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="border p-1 rounded w-full"
                    >
                      {STATUSES.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-2">
                    <input
                      type="number"
                      name="mileage"
                      value={formData.mileage}
                      onChange={handleChange}
                      className="border p-1 rounded w-full"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="text"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      className="border p-1 rounded w-full"
                    />
                  </td>
                  <td className="p-2 text-right space-x-2">
                    <button
                      onClick={handleSubmit}
                      className="px-3 py-1 bg-green-600 text-white rounded text-sm"
                    >
                      💾 Сохранить
                    </button>
                    <button
                      onClick={() => {
                        setSelectedCar(null);
                        setFormData({
                          brand: "",
                          model: "",
                          year: "",
                          price: "",
                          color: "",
                          mileage: "",
                          status: "available",
                          description: "",
                        });
                      }}
                      className="px-3 py-1 bg-gray-400 text-white rounded text-sm"
                    >
                      ❌ Отмена
                    </button>
                  </td>
                </>
              ) : (
                // 🔹 Обычный режим (просмотр)
                <>
                  <td className="p-2">{car.id}</td>
                  <td className="p-2">{car.brand}</td>
                  <td className="p-2">{car.model}</td>
                  <td className="p-2">{car.year}</td>
                  <td className="p-2">{car.price?.toLocaleString()} ₽</td>
                  <td className="p-2">{car.color}</td>
                  <td className="p-2">
                    {STATUSES.find((s) => s.value === car.status)?.label ||
                      car.status}
                  </td>
                  <td className="p-2">{car.mileage}</td>
                  <td className="p-2">{car.description}</td>
                  <td className="p-2 text-right space-x-2">
                    <button
                      onClick={() => handleEdit(car)}
                      className="px-3 py-1 bg-yellow-500 text-white rounded text-sm"
                    >
                      ✏️ Редактировать
                    </button>
                    <button
                      onClick={() => handleDelete(car.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded text-sm"
                    >
                      🗑 Удалить
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
