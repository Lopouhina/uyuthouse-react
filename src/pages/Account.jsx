import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import "../styles/account.css";

export default function Account() {
  const {
    profile,
    updateProfile,
    resetProfile,
    notify
  } = useShop();

  const [form, setForm] = useState({ ...profile });
  const [editing, setEditing] = useState(false);

  const fileInput = useRef(null);

  const fields = [
    {
      name: "lastName",
      label: "Фамилия",
      type: "text"
    },
    {
      name: "firstName",
      label: "Имя",
      type: "text"
    },
    {
      name: "patronymic",
      label: "Отчество",
      type: "text"
    },
    {
      name: "birthDate",
      label: "Дата рождения",
      type: "date"
    },
    {
      name: "email",
      label: "Электронная почта",
      type: "email"
    },
    {
      name: "phone",
      label: "Номер телефона",
      type: "tel"
    },
    {
      name: "city",
      label: "Город",
      type: "text"
    },
    {
      name: "address",
      label: "Адрес доставки",
      type: "text"
    }
  ];

  const fullName = [
    profile.lastName,
    profile.firstName,
    profile.patronymic
  ].filter(Boolean).join(" ");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function handleAvatar(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      notify("Выберите изображение JPG, PNG или WebP.");
      return;
    }

    if (file.size > 1024 * 1024) {
      notify("Размер фотографии не должен превышать 1 МБ.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setForm((previous) => ({
        ...previous,
        avatar: reader.result
      }));
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  }

  function handleSave(event) {
    event.preventDefault();

    if (!form.firstName?.trim()) {
      notify("Укажите ваше имя.");
      return;
    }

    updateProfile(form);
    setEditing(false);

    notify("Данные профиля сохранены.");
  }

  function handleEdit() {
    setForm({ ...profile });
    setEditing(true);
  }

  function handleCancel() {
    setForm({ ...profile });
    setEditing(false);
  }

  function handleReset() {
    if (
      window.confirm(
        "Удалить все личные данные из профиля?"
      )
    ) {
      resetProfile();
      setEditing(false);
      notify("Данные профиля удалены.");
    }
  }

  const avatar = editing ? form.avatar : profile.avatar;

  return (
    <div className="react-account-page">

      <nav
        className="breadcrumbs"
        aria-label="Хлебные крошки"
      >
        <Link to="/">Главная</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Личный кабинет</span>
      </nav>

      <section className="react-account-heading">

        <span className="eyebrow">
          Ваше пространство
        </span>

        <h1>Личный кабинет</h1>

        <p>
          Управляйте личными данными и настройками профиля.
        </p>

      </section>

      <div className="react-account-layout">

        {/* Карточка пользователя */}

        <aside className="react-profile-card">

          <div className="react-profile-avatar">

            {avatar ? (
              <img
                src={avatar}
                alt="Фотография профиля"
                width="140"
                height="140"
              />
            ) : (
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="7" r="4" />
                <path d="M4 22v-2a8 8 0 0 1 16 0v2" />
              </svg>
            )}

          </div>

          {editing && (
            <div className="react-avatar-actions">

              <input
                ref={fileInput}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleAvatar}
                hidden
              />

              <button
                type="button"
                className="button button--secondary"
                onClick={() => fileInput.current?.click()}
              >
                Загрузить фото
              </button>

              {form.avatar && (
                <button
                  type="button"
                  className="react-account-text-button"
                  onClick={() =>
                    setForm((previous) => ({
                      ...previous,
                      avatar: ""
                    }))
                  }
                >
                  Удалить фото
                </button>
              )}

              <small>JPG, PNG, WebP. До 1 МБ.</small>

            </div>
          )}

          <h2>{fullName || "Гость"}</h2>

          <p>
            {profile.email || "Почта не указана"}
          </p>

          <span className="react-profile-status">
            {profile.firstName
              ? "Профиль заполнен"
              : "Новый пользователь"}
          </span>

        </aside>

        {/* Персональные данные */}

        <section className="react-account-details">

          <div className="react-account-details__heading">

            <h2>Личные данные</h2>

            {!editing && (
              <button
                type="button"
                className="button button--secondary"
                onClick={handleEdit}
              >
                Редактировать
              </button>
            )}

          </div>

          <form onSubmit={handleSave}>

            <div className="react-account-fields">

              {fields.map((field) => (
                <label key={field.name}>

                  {field.label}

                  {editing ? (
                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name] || ""}
                      onChange={handleChange}
                      required={field.name === "firstName"}
                      max={
                        field.type === "date"
                          ? new Date().toISOString().slice(0, 10)
                          : undefined
                      }
                    />
                  ) : (
                    <span className="react-account-value">
                      {profile[field.name] || "Не указано"}
                    </span>
                  )}

                </label>
              ))}

            </div>

            {editing && (
              <div className="react-account-actions">

                <button
                  type="submit"
                  className="button button--primary"
                >
                  Сохранить изменения
                </button>

                <button
                  type="button"
                  className="button button--secondary"
                  onClick={handleCancel}
                >
                  Отмена
                </button>

              </div>
            )}

          </form>

        </section>

      </div>

      {/* Управление личными данными */}

      <section className="react-account-security">

        <div>
          <h2>Управление данными</h2>

          <p>
            Ваши данные сохраняются локально в браузере
            и используются для заполнения формы заказа.
          </p>
        </div>

        <button
          type="button"
          className="react-account-danger"
          onClick={handleReset}
        >
          Удалить данные профиля
        </button>

      </section>

    </div>
  );
}