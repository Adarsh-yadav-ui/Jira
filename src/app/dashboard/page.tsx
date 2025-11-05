import Link from "next/link";


export default function Page() {
  return (
    <div className="p-8">
      <Link href="/dashboard/workspace">Dashboard workspaces</Link>
      <h1 className="text-2xl font-bold">Dashboard Page</h1>
    </div>
  )
}
