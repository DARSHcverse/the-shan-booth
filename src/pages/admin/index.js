import Head from "next/head";
import Dashboard from "../../components/admin/Dashboard";
import { isAdminRequest } from "../../lib/analytics/server";

export async function getServerSideProps({ req, res }) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  if (!isAdminRequest(req)) {
    return { redirect: { destination: "/admin/login", permanent: false } };
  }
  return { props: {} };
}

export default function AdminPage() {
  return (
    <>
      <Head>
        <title>Analytics | The Shan Booth</title>
      </Head>
      <Dashboard />
    </>
  );
}
