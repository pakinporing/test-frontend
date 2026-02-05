import { Outlet } from 'react-router';

export default function MainLayout() {
  return (
    <>
      <div>เฮดเด้อออ</div>
      <main className="p-8">
        <Outlet />
      </main>
    </>
  );
}
