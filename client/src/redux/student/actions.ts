import { StudentActionTypes } from "./constants";

export type StudentActionType = {
  type:
  | StudentActionTypes.API_RESPONSE_ERROR
  | StudentActionTypes.API_RESPONSE_SUCCESS
  | StudentActionTypes.DELETE_STUDENT
  | StudentActionTypes.GET_STUDENTS
  | StudentActionTypes.GET_STUDENT
  | StudentActionTypes.REGISTER_STUDENT
  | StudentActionTypes.UPDATE_STUDENT;
  payload: {} | string;
};

export type StudentsData = {
  id: number,
  first_name: string,
  last_name: string,
  gender: string,
  birthday: Date | string,
  email: string,
  telephone: string,
  address: string,
  city: string,
  date_created: Date | string,
  time_create: string | Date,
  postcode: string,
}[];

interface RegisterStudentTypes {
  first_name: string,
  last_name: string,
  gender?: string,
  birthday: Date | string,
  email: string,
  telephone?: number | string,
  address?: string,
  city?: string,
  postcode?: string,
}

// common success
export const studentsApiResponseSuccess = (actionType: string, data: StudentsData | {}): StudentActionType => ({
  type: StudentActionTypes.API_RESPONSE_SUCCESS,
  payload: { actionType, data },
});

// common error
export const studentApiResponseError = (actionType: string, error: string): StudentActionType => ({
  type: StudentActionTypes.API_RESPONSE_ERROR,
  payload: { actionType, error },
});

export const registerStudent = (data: RegisterStudentTypes): StudentActionType => ({
  type: StudentActionTypes.REGISTER_STUDENT,
  payload: { data },
});

export const getStudents = (): StudentActionType => ({
  type: StudentActionTypes.GET_STUDENTS,
  payload: {},
});

export const getStudent = (id: number): StudentActionType => ({
  type: StudentActionTypes.GET_STUDENT,
  payload: { id },
});

export const updateStudent = (id: number): StudentActionType => ({
  type: StudentActionTypes.UPDATE_STUDENT,
  payload: { id },
});

export const deleteStudent = (id: number): StudentActionType => ({
  type: StudentActionTypes.DELETE_STUDENT,
  payload: { id },
});