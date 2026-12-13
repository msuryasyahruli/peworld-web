"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { loginUser } from "../../config/auth";


export default function SignInForm({ isWorker }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      role: isWorker,
    },
  });

  const onSubmit = async (data) => {
    try {
      const response = await loginUser(data);
      if (response.statusCode === 201) {
        router.replace("/");
      } else {
        setError("root.server", {
          message: response.message || "Unable to sign in",
        });
      }
    } catch (error) {
      setError("root.server", {
        message:
          error.response?.data?.message ||
          error.message ||
          "Unable to sign in",
      });
    }
  };

  const role = isWorker ? "worker" : "recruiter";

  return (
    <main className="m-0 bg-light">
      <div className="row vh-100 m-0">
        <section className="col-6 position-relative overflow-hidden d-none d-md-block m-0 p-0">
          <Image
            src="/assets/auth/background.jpg"
            alt="image"
            fill
            className="position-absolute w-100 h-100"
            style={{ objectFit: "cover" }}
          />
          <Image
            src="/assets/auth/gradient.png"
            alt="gradient"
            fill
            className="position-absolute w-100 h-100"
          />
          <Image
            src="/assets/auth/logo.png"
            alt="logo"
            width={160}
            height={40}
            className="position-absolute"
            style={{ top: 40, left: 40 }}
          />
          <div className="d-flex align-items-center h-100 position-absolute m-5">
            <p className="h1 font-weight-bold text-white">
              Temukan developer berbakat &amp; terbaik di berbagai bidang
              keahlian
            </p>
          </div>
        </section>

        <section className="col-md-6 d-flex flex-column justify-content-center m-0 p-3 p-sm-5">
          <div className="py-4">
            <p className="h3 font-weight-bold">Halo, Pewpeople</p>
            <p className="h6 text-black-50">
              Silakan masuk untuk mengakses akun Anda dan menikmati layanan
              terbaik dari kami. Pastikan informasi yang Anda masukkan benar
              untuk pengalaman yang lebih lancar. Jika Anda lupa kata sandi,
              klik “Lupa Kata Sandi” untuk memulihkan akses.
            </p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="text-black-50">
            <div className="form-group">
              <label htmlFor="inputEmail">Email</label>
              <input
                type="email"
                className="form-control"
                id="inputEmail"
                placeholder="Masukkan alamat email"
                {...register("email", { required: true })}
              />
              {errors.email && (
                <small className="text-danger">Alamat email harus diisi</small>
              )}
            </div>
            <div className="form-group">
              <label htmlFor="inputPassword">Kata sandi</label>
              <input
                type="password"
                className="form-control"
                id="inputPassword"
                placeholder="Masukkan kata sandi"
                {...register("password", { required: true })}
              />
              {errors.password && (
                <small className="text-danger">Kata sandi harus diisi</small>
              )}
            </div>
            <div className="d-flex justify-content-end">
              <Link
                href={`/auth/sign-in?as=${role}`}
                className="text-dark"
              >
                Lupa kata sandi?
              </Link>
            </div>
            {errors.root?.server && (
              <p className="text-danger" role="alert">
                {errors.root.server.message}
              </p>
            )}
            <button
              className="btn btn-warning w-100 text-white mt-3"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Memproses..." : "Masuk"}
            </button>
          </form>
          <p className="text-center my-3">
            Anda belum punya akun?{" "}
            <span>
              <Link
                href={`/auth/sign-up?as=${role}`}
                className="text-warning"
              >
                Daftar disini
              </Link>
            </span>
          </p>
        </section>
      </div>
    </main>
  );
}
