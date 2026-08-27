import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6 text-center font-sans">
      <h1 className="text-4xl font-extrabold text-red-500 mb-2">404</h1>
      <h2 className="text-xl font-bold mb-4">Page Not Found</h2>
      <p className="text-xs text-zinc-400 max-w-xs mb-6">
        The requested page or dish could not be found.
      </p>
      <Link
        href="/menu"
        className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-red-600/30"
      >
        Return to Menu
      </Link>
    </div>
  );
}
