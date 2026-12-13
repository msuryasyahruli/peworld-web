"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { registerUser } from "../../config/auth";


export default function SignUpForm({ isRecruiter }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      role: !isRecruiter,
    },
  });

  const onSubmit = async (data) => {
    try {
      const response = await registerUser(data);
      if (response.statusCode === 201) {
        router.replace("/");
      } else {
        setError("root.server", {
          message: response.message || "Unable to create account",
        });
      }
    } catch (error) {
      setError("root.server", {
        message:
          error.response?.data?.message ||
          error.message ||
          "Unable to create account",
      });
    }
  };

  const role = isRecruiter ? "recruiter" : "worker";

  return (
    <main className="bg-light">
      <div className="row vh-100 m-0">
        <section className="col-6 position-relative overflow-hidden d-none d-md-block p-0">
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
              Find talented developers and top professionals across a range of
              fields
            </p>
          </div>
        </section>

        <section className="col-md-6 d-flex flex-column justify-content-center m-0 p-3 p-sm-5">
          <div className="py-4">
            <p className="h3 font-weight-bold">Hello, Pewpeople</p>
            <p className="h6 text-black-50">
              Join Peworld to connect with opportunities. Enter your details to
              create your account.
            </p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="text-black-50">
            <div className="form-group">
              <label htmlFor="inputName">Full name</label>
              <input
                type="text"
                className="form-control"
                id="inputName"
                placeholder="Enter your full name"
                {...register("username", { required: true })}
              />
              {errors.username && (
                <small className="text-danger">Name is required</small>
              )}
            </div>
            <div className="form-group">
              <label htmlFor="inputEmail">Email</label>
              <input
                type="email"
                className="form-control"
                id="inputEmail"
                placeholder="Enter your email address"
                {...register("email", { required: true })}
              />
              {errors.email && (
                <small className="text-danger">Email is required</small>
              )}
            </div>
            {isRecruiter && (
              <>
                <div className="form-group">
                  <label htmlFor="inputCompanyName">Company</label>
                  <input
                    type="text"
                    className="form-control"
                    id="inputCompanyName"
                    placeholder="Enter your company name"
                    {...register("company_name", { required: true })}
                  />
                  {errors.company_name && (
                    <small className="text-danger">
                      Company name is required
                    </small>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="inputPosition">Job title</label>
                  <input
                    type="text"
                    className="form-control"
                    id="inputPosition"
                    placeholder="Your position at the company"
                    {...register("position", { required: true })}
                  />
                  {errors.position && (
                    <small className="text-danger">Job title is required</small>
                  )}
                </div>
              </>
            )}
            <div className="form-group">
              <label htmlFor="inputPhoneNumber">Phone number</label>
              <input
                type="number"
                className="form-control"
                id="inputPhoneNumber"
                placeholder="Enter your phone number"
                {...register("phone_number")}
              />
              {errors.phone_number && (
                <small className="text-danger">
                  Phone number is required
                </small>
              )}
            </div>
            <div className="form-group">
              <label htmlFor="inputPassword">Password</label>
              <input
                type="password"
                className="form-control"
                id="inputPassword"
                placeholder="Enter your password"
                {...register("password", { required: true })}
              />
              {errors.password && (
                <small className="text-danger">Password is required</small>
              )}
            </div>
            <div className="form-group">
              <label htmlFor="inputConfirmPassword">
                Confirm password
              </label>
              <input
                type="password"
                className="form-control"
                id="inputConfirmPassword"
                placeholder="Confirm your password"
                {...register("confirm_password", { required: true })}
              />
              {errors.confirm_password && (
                <small className="text-danger">
                  Password confirmation is required
                </small>
              )}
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
              {isSubmitting ? "Creating account..." : "Sign up"}
            </button>
          </form>
          <p className="text-center my-3">
            Already have an account?{" "}
            <span>
              <Link
                href={`/auth/sign-in?as=${role}`}
                className="text-warning"
              >
                Sign in
              </Link>
            </span>
          </p>
        </section>
      </div>
    </main>
  );
}
