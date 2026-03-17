import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import { Course, Student } from "@/types/course";
import Cookies from "js-cookie";

export class courseService {
  static async fetchAllCourse() {
    const res = await apiClient(`${API_ROUTES.COURSE.FETCH_ALL_COURSE}`, {
      method: "GET",
    });
    const fetchCourse = res.course.course;
    return fetchCourse;
  }

  static async fetchAllStudent(page?: number) {
    const res = await apiClient(
      `${API_ROUTES.COURSE.FETCH_ALL_STUDENT}?page=${page}`,
      {
        method: "GET",
      },
    );
    const fetchStudent = res.student.student;
    return fetchStudent;
  }

  static async fetchById(id: string) {
    const fetchById = await apiClient(
      `${API_ROUTES.COURSE.FETCH_COURSE_BY_ID}/${id}`,
      {
        method: "GET",
      },
    );

    return fetchById;
  }
  static async fetchBySlug(slug: string) {
    const fetchBySlug = await apiClient(
      `${API_ROUTES.COURSE.FETCH_COURSE_BY_SLUG}/${slug}`,
      {
        method: "GET",
      },
    );

    return fetchBySlug;
  }

  static async createCourse(payload: Course) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const createCourse = await apiClient(`${API_ROUTES.COURSE.CREATE_COURSE}`, {
      method: "POST",
      body: payload,
      token,
    });

    return createCourse;
  }

  static async applyCourse(payload: Student) {
    const applyCourse = await apiClient(`${API_ROUTES.COURSE.APPLY_COURSE}`, {
      method: "POST",
      body: payload,
    });

    return applyCourse;
  }

  static async updateCourse(payload: Course) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const updateCourse = await apiClient(
      `${API_ROUTES.COURSE.UPDATE_COURSE_BY_ID}/${payload.id}`,
      {
        method: "PATCH",
        body: payload,
        token,
      },
    );

    return updateCourse;
  }

  static async deleteCourse(id: string) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const deleteCourse = await apiClient(
      `${API_ROUTES.COURSE.DELETE_COURSE}/${id}`,
      {
        method: "DELETE",
        token,
      },
    );

    return deleteCourse;
  }
  static async deleteStudent(id: string) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const deleteCourse = await apiClient(
      `${API_ROUTES.COURSE.DELETE_STUDENT}/${id}`,
      {
        method: "DELETE",
        token,
      },
    );

    return deleteCourse;
  }

  static async fetchUnreadCount() {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }
    const res = await apiClient(`${API_ROUTES.COURSE.FETCH_UNREAD_COUNT}`, {
      method: "GET",
      token,
    });
    const fetchCount = res.data;
    return fetchCount;
  }

  static async markRead() {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const markRead = await apiClient(`${API_ROUTES.COURSE.FETCH_READ_COUNT}`, {
      method: "PATCH",
      token,
    });

    return markRead;
  }

  static async fetchAllCourseInquiry() {
    const res = await apiClient(
      `${API_ROUTES.COURSE.FETCH_ALL_COURSE_INQUIRY}`,
      {
        method: "GET",
      },
    );
    const fetchCourse = res.courseInquiry;
    return fetchCourse;
  }

  static async deleteCourseInquiry(id: string) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    await apiClient(`${API_ROUTES.COURSE.DELETE_INQUIRY}/${id}`, {
      method: "DELETE",
      token,
    });
  }

  static async fetchUnreadInquiryCount() {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }
    const res = await apiClient(`${API_ROUTES.COURSE.FETCH_UNREAD_INQUIRY_COUNT}`, {
      method: "GET",
      token,
    });
    const fetchCount = res.data;
    return fetchCount;
  }

  static async markInquiryRead() {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const markRead = await apiClient(`${API_ROUTES.COURSE.FETCH_READ_INQUIRY_COUNT}`, {
      method: "PATCH",
      token,
    });

    return markRead;
  }
}
