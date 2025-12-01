import TaskManager from "../components/TaskManager";

export default function TaskPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold">Tasks</h1>
      <p className="mt-2 text-gray-600">Add and manage tasks by category. Filter, edit, delete, and mark done.</p>
      <TaskManager />
    </section>
  );
}