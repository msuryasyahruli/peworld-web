import SignUpForm from "../../../components/auth/SignUpForm";

export default function SignUpPage({ searchParams }) {
  return <SignUpForm isRecruiter={searchParams.as === "recruiter"} />;
}
