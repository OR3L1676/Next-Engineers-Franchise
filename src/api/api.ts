import apiClient from "./api-client";

// 🔹 Fetch all
export const fetchAll = async <T>(endpoint: string): Promise<T[]> => {
  const res = await apiClient.get(endpoint);
  return res.data;
};

// 🔹 Fetch by ID
export const fetchById = async <T>(
  endpoint: string,
  id: number | string,
): Promise<T> => {
  const res = await apiClient.get(`${endpoint}/${id}`);
  return res.data;
};

// 🔹 Create
export const createItem = async <T>(
  endpoint: string,
  data: Partial<T>,
): Promise<T> => {
  const res = await apiClient.post(endpoint, data);
  return res.data;
};

// 🔹 Update (PUT)
export const updateItem = async <T>(
  endpoint: string,
  id: number | string,
  data: Partial<T>,
): Promise<T> => {
  const res = await apiClient.put(`${endpoint}/${id}`, data);
  return res.data;
};

// 🔹 Patch (partial update)
export const patchItem = async <T>(
  endpoint: string,
  id: number | string,
  data: Partial<T>,
): Promise<T> => {
  const res = await apiClient.patch(`${endpoint}/${id}`, data);
  return res.data;
};

// 🔹 Delete
export const deleteItem = async (
  endpoint: string,
  id: number | string,
): Promise<void> => {
  await apiClient.delete(`${endpoint}/${id}`);
};
