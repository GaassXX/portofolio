import { Suspense } from "react";
import { MessagesInbox } from "@/components/admin/MessagesInbox";
import { getAdminMessages } from "@/lib/data/admin";

async function MessagesLoader() {
  const messages = await getAdminMessages();
  return <MessagesInbox initialMessages={messages} />;
}

export default function AdminMessagesPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
          Visitor Inquiries
        </p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          Messages
        </h1>
        <p className="mt-1 text-sm text-[#94A3B8]">
          Read contact submissions, manage read status, and reply directly via email.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="h-96 rounded-2xl border border-white/10 bg-[#0B1222]" />
        }
      >
        <MessagesLoader />
      </Suspense>
    </div>
  );
}
