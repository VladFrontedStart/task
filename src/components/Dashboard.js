

function Dashboard({ tasks }) {
  const totalTasks = tasks.length; //всего задач
  const completedTasks = tasks.filter(
    (task) => task.status === "Готово").length; // задач в статусе "Готово"
  const blockedTasks = tasks.filter(
    (task) => task.status === "Блок-фактор").length; // задач в статусе "Готово"
  const completionPercent = (completedTasks / totalTasks) * 100; // процент
  return (
    <main className="dashboard">
      <h2>Общая статистика по задачам</h2>
      <div className="dashboard-stats">
        <div className="stat-card"><h3>Всего задач</h3>
          <p>{totalTasks}</p></div>
        <div className="stat-card"><h3>Выполнено</h3>
          <p>{completedTasks}</p></div>
        <div className="stat-card"><h3>Блок-фактор</h3>
          <p>{blockedTasks}</p></div>
        <div className="stat-card"><h3>Выполнение плана</h3>
          <p>{completionPercent.toFixed(1)}%</p></div>
      </div>
    </main>
  )
}

export default Dashboard;