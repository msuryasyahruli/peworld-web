"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Modal from "../alert/modal";
import PersonalData from "./profile-edit/PersonalData";
import Skill from "./profile-edit/skill";
import Experience from "./profile-edit/Experience";
import Portofolio from "./profile-edit/Portofolio";
import { getUserId } from "../../config/storage";
import { getCurrentUserProfile } from "../../config/profileApi";


const EditProfile = () => {
  const router = useRouter();
  const { id: paramName } = useParams();
  const [userId, setUserId] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [error, setError] = useState("");
  const [refetch, setRefetch] = useState(0);
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    setUserId(getUserId());
    setIsAuthReady(true);
  }, []);

  useEffect(() => {
    if (!isAuthReady) return;
    if (!userId || String(paramName) !== String(userId)) {
      router.replace("/");
      return;
    }

    let isCurrent = true;
    setIsLoading(true);
    setError("");
    getCurrentUserProfile()
      .then((profileData) => {
        if (isCurrent) setUserData(profileData);
      })
      .catch((loadError) => {
        if (isCurrent) {
          setError(
            loadError.response?.data?.message ||
              loadError.message ||
              "Unable to load profile",
          );
        }
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [isAuthReady, paramName, refetch, router, userId]);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImagePreview(imageUrl);
      setImageFile(file);
    } else {
      setImagePreview(null);
      setImageFile(null);
    }
  };

  if (!isAuthReady || isLoading) {
    return (
      <div>
        <h3 className="text-center">Loading...</h3>
      </div>
    );
  }
  if (error) {
    return (
      <main className="container py-5">
        <p className="text-danger" role="alert">{error}</p>
        <button
          className="btn btn-outline-primary"
          onClick={() => setRefetch((current) => current + 1)}
        >
          Retry
        </button>
      </main>
    );
  }
  if (!userData) {
    return null;
  }

  return (
    <main
      style={{
        background:
          "linear-gradient(to bottom, #5e50a1 0%, #5e50a1 350px, #f3f4f8 350px, #f3f4f8 100%)",
      }}
    >
      <div className="container pt-5 pb-5">
        <div className="row">
          <section className="col-lg-4 px-2 px-sm-3">
            <div className="rounded-lg bg-white p-3 p-md-4 shadow">
              <div className="py-3 d-flex flex-column align-items-center">
                <Image
                  src={!userData?.photo ? "/assets/profile/profile.png" : userData.photo}
                  alt="profile"
                  className="rounded-circle"
                  width={150}
                  height={150}
                />
                <Modal
                  modalTitle="Edit photo"
                  btnTitle={
                    <>
                      <i className="bi bi-pencil-square" /> Edit
                    </>
                  }
                  buttonClassName="font-weight-bold text-black-50 rounded-pill"
                >
                  <form>
                    <div className="form-group">
                      <div className="mx-auto mb-3 d-flex align-items-center">
                        <Image
                          src={
                            imagePreview ||
                            userData?.user_photo ||
                            "/assets/profile/profile.png"
                          }
                          alt="userPicture"
                          className="rounded-circle mr-3"
                          style={{ objectFit: "cover" }}
                          width={144}
                          height={144}
                        />
                        <input
                          type="file"
                          id="image"
                          className="form-control"
                          onChange={handleImageChange}
                        />
                      </div>
                    </div>
                    <hr />
                    <div className="form-row">
                      <div className="col">
                        <button
                          type="button"
                          className="btn btn-outline-danger rounded-pill w-100"
                          data-dismiss="modal"
                        >
                          Batal
                        </button>
                      </div>
                      <div className="col">
                        <button
                          type="button"
                          className="btn btn-primary rounded-pill w-100"
                        >
                          Simpan
                        </button>
                      </div>
                    </div>
                  </form>
                </Modal>
              </div>
              <div className="d-flex flex-column align-items-center align-items-lg-start">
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
              </div>
            </div>
            {/* <button className="btn btn-primary mt-3 w-100 shadow">
              Simpan
            </button>
            <button className="btn btn-outline-primary mt-3 w-100 shadow">
              Batal
            </button> */}
          </section>

          <section className="col-lg-8 pt-3 pt-lg-0 px-2 px-sm-3">
            <PersonalData
              onData={userData}
              onRefetch={() => setRefetch((current) => current + 1)}
            />
            <Skill
              onData={userData}
              onRefetch={() => setRefetch((current) => current + 1)}
            />
            <Experience userId={userData.user_id} />
            <Portofolio userId={userData.user_id} />
          </section>
        </div>
      </div>
    </main>
  );
};

export default EditProfile;
