// import TodoList from '@/component/TodoList';
import dynamic from 'next/dynamic';

const TodoList = dynamic(() => import('@/component/TodoList'), {
  // ssr: false,
  loading: () => <p className="text-center">Cargando aplicación...</p>
});

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <TodoList />
    </div>
  );
}
