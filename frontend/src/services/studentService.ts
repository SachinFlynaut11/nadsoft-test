import axiosInstance from "./axios";

export const getStudents = (page: number, search: string, limit: number = 5) => {
  return axiosInstance.get(
    `/students?page=${page}&limit=${limit}&search=${search}`
  );
};

export const createStudent = (data: any) => {
  return axiosInstance.post("/students", data);
};

export const deleteStudent = (id: string | number) => {
  return axiosInstance.delete(`/students/${id}`);
};