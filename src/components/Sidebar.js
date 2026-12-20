import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <div className="sidebar">

      <h2>Навигация</h2>
      <ul>
        <li><NavLink className={({ isActive }) => isActive ? "active" : ""} to="/">Главная</NavLink></li>
        <li><NavLink className={({ isActive }) => isActive ? "active" : ""} to="/tasks">Задачи</NavLink></li>
        <li><NavLink className={({ isActive }) => isActive ? "active" : ""} to="/team">Команда</NavLink></li>
      </ul>
    </div>
  )
}

export default Sidebar;