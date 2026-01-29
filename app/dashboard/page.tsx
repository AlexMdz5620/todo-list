import dynamic from "next/dynamic";

const TodoList = dynamic(() => import("@/components/todos/TodoList"), {
  // ssr: false,
  loading: () => <p className="text-center">Cargando aplicación...</p>,
});

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <TodoList />
    </div>
  );
}
