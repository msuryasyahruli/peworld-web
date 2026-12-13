import SignUpForm from "../../../components/auth/SignUpForm";

export default async function SignUpPage({ searchParams }) {
  const { as } = await searchParams;

  return <SignUpForm isRecruiter={as === "recruiter"} />;
}
