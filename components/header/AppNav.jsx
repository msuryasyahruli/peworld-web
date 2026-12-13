"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { clearStorage, getUserData } from "../../config/storage";


export default function AppNav() {
  const router = useRouter();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const updateUserData = () => setUserData(getUserData());
    updateUserData();
    window.addEventListener("authchange", updateUserData);
    window.addEventListener("storage", updateUserData);

    return () => {
      window.removeEventListener("authchange", updateUserData);
      window.removeEventListener("storage", updateUserData);
    };
  }, []);

  const logout = () => {
    clearStorage();
    setUserData(null);
    router.push("/");
  };

  return (
    <header className="py-2 sticky-top bg-white shadow-sm flex-fill">
      <nav
        className="container d-flex align-items-center"
        style={{ height: 50 }}
      >
        <section className="flex-1">
          <button
            type="button"
            className="btn p-0"
            onClick={() => router.push("/")}
            aria-label="Go to home"
          >
            <Image src="/assets/nav/logo.png" alt="Peworld" width={120} height={40} />
          </button>
        </section>
        {!userData ? (
          <section>
            <button
              className="btn border-primary mr-2 px-3"
              onClick={() => router.push("/auth/sign-in?as=worker")}
            >
              Sign in as a worker
            </button>
            <button
              className="btn text-white px-3"
              style={{ backgroundColor: "#5e50a1" }}
              onClick={() => router.push("/auth/sign-in?as=recruiter")}
            >
              Sign in as a recruiter
            </button>
          </section>
        ) : (
          <section className="d-flex row">
            <button className="btn p-0 m-3" type="button" aria-label="Alerts">
              <Image src="/assets/nav/bell.png" alt="bell" width={24} height={24} />
            </button>
            <button className="btn p-0 m-3" type="button" aria-label="Messages">
              <Image src="/assets/nav/mail.png" alt="mail" width={24} height={24} />
            </button>
            <div className="btn-group">
              <button
                className="btn p-0 m-3"
                type="button"
                data-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                <Image
                  className="rounded-circle"
                  src="/assets/nav/profile2.png"
                  alt="profile"
                  width={28}
                  height={28}
                />
              </button>
              <div
                className="dropdown-menu dropdown-menu-right"
                aria-labelledby="dropdown"
              >
                <button
                  className="dropdown-item btn-light"
                  onClick={() =>
                    router.push(
                      `/profile/${userData?.user_id || userData?.id}`,
                    )
                  }
                >
                  Profile
                </button>
                <button
                  className="dropdown-item"
                  onClick={() => router.push(`/profile/edit/${userData?.id}`)}
                >
                  Edit profile
                </button>
                <button
                  className="dropdown-item btn-light text-danger"
                  onClick={logout}
                >
                  Logout
                </button>
              </div>
            </div>
          </section>
        )}
      </nav>
    </header>
  );
}
