import { api } from "./api";
import { MerchantProfile } from "../types/users";

// GET ALL MERCHANTS
export const getAllMerchants = async (): Promise<MerchantProfile[]> => {
  const res = await api.get("/merchant-profiles/all");
  return res.data.data;
};

// UPDATE MERCHANT PROFILE (nik, location)
export const updateMerchantProfile = async (
  merchantId: number,
  payload: {
    nik?: string;
    location?: string;
  }
) => {
  const res = await api.put(
    `/merchant-profiles/merchant/profile/${merchantId}`,
    payload
  );
  return res.data.data;
};

// UPLOAD KTP PHOTO
export const uploadKtp = async (file: any) => {
  const formData = new FormData();

  formData.append("file", {
    uri: file.uri,
    name: file.fileName ?? "ktp.jpg",
    type: file.type ?? "image/jpeg",
  } as any);

  const res = await api.post(`/merchant/upload-ktp`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data.data;
};
