"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const Landing = () => {
  const router = useRouter();

  const testimoni = [
    {
      img: "/assets/landing-page/profile1.png",
      name: "Harry Styles",
      role: "Web Developer",
      description:
        "Peworld membantu saya menemukan proyek yang sesuai dengan keahlian saya. Platform ini sangat user-friendly dan memberikan banyak kesempatan kerja!",
    },
    {
      img: "/assets/landing-page/profile2.png",
      name: "Niall Horan",
      role: "Web Developer",
      description:
        "Saya sangat puas dengan layanan Peworld. Proses pencarian pekerjaan menjadi lebih mudah, dan saya bisa terhubung langsung dengan perusahaan terbaik.",
    },
    {
      img: "/assets/landing-page/profile3.png",
      name: "Louis Tomlinson",
      role: "Web Developer",
      description:
        "Dengan Peworld, saya mendapatkan pekerjaan impian saya dalam waktu singkat. Rekomendasi pekerjaannya sangat akurat dan sesuai dengan keahlian saya!",
    },
  ];

  return (
    <main>
      <section className="container">
        <section className="row my-4">
          <div className="col-md-6 d-flex align-items-center">
            <div>
              <p className="h2 font-weight-bold">
                The Best Talents for the 4.0 Revolution
              </p>
              <p className="text-muted">
                Together with us, bring innovation and change with the best
                capabilities in the industrial revolution era.
              </p>
              <button
                className="btn rounded text-white p-3 font-weight-bold"
                style={{
                  backgroundColor: "#5e50a1",
                }}
                onClick={() => router.push("/home")}
              >
                Start Now
              </button>
            </div>
          </div>
          <div className="col-md-6 p-3">
            <Image src="/assets/landing-page/landingImg1.png" alt="landing" width={600} height={400} className="w-100 h-100" />
          </div>
        </section>
        <section className="row flex-md-row-reverse my-4">
          <div className="col-md-6">
            <div style={{ marginTop: 30 }}>
              <p className="h2 font-weight-bold">
                Why Should You Look for Talents on Peworld?
              </p>
              {[
                "Access to thousands of quality professionals.",
                "Faster and more efficient recruitment process.",
                "Talents ready to work with various skills.",
                "Trusted platform with a high-security system.",
              ].map((data, i) => (
                <div key={i} className="d-flex">
                  <Image src="/assets/landing-page/tick 1.png" alt="tick" width={24} height={24} />
                  <p className="mx-3">{data}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="col-md-6">
            <Image src="/assets/landing-page/landingImg2.png" alt="talent" width={600} height={400} className="w-100 h-100" />
          </div>
        </section>
        <section className="row my-4">
          <div className="col-md-6 d-flex align-items-center">
            <div>
              <p className="h2 font-weight-bold">Skill Talent</p>
              <p className="text-muted">
                Various technology skills mastered by the best talents in their
                fields.
              </p>
              <div className="d-flex flex-wrap">
                {[
                  "Java",
                  "Kotlin",
                  "PHP",
                  "Javascript",
                  "Golang",
                  "C++",
                  "Ruby",
                  "10+ more skills",
                ].map((data, i) => (
                  <div key={i} className="d-flex w-50">
                    <Image src="/assets/landing-page/tick 2.png" alt="tick" width={24} height={24} />
                    <p className="mx-3">{data}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <Image src="/assets/landing-page/landingImg3.png" alt="skill talent" width={600} height={400} className="w-100 h-100" />
          </div>
        </section>
      </section>
      <section className="py-5 bg-light">
        <div className="container">
          <p className="h2 font-weight-bold text-center mb-4">
            Their Opinions About Peworld
          </p>
          <section className="row">
            {testimoni.map((data, i) => (
              <div key={i} className="col-lg-4 col-sm-6 my-2">
                <div className="h-100 d-flex align-items-center flex-column text-center bg-white rounded p-4 shadow">
                  <div
                    className="rounded-circle d-flex justify-content-center align-items-center m-3"
                    style={{
                      width: 140,
                      height: 140,
                      backgroundColor: "#fbb0175e",
                    }}
                  >
                    <Image src={data.img} alt="profile" width={140} height={140} />
                  </div>
                  <p className="h3 font-weight-bold">{data.name}</p>
                  <p className="h6 text-muted">{data.role}</p>
                  <p className="h6">{data.description}</p>
                </div>
              </div>
            ))}
          </section>
        </div>
      </section>
      <section className="container py-3 py-sm-5">
        <div
          className="d-flex p-4 p-md-5 align-items-center flex-column flex-sm-row"
          style={{
            backgroundColor: "#5e50a1",
            borderRadius: "40px 8px 40px 8px",
            gap: 8,
          }}
        >
          <p className="h2 text-white flex-1">
            Find the Best Talents for Your Business
          </p>
          <button
            className="btn btn-light font-weight-bold p-3"
            style={{ color: "#5e50a1" }}
            onClick={() => router.push("/home")}
          >
            Start Now
          </button>
        </div>
      </section>
    </main>
  );
};

export default Landing;
