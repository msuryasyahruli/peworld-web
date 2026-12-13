import AppNav from "../../components/header/AppNav";
import Home from "../../components/home/home";
import Footer from "../../components/footer/footer";

const SORT_FIELDS = new Set([
  "name",
  "skills",
  "city",
  "last_work",
  "worker_jobdesk",
]);

const getQueryValue = (value) =>
  Array.isArray(value) ? value[0] : value || "";

export default async function HomePage({ searchParams }) {
  const requestedPage = Number(getQueryValue(searchParams.page));
  const page =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const requestedSort = getQueryValue(searchParams.sortby);
  const sortby = SORT_FIELDS.has(requestedSort) ? requestedSort : "";
  const search = getQueryValue(searchParams.search).trim();
  const params = new URLSearchParams({ page: String(page), limit: "10" });

  if (sortby) params.set("sortby", sortby);
  if (search) params.set("search", search);

  const apiUrl = process.env.NEXT_PUBLIC_API;
  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_API must be configured to load workers");
  }

  const response = await fetch(
    `${apiUrl}/user/allworker?${params.toString()}`,
    { cache: "no-store" },
  );
  if (!response.ok) {
    throw new Error(`Unable to retrieve workers (${response.status})`);
  }

  const result = await response.json();
  if (result.statusCode !== 200) {
    throw new Error(result.message || "Unable to retrieve workers");
  }

  return (
    <>
      <AppNav />
      <Home
        initialWorkers={result.data}
        initialPagination={result.pagination}
      />
      <Footer />
    </>
  );
}
