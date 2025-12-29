import { api } from "./api";
import { CustomerProfile } from "../types/users";

export const getCustomerProfile = async (): Promise<CustomerProfile> => {
  const res = await api.get("/customer/profile");
  return res.data.data;
};

export const updateCustomerProfile = async (
  customerId: number,
  payload: {
    fullName?: string;
    phoneNumber?: string;
    location?: string;
  }
) => {
  const res = await api.put(`/customer/profile/${customerId}`, payload);
  return res.data.data;
};

export const uploadCustomerProfilePicture = async (
  customerId: number,
  file: any
) => {
  const formData = new FormData();

  formData.append("file", {
    uri: file.uri,
    name: file.fileName ?? "profile.jpg",
    type: file.type ?? "image/jpeg",
  } as any);

  const res = await api.post(
    `/customer/profile/${customerId}/upload-picture`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data.data;
};
