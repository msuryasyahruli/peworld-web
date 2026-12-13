"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";

const ProfileRecruiter = () => {
  const params = useParams();
  const [recruiter, setWorker] = useState([]);
  useEffect(() => {
    if (params.id) {
      axios
        .get(`${process.env.NEXT_PUBLIC_API}/recruiter/${params.id}`)
        .then((res) => {
          setWorker(res.data.data[0]);
        })
        .catch((err) => {
          console.log(err);
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  const [login, setLogin] = useState();
  useEffect(() => {
    const isLogin = localStorage.getItem("user_id");
    setLogin(isLogin);
  }, []);

  return (
    <div>
      <main style={{ backgroundColor: "#F6F7F8" }}>
        <div>
          <section
            style={{
              background:
                "linear-gradient( to bottom, #5e50a1 0%, #5e50a1 350px, #f3f4f8 350px, #f3f4f8 100%)",
            }}
          >
            <div className="container pt-5 pb-5">
              <div>
                <div
                  style={{
                    borderRadius: 8,
                    background: "white",
                    padding: 20,
                  }}
                >
                  <div
                    className="pt-3 pb-3"
                    style={{ display: "flex", justifyContent: "center" }}
                  >
                    <div style={{ width: "150px", height: "150px" }}>
                      <Image
                        src="/assets/profile-recruit/profile.png"
                        alt="profile"
                        width={150}
                        height={150}
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: "100%",
                        }}
                      />
                    </div>
                  </div>
                  <p
                    className="d-flex justify-content-center"
                    style={{ fontSize: 22, fontWeight: 600 }}
                  >
                    {recruiter.company_name}
                  </p>
                  <p className="d-flex justify-content-center">
                    {recruiter.company_field}
                  </p>
                  <div
                    className="d-flex justify-content-center"
                    style={{ display: "flex" }}
                  >
                    <div className="mr-2">
                      <Image src="/assets/profile-recruit/map-pin.png" alt="location" width={16} height={16} />
                    </div>
                    <p
                      style={{
                        color: "#9ea0a5",
                        fontSize: 14,
                        fontWeight: 400,
                      }}
                    >
                      {recruiter.recruiter_city}, {recruiter.recruiter_province}
                    </p>
                  </div>
                  <div className="d-flex justify-content-center">
                    <p
                      style={{
                        color: "#9ea0a5",
                        fontSize: 14,
                        fontWeight: 400,
                        width: 600,
                        textAlign: "center",
                      }}
                    >
                      {recruiter.company_info}
                    </p>
                  </div>
                  <div className="d-flex justify-content-center">
                    <a href={`/profile/edit/${login}`}>
                      <button
                        style={{
                          height: 50,
                          width: "300px",
                          borderRadius: 4,
                          border: 0,
                          color: "white",
                          background: "#5e50a1",
                        }}
                      >
                        Edit profile
                      </button>
                    </a>
                  </div>
                  <div className="mt-4">
                    <div
                      className="d-flex justify-content-center"
                      style={{ display: "flex" }}
                    >
                      <div className="mr-2">
                        <Image src="/assets/profile-recruit/mail.png" alt="email" width={16} height={16} />
                      </div>
                      <p
                        style={{
                          color: "#9ea0a5",
                          fontSize: 14,
                          fontWeight: 400,
                        }}
                      >
                        Louistommo@gmail.com
                      </p>
                    </div>
                    <div
                      className="d-flex justify-content-center"
                      style={{ display: "flex" }}
                    >
                      <div className="mr-2">
                        <Image src="/assets/profile-recruit/instagram.png" alt="instagram" width={16} height={16} />
                      </div>
                      <p
                        style={{
                          color: "#9ea0a5",
                          fontSize: 14,
                          fontWeight: 400,
                        }}
                      >
                        @Louist91
                      </p>
                    </div>
                    <div
                      className="d-flex justify-content-center"
                      style={{ display: "flex" }}
                    >
                      <div className="mr-2">
                        <Image src="/assets/profile-recruit/github.png" alt="github" width={16} height={16} />
                      </div>
                      <p
                        style={{
                          color: "#9ea0a5",
                          fontSize: 14,
                          fontWeight: 400,
                        }}
                      >
                        @Louistommo
                      </p>
                    </div>
                    <div
                      className="d-flex justify-content-center"
                      style={{ display: "flex" }}
                    >
                      <div className="mr-2">
                        <Image src="/assets/profile-recruit/gitlab.png" alt="gitlab" width={16} height={16} />
                      </div>
                      <p
                        style={{
                          color: "#9ea0a5",
                          fontSize: 14,
                          fontWeight: 400,
                        }}
                      >
                        @Louistommo91
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default ProfileRecruiter;
