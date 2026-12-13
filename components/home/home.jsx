"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Pagination from "../pagination/pagination";

const Home = ({ initialWorkers, initialPagination }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [sort, setSort] = useState(
    searchParams.get("sortby") || "",
  );
  const [search, setSearch] = useState(
    searchParams.get("search") || "",
  );

  useEffect(() => {
    setSort(searchParams.get("sortby") || "");
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  const handleRoute = (id) => {
    router.push(`/profile/${id}`);
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const query = new URLSearchParams();
    const trimmedSearch = search.trim();

    if (sort) query.set("sortby", sort);
    if (trimmedSearch) query.set("search", trimmedSearch);

    const queryString = query.toString();
    router.push(queryString ? `/home?${queryString}` : "/home");
  };

  return (
    <main className="bg-light d-flex flex-column h-auto">
      <div style={{ backgroundColor: "#5e50a1" }}>
        <div className="container py-3">
          <p className="h2 font-weight-bold text-white">Top Jobs</p>
        </div>
      </div>

      <div className="container my-5">
        <form
          className="input-group bg-white d-flex align-items-center rounded-lg p-2 shadow"
          onSubmit={handleSearch}
        >
          <input
            type="search"
            className="form-control border-0"
            placeholder="Search..."
            aria-label="Search"
            aria-describedby="Search input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="input-group-append mx-2">
            <select
              className="custom-select border-0"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option className="text-muted" value="">
                Sort
              </option>
              <option value="name">Name</option>
              <option value="skills">Skill</option>
              <option value="city">Location</option>
              <option value="last_work">Freelance</option>
              <option value="worker_jobdesk">Fulltime</option>
            </select>
          </div>
          <button
            className="btn text-white"
            type="submit"
            style={{
              backgroundColor: "#5e50a1",
            }}
          >
            Search
          </button>
        </form>
      </div>

      <div className="container pb-5">
        <div className="row mx-n2">
          {initialWorkers.map((data, i) => (
            <div key={i} className="col-sm-6 col-md-4 col-lg-3 p-2">
              <div
                className="bg-white rounded-lg p-3 shadow card btn-card"
                onClick={() => handleRoute(data?.user_id)}
              >
                <Image
                  src="/assets/home/profile.png"
                  alt="profile"
                  width={100}
                  height={100}
                  className="rounded mb-3"
                />
                <p className="h5 font-weight-bolder">{data?.name}</p>
                <p className="h6 text-muted">{data?.last_work}</p>
                <div className="d-flex mb-2">
                  <Image src="/assets/home/map-pin.png" alt="location" width={16} height={16} />
                  <p className="h6 text-muted ml-2">{data?.city}</p>
                </div>
                <div className="d-flex" style={{ gap: 8 }}>
                  {data?.skills
                    ?.split(", ")
                    .slice(0, 2)
                    .map((skill, i) => (
                      <div
                        key={i}
                        className="bg-warning text-white rounded px-2"
                      >
                        <p className="m-1">{skill}</p>
                      </div>
                    ))}
                  {data?.skills?.split(", ").length > 2 && (
                    <p className="h6 m-1 text-muted">
                      {data?.skills.split(", ").length - 2}+
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-1">
        <Pagination
          totalPages={initialPagination?.totalPage}
          currentPage={initialPagination?.currentPage}
        />
      </div>
    </main>
  );
};

export default Home;
