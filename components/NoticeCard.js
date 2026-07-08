import Link from "next/link";

const CATEGORY_STYLES = {
  Exam: "bg-brand-100 text-brand-700",
  Event: "bg-amber-100 text-amber-800",
  General: "bg-slate-100 text-slate-700",
};

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function NoticeCard({ notice, onDeleteRequest }) {
  const isUrgent = notice.priority === "Urgent";

  return (
    <div
      className={`flex flex-col rounded-xl border bg-white shadow-sm transition hover:shadow-md ${
        isUrgent ? "border-urgent-500/40" : "border-slate-200"
      }`}
    >
      {notice.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={notice.image}
          alt=""
          className="h-36 w-full rounded-t-xl object-cover"
        />
      ) : null}

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_STYLES[notice.category]}`}
          >
            {notice.category}
          </span>
          {isUrgent && (
            <span className="flex items-center gap-1 rounded-full bg-urgent-50 px-2.5 py-0.5 text-xs font-semibold text-urgent-500">
              ● Urgent
            </span>
          )}
        </div>

        <h3 className="font-display text-lg font-semibold leading-snug text-ink">
          {notice.title}
        </h3>
        <p className="line-clamp-3 flex-1 text-sm text-slate-600">{notice.body}</p>

        <div className="flex items-center justify-between pt-2 text-xs text-slate-400">
          <span>Published {formatDate(notice.publishDate)}</span>
        </div>

        <div className="flex gap-2 pt-2">
          <Link
            href={`/notices/${notice.id}/edit`}
            className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-center text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDeleteRequest(notice)}
            className="flex-1 rounded-lg border border-urgent-500/30 px-3 py-1.5 text-sm font-medium text-urgent-500 hover:bg-urgent-50"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
