"use client";
import SpringModal from "@/components/spring-modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MESSAGES } from "@/constants/messages";
import S3UploadForm from "@/lib/s3-upload";
import { careerService } from "@/services/career-service";
import { Question } from "@/types/career";
import { Loader } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const ApplicationForm = () => {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<
    { questionId: string; textAnswer: string }[]
  >([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resumeUrl: "",
    coverLetter: "",
    careerId: id,
    salary: "",
    answers: [],
  });
  const [errors, setErrors] = useState({
    resumeUrl: "",
    coverLetter: "",
  });

  const handleUploadPDF = (urls: string[]) => {
    setFormData((prev) => ({
      ...prev,
      resumeUrl: urls[0],
    }));
  };

  const handleUploadCoverLetter = (urls: string[]) => {
    setFormData((prev) => ({
      ...prev,
      coverLetter: urls[0],
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers((prev) =>
      prev.map((ans) =>
        ans.questionId === questionId ? { ...ans, textAnswer: value } : ans
      )
    );
  };

  useEffect(() => {
    const fetchCareer = async () => {
      try {
        setLoading(true);
        const res = await careerService.fetchById(id);
        const careerData = res.career;

        if (Array.isArray(careerData.questions)) {
          setQuestions(careerData.questions);

          setAnswers(
            careerData.questions.map((q: Question) => ({
              questionId: q.id,
              textAnswer: "",
            }))
          );
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCareer();
  }, [id]);
  const validateForm = () => {
    let valid = true;
    const newErrors = { ...errors };
    const missingFields: string[] = [];

    // Resume validation
    if (!formData.resumeUrl) {
      newErrors.resumeUrl = "Resume is required";
      missingFields.push("Resume");
      valid = false;
    } else {
      newErrors.resumeUrl = "";
    }

    // Cover letter validation
    if (!formData.coverLetter) {
      newErrors.coverLetter = "Cover Letter is required";
      missingFields.push("Cover Letter");
      valid = false;
    } else {
      newErrors.coverLetter = "";
    }

    if (!valid) {
      toast.error(`Please upload: ${missingFields.join(", ")}`);
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setSubmitting(true);
      const payload = {
        ...formData,
        answers,
      };
      await careerService.applyCareer(payload);
      toast.success(MESSAGES.CAREER.UPDATE_SUCCESS);

      setIsOpen(true);
      router.push("/careers");
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setSubmitting(false);
    }
  };



  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full">
      <SpringModal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        message="Thank you for your applying. We will contact you soon"
      />
      <section className="space-y-4">
        <h3 className="font-semibold ">Personal Information</h3>
        <div className="space-y-4">
          <label className="text-xs text-lighttext font-medium">
            Full Name
          </label>
          <Input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="space-y-4">
          <label className="text-xs text-lighttext font-medium">Email</label>
          <Input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="space-y-4">
          <label className="text-xs text-lighttext font-medium">
            Contact Number
          </label>
          <Input
            type="number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>
        <div className="grid grid-cols-2">
          <div className="space-y-4">
            <label className="text-xs text-lighttext font-medium">Resume</label>
            <S3UploadForm
              fileType="pdf"
              id={"pdf"}
              multiple={false}
              onUploadComplete={handleUploadPDF}
            />
            {errors.resumeUrl && (
              <p className="text-red-500 text-sm mt-1 font-medium">
                {errors.resumeUrl}
              </p>
            )}
          </div>
          <div className="space-y-4">
            <label className="text-xs text-lighttext font-medium">
              Cover Letter
            </label>
            <S3UploadForm
              fileType="pdf"
              id={"cover"}
              multiple={false}
              onUploadComplete={handleUploadCoverLetter}
            />
            {errors.coverLetter && (
              <p className="text-red-500 text-sm mt-1 font-medium">
                {errors.coverLetter}
              </p>
            )}
          </div>
        </div>
      </section>
      <section className="space-y-4">
        <h3 className="font-semibold ">Questions</h3>
        <div className="space-y-4">
          {questions.map((q) => {
            const ans = answers.find((a) => a.questionId === q.id);
            return (
              <div key={q.id} className="flex flex-col gap-2">
                <label className="text-xs text-lighttext font-medium">
                  {q.text}
                </label>
                <Input
                  type="text"
                  value={ans?.textAnswer || ""}
                  onChange={(e) =>
                    handleAnswerChange(q?.id || "", e.target.value)
                  }
                  required
                />
              </div>
            );
          })}
        </div>
      </section>
      <Button
        type="submit"
        disabled={submitting}
        className=" py-6 w-full bg-green-500 hover:bg-secondarymain ease-in-out duration-300"
      >
        {submitting ? (
          <div className="flex gap-2">
            <Loader className="animate-spin h-4 w-4" />
            Submitting
          </div>
        ) : (
          "Apply"
        )}
      </Button>{" "}
      {submitting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/40">
          <div className="flex flex-col items-center justify-center bg-white p-6 rounded-2xl shadow-lg">
            <Loader className="animate-spin h-6 w-6 text-green-500 mb-2" />
            <p className="text-sm text-gray-700 font-medium">
              Submitting your application...
            </p>
          </div>
        </div>
      )}
    </form>
  );
};

export default ApplicationForm;
