"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import formatDateRange from "./formatDateRange";
import { getUserId } from "../../config/storage";


const Profile = ({ userData, userExperience, userPortfolio }) => {
  const router = useRouter();
  const { id: paramName } = useParams();
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    setUserId(getUserId());
  }, []);

  return (
    <main className="flex-grow-1">
      <section
        style={{
          background:
            "linear-gradient(to bottom, #5e50a1 0%, #5e50a1 350px, #f3f4f8 350px, #f3f4f8 100%)",
        }}
      >
        <div className="container py-5">
          <div className="row">
            <section className="col-lg-4 px-2 px-sm-3">
              <div className="rounded-lg bg-white p-3 p-md-4 shadow">
                <div className="py-3 d-flex justify-content-center">
                  <Image
                    src={!userData?.photo ? "/assets/profile/profile.png" : userData.photo}
                    alt="profile"
                    className="rounded-circle"
                    width={150}
                    height={150}
                  />
                </div>
                <p className="h4 font-weight-bolder">{userData?.name}</p>
                <p className="h6">{userData?.last_work}</p>
                <div className="d-flex">
                  <Image src="/assets/profile/map-pin.png" alt="location" width={16} height={16} />
                  <p className="h6 text-muted ml-2">
                    {userData?.city}, {userData?.province}
                  </p>
                </div>
                <p className="text-muted">{userData?.workplace}</p>
                <p className="h6 text-muted">{userData?.description}</p>
                {paramName === userId && (
                  <button
                    className="btn w-100 rounded text-white py-2 mt-3"
                    style={{
                      background: "#5e50a1",
                    }}
                    onClick={() =>
                      router.push(`/profile/edit/${userData?.user_id}`)
                    }
                  >
                    {userData?.role ? "Edit Profile" : "Hire"}
                  </button>
                )}
                <p className="h4 font-weight-bolder mt-4">Skill</p>
                <div className="d-flex flex-wrap" style={{ gap: 8 }}>
                  {userData?.skills?.split(", ").map((skill, i) => (
                    <div key={i} className="bg-warning text-white rounded px-2">
                      <p className="m-1">{skill}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  {userData?.sosial_media?.map((account, i) => (
                    <div key={i} className="d-flex">
                      <Image src={account.icon} alt="social media" width={16} height={16} />
                      <p className="h6 text-muted ml-2">{account.media}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="col-lg-8 pt-3 pt-lg-0 px-2 px-sm-3">
              <div className="rounded-lg bg-white p-3 p-md-4 h-100 shadow">
                <nav>
                  <div className="nav nav-tabs" id="nav-tab" role="tablist">
                    <a
                      className="nav-item nav-link active"
                      id="nav-Portfolio-tab"
                      data-toggle="tab"
                      href="#nav-Portfolio"
                      role="tab"
                      aria-controls="nav-Portfolio"
                      aria-selected="true"
                    >
                      Portfolio
                    </a>
                    <a
                      className="nav-item nav-link"
                      id="nav-Experience-tab"
                      data-toggle="tab"
                      href="#nav-Experience"
                      role="tab"
                      aria-controls="nav-Experience"
                      aria-selected="false"
                    >
                      Experience
                    </a>
                  </div>
                </nav>
                <div className="tab-content mt-4" id="nav-tabContent">
                  <div
                    className="tab-pane fade show active"
                    id="nav-Portfolio"
                    role="tabpanel"
                    aria-labelledby="nav-Portfolio-tab"
                  >
                    <div>
                      {userPortfolio.length === 0 ? (
                        <div>
                          <h5 className="text-center flex-fill">
                            No portfolio available
                          </h5>
                        </div>
                      ) : (
                        <div className="row mx-n2">
                          {userPortfolio.map((data, index) => (
                            <div
                              key={index}
                              className="col-md-4 col-sm-6 text-center px-2"
                            >
                              <Image
                                src={data.photo}
                                alt={`${data.app_name} portfolio`}
                                height={150}
                                width={150}
                                className="rounded w-100"
                                style={{ objectFit: "cover" }}
                              />
                              <p>{data?.app_name}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div
                    className="tab-pane fade"
                    id="nav-Experience"
                    role="tabpanel"
                    aria-labelledby="nav-Experience-tab"
                  >
                    <div>
                      {userExperience.length === 0 ? (
                        <div>
                          <h5 className="text-center flex-fill">
                            No experience available
                          </h5>
                        </div>
                      ) : (
                        userExperience.map((data, index) => (
                          <div key={index}>
                            <p className="h5 font-weight-bolder">
                              {data?.position}
                            </p>
                            <p className="h6">{data?.company_name}</p>
                            <p className="text-muted">
                              {formatDateRange(
                                data?.working_start,
                                data?.working_end,
                              )}
                            </p>
                            <p className="text-muted">{data?.description}</p>
                            <hr />
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Profile;
