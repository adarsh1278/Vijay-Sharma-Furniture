"use client";

import { useTransition } from "react";
import { Trash2, Loader2 } from "lucide-react";
import type { Enquiry } from "@/lib/products/types";
import { formatDate, cn } from "@/lib/utils";
import { updateEnquiryStatusAction, deleteEnquiryAction } from "@/lib/actions/enquiries";

const statuses: Enquiry["status"][] = ["new", "contacted", "closed"];

export function EnquiryRow({ enquiry }: { enquiry: Enquiry }) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex flex-wrap items-center gap-4 px-5 py-4">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-ink truncate">{enquiry.productName}</p>
        <p className="text-xs text-slate">
          Qty {enquiry.quantity} · {enquiry.intent === "buy" ? "Buy now" : "Enquiry"} · {formatDate(enquiry.createdAt)}
        </p>
      </div>

      <div className="flex items-center gap-1">
        {statuses.map((status) => (
          <button
            key={status}
            onClick={() => startTransition(async () => { await updateEnquiryStatusAction(enquiry.id, status); })}
            disabled={pending}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors disabled:opacity-60",
              enquiry.status === status ? "bg-ink text-paper" : "bg-mist text-slate hover:text-ink"
            )}
          >
            {status}
          </button>
        ))}
      </div>

      <button
        onClick={() => startTransition(async () => { await deleteEnquiryAction(enquiry.id); })}
        disabled={pending}
        className="flex h-8 w-8 items-center justify-center rounded-md text-slate hover:bg-mist hover:text-danger transition-colors disabled:opacity-60"
        aria-label="Delete enquiry"
      >
        {pending ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
      </button>
    </div>
  );
}
