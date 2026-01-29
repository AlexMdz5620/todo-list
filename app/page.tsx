// import TodoList from '@/component/TodoList';
// import dynamic from "next/dynamic";

import { FeaturesSection } from "@/components/layout/FeaturesSection";
import { HeroSection } from "@/components/layout/HeroSection";

// const TodoList = dynamic(() => import("@/component/TodoList"), {
//   // ssr: false,
//   loading: () => <p className="text-center">Cargando aplicación...</p>,
// });

export default function Home() {
  return (
    <>
      {/* <TodoList /> */}
      <HeroSection />
      <FeaturesSection />
    </>
  );
}
