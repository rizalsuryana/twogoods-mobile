import { MerchantListAllResponse, MerchantProfile, User } from "../types/users";
import { api } from "./api";
import { MeResponse } from "../types/users";

//*new
import { User } from "../types/users";
// editted
export const getMe = async (): Promise<User> => {
  const res = await api.get("/users/me");
  return res.data.data as User;
};

// UPDATE USER (username, email, fullName)
export const updateUser = async (
  userId: number,
  payload: {
    username?: string;
    email?: string;
    fullName?: string;
  }
) => {
  const res = await api.put(`/users/${userId}`, payload);
  return res.data.data;
};

// UPDATE PASSWORD (password only)
export const updateUserPassword = async (
  userId: number,
  newPassword: string
) => {
  const res = await api.put(`/users/${userId}`, {
    password: newPassword,
  });
  return res.data.data;
};

// UPLOAD USER PROFILE PICTURE
export const uploadUserProfilePicture = async (userId: number, file: any) => {
  const formData = new FormData();
  formData.append("file", {
    uri: file.uri,
    name: "profile.jpg",
    type: "image/jpeg",
  } as any);

  const res = await api.put(`/users/${userId}/profile-picture`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data.data;
};

export async function getAllMerchants(): Promise<MerchantProfile[]> {
  const res = await api.get("/merchant-profiles/all");

  return res.data.data;
}
