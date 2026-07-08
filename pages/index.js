import Link from "next/link";
import { useState } from "react";
import { prisma } from "../lib/prisma";
import NoticeCard from "../components/NoticeCard";
import ConfirmDialog from "../components/ConfirmDialog";

export async function getServerSideProps() {
 
  const notices = await prisma.notice.findMany({
    orderBy: [{ priority: "desc" }, { publishDate: "desc" }],
  });

  return {
    props: { notices: JSON.parse(JSON.stringify(notices)) },
  };
}

export default function Home({ notices: initialNotices }) {
  const [notices, setNotices] = useState(initialNotices);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  async function confirmDelete() {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/notices/${pendingDelete.id}`, { method: "DELETE" });
      if (res.ok) {
        setNotices((prev) => prev.filter((n) => n.id !== pendingDelete.id));
      }
    } finally {
      setDeleting(false);
      setPendingDelete(null);
    }
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-brand-100 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <div>
  <p className="font-display text-2xl font-semibold text-ink">
    Reno Platforms
  </p>
  <h1 className="text-sm font-medium uppercase tracking-wide text-brand-500">Notice Board</h1>
</div>
          <Link
            href="/notices/new"
            className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
          >
            + Add notice
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {notices.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <p className="text-slate-500">No notices yet.</p>
            <Link href="/notices/new" className="mt-2 inline-block text-sm font-medium text-brand-500">
              Post the first one →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {notices.map((notice) => (
              <NoticeCard key={notice.id} notice={notice} onDeleteRequest={setPendingDelete} />
            ))}
          </div>
        )}
      </main>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete this notice?"
        message={
          pendingDelete
            ? `"${pendingDelete.title}" will be permanently removed. This can't be undone.`
            : ""
        }
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
        busy={deleting}
      />
    </div>
  );
}
