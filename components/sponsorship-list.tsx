"use client";

import { useState } from "react";
import { SponsorshipSelectType } from "@/db/schema";

import { cn } from "@/lib/utils";
import {
  BuildingsIcon,
  EnvelopeSimpleIcon,
  UserIcon,
  CalendarIcon,
  TrashIcon,
  XIcon,
  ChatTextIcon,
} from "@phosphor-icons/react";
import { DeleteDialog } from "./delete-dialog";

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(date));
}

function formatRelative(date: Date) {
  const now = new Date();
  const diff = now.getTime() - new Date(date).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return `${Math.floor(days / 30)} months ago`;
}

export function SponsorshipList({
  sponsorships,
}: {
  sponsorships: SponsorshipSelectType[];
}) {
  const [showDeleteDialog, setShowDeleteDialog] = useState<boolean>(false);
  const [selected, setSelected] = useState<SponsorshipSelectType | null>(null);

  if (sponsorships.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center border border-dashed p-12">
        <div className="flex flex-col items-center gap-2 text-center">
          <ChatTextIcon className="size-10 text-muted-foreground/50" />
          <p className="text-sm font-medium text-muted-foreground">
            No sponsorship inquiries yet.
          </p>
          <p className="text-xs text-muted-foreground/70">
            Inquiries will appear here when sponsors submit requests.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-0 lg:grid-cols-[1fr_380px]">
      {/* Card Grid */}
      <div
        className={cn(
          "grid auto-rows-min grid-cols-1 gap-px bg-border p-px sm:grid-cols-2",
          selected && "hidden lg:grid",
        )}
      >
        {sponsorships.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelected(s)}
            className={cn(
              "group flex flex-col gap-3 bg-background p-4 text-left transition-colors hover:bg-muted/50",
              selected?.id === s.id && "bg-muted/50",
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex size-8 shrink-0 items-center justify-center bg-primary/10 text-primary">
                  <BuildingsIcon className="size-4" weight="duotone" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{s.company}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {s.name}
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-[10px] text-muted-foreground/70 tabular-nums">
                {formatRelative(s.createdAt)}
              </span>
            </div>

            <p className="line-clamp-2 text-xs text-muted-foreground leading-relaxed">
              {s.message}
            </p>

            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/60">
              <EnvelopeSimpleIcon className="size-3" />
              <span className="truncate">{s.email}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Detail Panel */}
      {selected && (
        <div className="border-l-0 border-t border-border bg-background lg:border-l lg:border-t-0">
          <div className="sticky top-12 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <h2 className="text-sm font-medium">Inquiry Details</h2>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="flex size-6 items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <XIcon className="size-4" />
              </button>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-5 p-4">
              {/* Company & Name */}
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center bg-primary/10 text-primary">
                  <BuildingsIcon className="size-5" weight="duotone" />
                </div>
                <div>
                  <p className="text-sm font-medium">{selected.company}</p>
                  <p className="text-xs text-muted-foreground">Company</p>
                </div>
              </div>

              {/* Fields */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2.5 text-sm">
                  <UserIcon className="size-4 shrink-0 text-muted-foreground" />
                  <span>{selected.name}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm">
                  <EnvelopeSimpleIcon className="size-4 shrink-0 text-muted-foreground" />
                  <a
                    href={`mailto:${selected.email}`}
                    className="text-primary hover:underline"
                  >
                    {selected.email}
                  </a>
                </div>
                <div className="flex items-center gap-2.5 text-sm">
                  <CalendarIcon className="size-4 shrink-0 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {formatDate(selected.createdAt)}
                  </span>
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  <ChatTextIcon className="size-3.5" />
                  Message
                </div>
                <div className="border border-border bg-muted/30 p-3">
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {selected.message}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 border-t border-border pt-4">
                <a
                  href={`mailto:${selected.email}?subject=Re: Sponsorship Inquiry from ${selected.company}`}
                  className="flex-1 flex items-center justify-center gap-2 bg-primary px-3 py-2 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  <EnvelopeSimpleIcon className="size-3.5" />
                  Reply via Email
                </a>
                <button
                  type="button"
                  onClick={() => setShowDeleteDialog(true)}
                  className="flex items-center justify-center gap-2 border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive hover:bg-destructive/20 transition-colors disabled:opacity-50"
                >
                  <TrashIcon className="size-3.5" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showDeleteDialog && selected && (
        <DeleteDialog
          showDialog={showDeleteDialog}
          setShowDialog={setShowDeleteDialog}
          onSuccess={setSelected}
          data={{
            id: selected.id,
          }}
        />
      )}
    </div>
  );
}
