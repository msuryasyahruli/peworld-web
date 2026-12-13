import fetch, { BASE_URL } from "./fetch";
import Toast from "./toast";

const getErrorMessage = (error, fallback = "Server error!") =>
  error.response?.data?.message || error.message || fallback;

const showMutationError = (error) =>
  Toast.fire({
    icon: "error",
    title: getErrorMessage(error),
    text: error.response?.data?.errors?.map?.((item) => item.msg || item).join(", "),
  });

export const getCurrentUserProfile = async () => {
  const { data } = await fetch.get(`${BASE_URL}/user/profile`);
  if (data.statusCode !== 200) {
    throw new Error(data.message || "Unable to retrieve user profile");
  }
  return data.data;
};

export const getUserExperience = async (userId) => {
  const { data } = await fetch.get(
    `${BASE_URL}/experience/user/${encodeURIComponent(userId)}`,
  );
  if (data.statusCode === 200) return data.data;
  if (data.message === "Experience not found") return [];
  throw new Error(data.message || "Unable to retrieve experiences");
};

export const getUserPortfolio = async (userId) => {
  try {
    const { data } = await fetch.get(
      `${BASE_URL}/portfolio/user/${encodeURIComponent(userId)}`,
    );
    if (data.statusCode !== 200) {
      throw new Error(data.message || "Unable to retrieve portfolios");
    }
    return data.data;
  } catch (error) {
    if (error.response?.status === 404) return [];
    throw error;
  }
};

const pickProfileFields = (payload, fields) =>
  fields.reduce((result, field) => {
    const value = payload[field];
    if (typeof value === "string" && value.trim()) {
      result[field] = value;
    }
    return result;
  }, {});

export const updateUserProfile = async (payload, { userId, profileId, role }) => {
  try {
    if (typeof role !== "boolean") {
      throw new Error("A valid user role is required to update the profile");
    }

    const requests = [];
    const username = payload.username ?? payload.name;
    if (typeof username === "string" && username.trim()) {
      if (!userId) throw new Error("User ID is required to update the username");
      requests.push(
        fetch.patch(`${BASE_URL}/user/profile/${userId}`, {
          username: username.trim(),
        }),
      );
    }

    const profileFields = role
      ? ["city", "province", "last_work", "description"]
      : [
          "company_name",
          "company_email",
          "company_phone",
          "company_field",
          "city",
          "province",
          "description",
        ];
    const profilePayload = pickProfileFields(payload, profileFields);
    if (Object.keys(profilePayload).length) {
      if (!profileId) {
        throw new Error("Profile ID is required to update profile details");
      }
      const route = role ? "worker-profile" : "company-profile";
      requests.push(
        fetch.patch(
          `${BASE_URL}/user/${route}/${profileId}`,
          profilePayload,
        ),
      );
    }
    if (!requests.length) {
      throw new Error("There are no profile changes to save");
    }

    const responses = await Promise.all(requests);
    const failedResponse = responses.find(
      ({ data }) => data.statusCode !== 200,
    );
    if (failedResponse) {
      throw new Error(failedResponse.data.message || "Unable to update profile");
    }

    Toast.fire({ icon: "success", title: "Profile updated successfully" });
    return true;
  } catch (error) {
    showMutationError(error);
    return false;
  }
};

export const updateUserSkills = async (payload, id) => {
  try {
    const { data } = await fetch.put(`${BASE_URL}/user/skills/${id}`, payload);
    if (data.statusCode !== 200) {
      throw new Error(data.message || "Unable to update skills");
    }
    Toast.fire({ icon: "success", title: data.message });
    return true;
  } catch (error) {
    showMutationError(error);
    return false;
  }
};

const runMutation = async (request, successCode, fallback) => {
  try {
    const { data } = await request;
    if (data.statusCode !== successCode) {
      throw new Error(data.message || fallback);
    }
    Toast.fire({ icon: "success", title: data.message });
    return true;
  } catch (error) {
    showMutationError(error);
    return false;
  }
};

export const addExperience = (payload) =>
  runMutation(
    fetch.post(`${BASE_URL}/experience`, payload),
    201,
    "Unable to add experience",
  );

export const updateExperience = (id, payload) =>
  runMutation(
    fetch.put(`${BASE_URL}/experience/${id}`, payload),
    200,
    "Unable to update experience",
  );

export const deleteExperience = (id) =>
  runMutation(
    fetch.delete(`${BASE_URL}/experience/${id}`),
    200,
    "Unable to delete experience",
  );

export const addPortfolio = (payload) =>
  runMutation(
    fetch.post(`${BASE_URL}/portfolio`, payload),
    201,
    "Unable to add portfolio",
  );

export const updatePortfolio = (id, payload) =>
  runMutation(
    fetch.put(`${BASE_URL}/portfolio/${id}`, payload),
    200,
    "Unable to update portfolio",
  );

export const deletePortfolio = (id) =>
  runMutation(
    fetch.delete(`${BASE_URL}/portfolio/${id}`),
    200,
    "Unable to delete portfolio",
  );
