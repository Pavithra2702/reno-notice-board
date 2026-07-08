import Link from "next/link";
import NoticeForm from "../../components/NoticeForm";

export default function NewNotice() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-brand-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
          <Link href="/" className="text-sm text-brand-500 hover:underline">
            ← Back to notices
          </Link>
          <h1 className="mt-2 font-display text-2xl font-semibold text-ink">Add notice</h1>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <NoticeForm />
      </main>
    </div>
  );
}
