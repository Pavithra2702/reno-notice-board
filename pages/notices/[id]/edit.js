import Link from "next/link";
import { prisma } from "../../../lib/prisma";
import NoticeForm from "../../../components/NoticeForm";

export async function getServerSideProps({ params }) {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return { notFound: true };
  }

  const notice = await prisma.notice.findUnique({ where: { id } });
  if (!notice) {
    return { notFound: true };
  }

  return {
    props: { notice: JSON.parse(JSON.stringify(notice)) },
  };
}

export default function EditNotice({ notice }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-brand-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
          <Link href="/" className="text-sm text-brand-500 hover:underline">
            ← Back to notices
          </Link>
          <h1 className="mt-2 font-display text-2xl font-semibold text-ink">Edit notice</h1>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <NoticeForm initialNotice={notice} noticeId={notice.id} />
      </main>
    </div>
  );
}
