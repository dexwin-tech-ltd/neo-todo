import { Outlet } from "@tanstack/react-router";

export default function TodoPageLayout() {
  return (
    <main className='font-[Quicksand]'>

      <h1 className="text-2xl font-bold mx-auto w-fit mt-4">
        <span className='text-blue-400'>neo</span>
        <span>-todo</span>
      </h1>

      <Outlet />

    </main>
  )
}