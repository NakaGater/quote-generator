import QuoteRoulette from "@/components/QuoteRoulette";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 py-16 dark:bg-black">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
          Random Quote Generator
        </h1>
        <p className="mt-3 text-lg text-zinc-500 dark:text-zinc-400">
          世界中の知恵を発見しよう
        </p>
      </header>
      <main className="w-full flex justify-center">
        <QuoteRoulette />
      </main>
    </div>
  );
}
