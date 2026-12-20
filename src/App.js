import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './styles/style.css'

import Sidebar from './components/Sidebar'

import Dashboard from './components/Dashboard';
import TeamLoad from './components/TeamLoad'
import TaskList from './components/TaskList'

function App() {
  const [employees, setEmployees] = useState([{
    id: "1", name: "Иван", role: "AN", resources: [
      { quarter: "Q1 2027", hours: 10 },
      { quarter: "Q2 2027", hours: 360 }
    ]
  },
  {
    id: "2", name: "Александр", role: "FE", resources: [
      { quarter: "Q1 2027", hours: 10 },
      { quarter: "Q2 2027", hours: 360 }
    ]
  },
  {
    id: "3", name: "Василий", role: "BE", resources: [
      { quarter: "Q1 2027", hours: 10 },
      { quarter: "Q2 2027", hours: 360 }
    ]
  },
  ])
  const [tasks, setTasks] = useState([{
    id: 1,
    name: "Авторизация пользователей",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "Запланировано"
  },
  {
    id: 2,
    name: "Личный кабинет пользователя",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "Готово"
  },
  {
    id: 3,
    name: "Интеграция с платёжной системой",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "В работе"
  },
  {
    id: 4,
    name: "Разработка главной страницы",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "Готово к планированию"
  },
  {
    id: 5,
    name: "Настройка ролей пользователей",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "Блок-фактор"
  },
  {
    id: 6,
    name: "Разработка страницы профиля",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "Запланировано"
  },
  {
    id: 7,
    name: "Восстановление пароля",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "Готово"
  },
  {
    id: 8,
    name: "Добавление уведомлений",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "В работе"
  },
  {
    id: 9,
    name: "Настройка базы данных",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "Запланировано"
  },
  {
    id: 10,
    name: "Разработка административной панели",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "Готово к планированию"
  },
  {
    id: 11,
    name: "Добавление поиска по задачам",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "Готово"
  },
  {
    id: 12,
    name: "Реализация фильтрации",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "В работе"
  },
  {
    id: 13,
    name: "Разработка системы отчётов",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "Запланировано"
  },
  {
    id: 14,
    name: "Интеграция с внешним API",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "Блок-фактор"
  },
  {
    id: 15,
    name: "Оптимизация производительности",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "Готово"
  },
  {
    id: 16,
    name: "Разработка мобильной версии",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "Запланировано"
  },
  {
    id: 17,
    name: "Добавление экспорта данных",
    link: "Ссылка",
    quarter: "Q1 2027",
    status: "Готово к планированию"
  },
  {
    id: 18,
    name: "Настройка прав доступа",
    link: "Ссылка",
    quarter: "Q2 2027",
    status: "В работе"
  },
  {
    id: 19,
    name: "Разработка календаря задач",
    link: "Ссылка",
    quarter: "Q2 2027",
    status: "Готово"
  },
  {
    id: 20,
    name: "Добавление комментариев",
    link: "Ссылка",
    quarter: "Q2 2027",
    status: "Запланировано"
  },
  {
    id: 21,
    name: "Реализация истории изменений",
    link: "Ссылка",
    quarter: "Q3 2027",
    status: "Готово к планированию"
  },
  {
    id: 22,
    name: "Разработка панели аналитики",
    link: "Ссылка",
    quarter: "Q3 2027",
    status: "В работе"
  },
  {
    id: 23,
    name: "Настройка резервного копирования",
    link: "Ссылка",
    quarter: "Q3 2027",
    status: "Запланировано"
  },
  {
    id: 24,
    name: "Добавление двухфакторной авторизации",
    link: "Ссылка",
    quarter: "Q4 2027",
    status: "Блок-фактор"
  },
  {
    id: 25,
    name: "Подготовка системы к релизу",
    link: "Ссылка",
    quarter: "Q4 2027",
    status: "Готово"
  }]);
  return (
    <BrowserRouter>
      <div className="App">
        <div className="content">
          <Sidebar />

          {/* Здесь React Router будет показывать нужную страницу */}
          <Routes>
            <Route path="/" element={<Dashboard tasks={tasks} />} />
            <Route path="/tasks" element={<TaskList tasks={tasks} setTasks={setTasks} employees={employees} />} />
            <Route path="/team" element={<TeamLoad employees={employees} setEmployees={setEmployees} />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;