import AppNav from "../../../components/header/AppNav";
import Footer from "../../../components/footer/footer";
import Profile from "../../../components/profile/profile";
import { notFound } from "next/navigation";

async function getJson(url) {
  const response = await fetch(url, { cache: "no-store" });
  const data = await response.json();
  return { response, data };
}

export default async function ProfilePage({ params }) {
  const apiUrl = process.env.NEXT_PUBLIC_API;
  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_API must be configured to load profiles");
  }

  const encodedId = encodeURIComponent(params.id);
  const { response: profileResponse, data: profileResult } = await getJson(
    `${apiUrl}/user/profile/${encodedId}`,
  );
  if (profileResponse.status === 404) {
    return notFound();
  }
  if (!profileResponse.ok || profileResult.statusCode !== 200) {
    throw new Error(profileResult.message || "Unable to retrieve profile");
  }

  const userData = profileResult.data;
  const userId = encodeURIComponent(userData.user_id);
  const [portfolioResult, experienceResult] = await Promise.all([
    getJson(`${apiUrl}/portfolio/user/${userId}`),
    getJson(`${apiUrl}/experience/user/${userId}`),
  ]);

  const portfolioResponse = portfolioResult.response;
  const portfolioData = portfolioResult.data;
  const experienceResponse = experienceResult.response;
  const experienceData = experienceResult.data;

  if (!portfolioResponse.ok && portfolioResponse.status !== 404) {
    throw new Error(portfolioData.message || "Unable to retrieve portfolios");
  }
  if (
    portfolioResponse.ok &&
    portfolioData.statusCode !== 200 &&
    portfolioData.message !== "Portfolios not found"
  ) {
    throw new Error(portfolioData.message || "Unable to retrieve portfolios");
  }
  const noExperience = experienceData.message === "Experience not found";
  if (!experienceResponse.ok && experienceResponse.status !== 404) {
    throw new Error(experienceData.message || "Unable to retrieve experiences");
  }
  if (
    experienceResponse.ok &&
    experienceData.statusCode !== 200 &&
    !noExperience
  ) {
    throw new Error(experienceData.message || "Unable to retrieve experiences");
  }

  return (
    <>
      <AppNav />
      <Profile
        userData={userData}
        userPortfolio={
          portfolioResponse.ok && portfolioData.statusCode === 200
            ? portfolioData.data
            : []
        }
        userExperience={
          !noExperience &&
          experienceResponse.ok &&
          experienceData.statusCode === 200
            ? experienceData.data
            : []
        }
      />
      <Footer />
    </>
  );
}
