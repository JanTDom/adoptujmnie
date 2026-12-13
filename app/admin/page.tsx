"use client";
import dynamic from "next/dynamic";
const AdminClient = dynamic(() => import("./AdminClient"), { ssr: false, loading: () => <div className="login">Ładowanie panelu…</div> });
export default function AdminPage() { return <AdminClient />; }
