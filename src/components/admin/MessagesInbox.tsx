"use client";

import {
  CheckCheck,
  CheckCircle2,
  Loader2,
  Mail,
  MailOpen,
  Reply,
  Trash2,
  X,
} from "lucide-react";
import { useState, useTransition } from "react";
import {
  deleteMessageAction,
  toggleMessageReadAction,
} from "@/actions/messages";
import { cn, formatDateTime } from "@/lib/utils";
import type { ContactMessage } from "@/types/database";

export function MessagesInbox({
  initialMessages,
}: {
  initialMessages: ContactMessage[];
}) {
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [selectedId, setSelectedId] = useState<string | null>(
    initialMessages[0]?.id ?? null
  );
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const selected = messages.find((m) => m.id === selectedId) ?? null;
  const unreadCount = messages.filter((m) => !m.is_read).length;

  const handleToggleRead = (msg: ContactMessage) => {
    const nextRead = !msg.is_read;
    setFeedback(null);
    startTransition(async () => {
      const res = await toggleMessageReadAction(msg.id, nextRead);
      if (res.success) {
        setMessages((prev) =>
          prev.map((item) =>
            item.id === msg.id ? { ...item, is_read: nextRead } : item
          )
        );
      }
      setFeedback(res.message);
    });
  };

  const handleDelete = (msg: ContactMessage) => {
    if (!window.confirm(`Delete message from "${msg.name}"?`)) return;
    setFeedback(null);
    startTransition(async () => {
      const res = await deleteMessageAction(msg.id);
      if (res.success) {
        setMessages((prev) => {
          const next = prev.filter((item) => item.id !== msg.id);
          if (selectedId === msg.id) {
            setSelectedId(next[0]?.id ?? null);
          }
          return next;
        });
      }
      setFeedback(res.message);
    });
  };

  if (messages.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#0B1222] p-14 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
          <Mail className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <p className="mt-4 text-sm font-semibold text-white">Inbox is empty</p>
        <p className="mt-1 text-xs text-[#64748B]">
          Incoming messages submitted from /contact will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0B1222] px-5 py-3.5">
        <div className="flex items-center gap-4 font-mono text-xs text-[#94A3B8]">
          <span>
            TOTAL:{" "}
            <strong className="text-white">
              {String(messages.length).padStart(2, "0")}
            </strong>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            <span>{unreadCount} Unread</span>
          </span>
        </div>

        {feedback && (
          <div className="inline-flex items-center gap-2 text-xs text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>{feedback}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-emerald-300/70 hover:text-emerald-200"
            >
              <X className="h-3 w-3" strokeWidth={1.75} />
            </button>
          </div>
        )}
      </div>

      {/* Modern Split View Inbox */}
      <div className="grid min-h-[520px] grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222] lg:grid-cols-12">
        {/* Left List */}
        <div className="divide-y divide-white/[0.06] border-b border-white/10 lg:col-span-5 lg:border-b-0 lg:border-r">
          {messages.map((msg) => {
            const active = msg.id === selectedId;
            return (
              <button
                key={msg.id}
                type="button"
                onClick={() => setSelectedId(msg.id)}
                className={cn(
                  "flex w-full flex-col gap-1 border-l-2 px-5 py-4 text-left transition-colors",
                  !msg.is_read
                    ? "border-l-[#2563EB]"
                    : "border-l-transparent",
                  active
                    ? "bg-[#0E172A]"
                    : "hover:bg-white/[0.025]"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    {!msg.is_read && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#3B82F6]" />
                    )}
                    <span
                      className={cn(
                        "truncate text-sm",
                        msg.is_read
                          ? "font-medium text-[#94A3B8]"
                          : "font-bold text-white"
                      )}
                    >
                      {msg.name}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-[#64748B]">
                    {formatDateTime(msg.created_at)}
                  </span>
                </div>

                <p
                  className={cn(
                    "truncate text-xs",
                    msg.is_read
                      ? "font-medium text-[#94A3B8]"
                      : "font-semibold text-white"
                  )}
                >
                  {msg.subject || "(No subject)"}
                </p>

                <p className="line-clamp-1 text-xs text-[#64748B]">
                  {msg.message}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Reading Pane */}
        <div className="flex flex-col justify-between bg-[#080E1E]/60 p-6 lg:col-span-7">
          {selected ? (
            <>
              <div className="space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                          selected.is_read
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                            : "border-blue-500/20 bg-blue-500/10 text-blue-400"
                        )}
                      >
                        {selected.is_read ? "Read" : "Unread"}
                      </span>
                      <span className="font-mono text-xs text-[#64748B]">
                        {formatDateTime(selected.created_at)}
                      </span>
                    </div>

                    <h2 className="mt-2.5 text-xl font-extrabold tracking-tight text-white">
                      {selected.subject || "(No subject)"}
                    </h2>

                    <p className="mt-1 text-xs text-[#94A3B8]">
                      From{" "}
                      <span className="font-semibold text-white">
                        {selected.name}
                      </span>{" "}
                      &lt;
                      <a
                        href={`mailto:${selected.email}`}
                        className="text-blue-400 hover:underline"
                      >
                        {selected.email}
                      </a>
                      &gt;
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => handleToggleRead(selected)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0B1222] px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-blue-500/40 disabled:opacity-60"
                    >
                      {isPending ? (
                        <Loader2
                          className="h-3.5 w-3.5 animate-spin"
                          strokeWidth={1.75}
                        />
                      ) : selected.is_read ? (
                        <Mail className="h-3.5 w-3.5 text-blue-400" strokeWidth={1.75} />
                      ) : (
                        <CheckCheck
                          className="h-3.5 w-3.5 text-emerald-400"
                          strokeWidth={1.75}
                        />
                      )}
                      <span>
                        {selected.is_read ? "Mark as Unread" : "Mark as Read"}
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => handleDelete(selected)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0B1222] px-3 py-2 text-xs font-semibold text-red-400 transition-colors hover:border-red-500/40 hover:bg-red-500/10 disabled:opacity-60"
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>

                {/* Message Body */}
                <div className="rounded-2xl border border-white/[0.08] bg-[#060B19]/70 p-5 text-sm leading-7 whitespace-pre-line text-[#F8FAFC]/90">
                  {selected.message}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#64748B]">
                  <MailOpen className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Direct Email Client</span>
                </span>
                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(
                    `Re: ${selected.subject || "Portfolio Inquiry"}`
                  )}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-500"
                >
                  <Reply className="h-4 w-4" strokeWidth={1.75} />
                  <span>Reply via Email</span>
                </a>
              </div>
            </>
          ) : (
            <div className="my-auto text-center text-xs text-[#64748B]">
              Select a message on the left to read its content.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
