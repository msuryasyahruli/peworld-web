import SignInForm from "../../../components/auth/SignInForm";

export default async function SignInPage({ searchParams }) {
  const { as } = await searchParams;

  return <SignInForm isWorker={as === "worker"} />;
}
