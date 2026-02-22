"use client";
import React, { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import ReactQuillEditor from "@/lib/react-quill";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import BreadCrumbs from "@/components/ui/bread-crumb";
import { Loader } from "lucide-react";
import { MESSAGES } from "@/constants/messages";
import { courseService } from "@/services/course-service";
import { tutorService } from "@/services/tutorService";
import { Tutor } from "@/types/tutor";
import useSWR from "swr";
import S3UploadForm from "@/lib/s3-upload";
import { CourseEligibility, CourseFeature } from "@/types/course";
import Image from "next/image";
import moment from "moment";

type SyllabusTopic = {
  topic: string;
  chapter: string[];
};
const fetchTutor = async (): Promise<Tutor[]> => {
  const res = await tutorService.fetchAllTutor();

  return res;
};

const CourseAdd = () => {
  const params = useParams();
  const id = params.id as string;
  const [featureImage, setFeatureImage] = useState("");
  const [banner, setBanner] = useState("");

  const [startDates, setStartDates] = useState<string[]>([]);

  const [coursefeature, setCourseFeature] = useState<string[]>([]);
  const [eligibility, setEligibility] = useState<string[]>([]);
  const [syllabus, setSyllabus] = useState<SyllabusTopic[]>([]);
  const [newTopic, setNewTopic] = useState("");

  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    image: " ",
    order: " ",
    banner: "",
    duration: "",
    price: "",
    markedPrice: "",
    description: "",
    tutorId: "",
    isActive: true,
    syllabus: [],
    eligibility: [],
    coursefeature: [],
  });
  const [errors, setErrors] = useState({
    title: "",
    image: " ",
    banner: "",
    duration: "",
    price: "",
    markedPrice: "",
    description: "",
    tutorId: "",
    syllabus: "",
    eligibility: "",
    coursefeature: "",
  });

  const { data: tutor } = useSWR(["tutor"], fetchTutor, {
    revalidateOnFocus: true,
  });

  const handleUploadFeatureImage = (urls: string[]) => {
    setFormData((prev) => ({
      ...prev,
      image: urls[0],
    }));
  };
  const handleUploadBanner = (urls: string[]) => {
    setFormData((prev) => ({
      ...prev,
      banner: urls[0],
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "order" ? Number(value) : value,
    }));
  };

  const addTopic = () => {
    if (!newTopic.trim()) return;

    setSyllabus((prev) => [...prev, { topic: newTopic, chapter: [] }]);

    setNewTopic("");
  };

  const addChapter = (topicIndex: number, chapter: string) => {
    if (!chapter.trim()) return;

    setSyllabus((prev) =>
      prev.map((item, index) =>
        index === topicIndex
          ? { ...item, chapter: [...item.chapter, chapter] }
          : item,
      ),
    );
  };

  const removeChapter = (topicIndex: number, chapterIndex: number) => {
    setSyllabus((prev) =>
      prev.map((item, index) =>
        index === topicIndex
          ? {
              ...item,
              chapter: item.chapter.filter((_, i) => i !== chapterIndex),
            }
          : item,
      ),
    );
  };

  const removeTopic = (topicIndex: number) => {
    setSyllabus((prev) => prev.filter((_, i) => i !== topicIndex));
  };

  const toISODate = (date: string) => {
    return new Date(date).toISOString();
  };
  const handleStartDateAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (!value) return;

    const isoDate = toISODate(value);

    if (!startDates.includes(isoDate)) {
      setStartDates((prev) => [...prev, isoDate]);
    }

    e.target.value = "";
  };
  const removeStartDate = (date: string) => {
    setStartDates((prev) => prev.filter((d) => d !== date));
  };

  const handleCourseFeatureInput = (
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if ((e.key === "Enter" || e.key === ",") && e.currentTarget.value.trim()) {
      e.preventDefault();
      const newcoursefeature = e.currentTarget.value.trim();
      if (!coursefeature.includes(newcoursefeature)) {
        setCourseFeature((prev) => [...prev, newcoursefeature]);
      }
      e.currentTarget.value = "";
    }
  };

  const removeCourseFeature = (featureToRemove: string) => {
    setCourseFeature((prevcoursefeature) =>
      prevcoursefeature.filter((course) => course !== featureToRemove),
    );
  };
  const handleEligibilityInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === "Enter" || e.key === ",") && e.currentTarget.value.trim()) {
      e.preventDefault();
      const neweligibility = e.currentTarget.value.trim();
      if (!eligibility.includes(neweligibility)) {
        setEligibility((prev) => [...prev, neweligibility]);
      }
      e.currentTarget.value = "";
    }
  };

  const removeEligibility = (eligibilityToRemove: string) => {
    setEligibility((preveligibility) =>
      preveligibility.filter(
        (eliibility) => eliibility !== eligibilityToRemove,
      ),
    );
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      ...errors,
    };
    if (!formData.title.trim()) {
      newErrors.title = "Course Title is required";
      toast.error("Course Title is required");
      valid = false;
    }
    if (!formData.duration.trim()) {
      newErrors.duration = "Course Duration is required";
      toast.error("Course Duration is required");
      valid = false;
    }
    if (!formData.markedPrice.trim()) {
      newErrors.markedPrice = "markedPrice is required";
      toast.error("markedPrice is required");
      valid = false;
    }

    if (!formData.description.trim()) {
      newErrors.description = " Description is required";
      toast.error(" Description is required");
      valid = false;
    }
    if (!formData.tutorId.trim()) {
      newErrors.tutorId = "Tutor is required";
      toast.error("Tutor is required");
      valid = false;
    }
    if (coursefeature.length === 0) {
      newErrors.coursefeature = " Course Features are required";
      toast.error(" Course Features are required");
      valid = false;
    }
    if (syllabus.length === 0) {
      newErrors.syllabus = " Course Syllabus are required";
      toast.error(" Course Syllabus are required");
      valid = false;
    }
    if (eligibility.length === 0) {
      newErrors.eligibility = " Course Eligibility are required";
      toast.error(" Course Eligibility are required");
      valid = false;
    }
    setErrors(newErrors);
    return valid;
  };

  useEffect(() => {
    const fetchCourse = async () => {
      const res = await courseService.fetchById(id);

      const courseData = res;

      console.log(courseData);

      setFormData({
        id: courseData.id || "",
        title: courseData.title || "",
        description: courseData.description || "",
        price: courseData.price || "",
        markedPrice: courseData.markedPrice || "",
        duration: courseData.duration || "",
        image: courseData.image || "",
        order: courseData.order || "",
        banner: courseData.banner || "",
        tutorId: courseData.tutorId || "",
        isActive: courseData.isActive || "",
        syllabus: [],
        eligibility: [],
        coursefeature: [],
      });
      setFeatureImage(courseData.image || "");
      setBanner(courseData.banner || "");
      if (Array.isArray(courseData.startDate)) {
        setStartDates(courseData.startDate);
      }

      if (Array.isArray(courseData.syllabus)) {
        setSyllabus(
          courseData.syllabus.map((s: SyllabusTopic) => ({
            topic: s.topic,
            chapter: Array.isArray(s.chapter) ? s.chapter : [],
          })),
        );
      }
      if (Array.isArray(courseData.eligibility)) {
        setEligibility(
          courseData.eligibility.map((f: CourseEligibility) => f.title),
        );
      }
      if (Array.isArray(courseData.coursefeature)) {
        setCourseFeature(
          courseData.coursefeature.map((f: CourseFeature) => f.title),
        );
      }
    };

    fetchCourse();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);

      const payload = {
        ...formData,
        startDate: startDates,
        coursefeature: coursefeature.map((q) => ({
          title: q,
        })),
        eligibility: eligibility.map((q) => ({
          title: q,
        })),
        syllabus,
      };

      await courseService.updateCourse(payload);
      toast.success(MESSAGES.COURSE.UPDATE_SUCCESS);
      router.push("/dashboard/courses");
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <BreadCrumbs path="courses" page="Edit" />

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 space-y-8 border  border-primarymain/20 rounded-md mt-10"
      >
        <section className="grid md:grid-cols-4 md:gap-8 gap-4">
          <div className="space-y-3">
            <Label>Course Title</Label>
            <Input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Digital Marketing"
            />
          </div>

          <div className="space-y-3">
            <Label>Course Marked Fee (Rs.)</Label>
            <Input
              name="markedPrice"
              value={formData.markedPrice}
              onChange={handleChange}
              placeholder="20000"
            />
          </div>

          <div className="space-y-3">
            <Label>Course Discounted Fee (Rs.)</Label>
            <Input
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="25000"
            />
          </div>

          <div className="space-y-3">
            <Label>Order (1, 2, 3) </Label>
            <Input
              name="order"
              value={Number(formData.order)}
              onChange={handleChange}
              placeholder="1"
            />
          </div>
        </section>
        <section className="grid md:grid-cols-3 md:gap-8 gap-4">
          <div className="space-y-3">
            <Label>Course Duration</Label>
            <Input
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="eg: 5 months"
            />
          </div>
          <div className="space-y-3">
            <Label>Course Start Dates</Label>

            <Input
              type="date"
              onChange={handleStartDateAdd}
              className="w-full"
            />

            <div className="flex flex-wrap gap-2 mt-2">
              {startDates.map((date, index) => (
                <span
                  key={index}
                  className="bg-green-100 text-green-700 px-3 py-1 rounded-md flex items-center gap-2 text-sm"
                >
                  {moment(date).format("MMM Do YYYY")}
                  <button
                    type="button"
                    onClick={() => removeStartDate(date)}
                    className="text-red-500 hover:text-red-700"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Label>Tutor</Label>
            <Select
              value={formData.tutorId}
              onValueChange={(value) => {
                setFormData((prev) => ({
                  ...prev,
                  tutorId: value,
                }));
              }}
            >
              <SelectTrigger className="w-full bg-white">
                <SelectValue placeholder="Select Tutor" />
              </SelectTrigger>
              <SelectContent className="w-full flex flex-col">
                {tutor?.map((item, index) => (
                  <SelectItem
                    key={index}
                    value={item?.id || ""}
                    className="text-black"
                  >
                    {item.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </section>
        <div className="space-y-4">
          <Label>Course Syllabus</Label>

          {/* Add Topic */}
          <div className="flex gap-2">
            <Input
              placeholder="Topic title (e.g. Introduction to Search & SEO)"
              value={newTopic}
              onChange={(e) => setNewTopic(e.target.value)}
            />
            <Button type="button" onClick={addTopic}>
              Add Topic
            </Button>
          </div>

          {/* Topics */}
          <div className="space-y-4">
            {syllabus.map((item, topicIndex) => (
              <div key={topicIndex} className="border rounded-md p-4 space-y-3">
                <div className="flex flex-wrap space-y-2 justify-between items-center">
                  <h4 className="font-semibold">{item.topic}</h4>
                  <button
                    type="button"
                    onClick={() => removeTopic(topicIndex)}
                    className="text-red-500 text-sm"
                  >
                    Remove Topic
                  </button>
                </div>

                {/* Add Chapter */}
                <Input
                  placeholder="Add chapter & press Enter"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addChapter(topicIndex, e.currentTarget.value);
                      e.currentTarget.value = "";
                    }
                  }}
                />

                {/* Chapters */}
                <ul className="space-y-2">
                  {item.chapter.map((chapter, chapterIndex) => (
                    <li
                      key={chapterIndex}
                      className="flex justify-between bg-gray-50 p-2 font-medium rounded text-xs"
                    >
                      {chapter}
                      <button
                        type="button"
                        onClick={() => removeChapter(topicIndex, chapterIndex)}
                        className="text-red-500"
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <Label>Course Description</Label>
          <ReactQuillEditor
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="h-[18em] mb-26"
          />
        </div>
        <div className="space-y-3">
          <Label>
            Course Features (Hit Enter after adding course features)
          </Label>
          <div className="flex flex-wrap gap-4 ">
            <Input
              type="text"
              onKeyDown={handleCourseFeatureInput}
              placeholder="Attract organic traffic to the web site"
            />

            {coursefeature.map((course, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-700 px-2 text-sm py-1 rounded-md flex items-center gap-1"
              >
                {course}
                <button
                  type="button"
                  onClick={() => removeCourseFeature(course)}
                  className="text-xl text-red-500 hover:text-red-700"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <Label>
            Course Eligibility (Hit Enter after adding course eligibility)
          </Label>
          <div className="flex flex-wrap gap-4 ">
            <Input
              type="text"
              onKeyDown={handleEligibilityInput}
              placeholder="No special qualification is needed to join the SEO training"
            />

            {eligibility.map((eligible, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-700 px-2 text-sm py-1 rounded-md flex items-center gap-1"
              >
                {eligible}
                <button
                  type="button"
                  onClick={() => removeEligibility(eligible)}
                  className="text-xl text-red-500 hover:text-red-700"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        </div>
        <section className="grid md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <Label>Course Feature Image ( 370 *290 )</Label>
            <S3UploadForm
              id={"course-feature-image"}
              multiple={false}
              onUploadComplete={handleUploadFeatureImage}
              isrequired={false}
            />

            <figure>
              {featureImage && (
                <Image
                  src={featureImage}
                  alt="feature-image"
                  width={500}
                  height={500}
                  className="h-[20em]  w-full object-contain"
                />
              )}
            </figure>
          </div>
          <div className="space-y-3">
            <Label>Course Banner ( 1520 * 400 )</Label>
            <S3UploadForm
              id={"course-banner-image"}
              multiple={false}
              onUploadComplete={handleUploadBanner}
              isrequired={false}
            />

            <figure>
              {banner && (
                <Image
                  src={banner}
                  alt="banner-image"
                  width={500}
                  height={500}
                  className="h-[20em]  w-full object-contain"
                />
              )}
            </figure>
          </div>
        </section>
        <Button type="submit" disabled={loading}>
          {loading ? (
            <div className="flex gap-2">
              <Loader className="animate-spin h-4 w-4" />
              Updating
            </div>
          ) : (
            "Update"
          )}
        </Button>{" "}
      </form>
    </div>
  );
};

export default CourseAdd;
