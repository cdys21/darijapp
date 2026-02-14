import { ConversationView } from "@/components/ConversationView";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col bg-slate-50">
            <header className="p-4 border-b bg-white flex justify-between items-center sticky top-0 z-10">
                <h1 className="font-bold text-xl">DarijApp 🇲🇦</h1>
            </header>
            <ConversationView />
        </main>
    )
}
