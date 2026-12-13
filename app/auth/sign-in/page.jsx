import SignInForm from "../../../components/auth/SignInForm";

export default function SignInPage({ searchParams }) {
  return <SignInForm isWorker={searchParams.as === "worker"} />;
}
