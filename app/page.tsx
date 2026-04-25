// app/page.tsx
import Menu from "@/components/Menu";


export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-black">
      <div className="grow">
        <Menu />
      </div>
    </main>
  );
}