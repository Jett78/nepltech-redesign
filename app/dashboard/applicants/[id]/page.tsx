"use client";
import { Icon } from "@iconify/react";
import { FormSkeleton } from "@/components/dashboard-skeletons";
import React, { useEffect, useState } from "react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import NoData from "../../no-data";
import toast from "react-hot-toast";
import { careerService } from "@/services/career-service";
import { useParams } from "next/navigation";
import { Answers, Applicant } from "@/types/career";
import Link from "next/link";
import moment from "moment";
import { useQueryClient } from "@tanstack/react-query";

const ApplicantsPage = () => {
  const queryClient = useQueryClient();
  const params = useParams();
  const id = params.id as string;
  const [loading, setLoading] = useState(false);
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [selectedApplicant, setSelectedApplicant] = useState<any>(null); // eslint-disable-line @typescript-eslint/no-explicit-any
  const [jobTitle, setJobTitle] = useState<string>("");

  useEffect(() => {
    careerService.markRead().then(() => {
      queryClient.invalidateQueries({ queryKey: ["applicantUnreadCount"] });
    });
  }, []);

  useEffect(() => {
    const fetchApplicant = async () => {
      try {
        setLoading(true);
        const res = await careerService.fetchById(id);
        const data = res?.career?.applicants || [];
        setJobTitle(res.career.title);
        setApplicants(data);
      } catch (error) {
        if (error instanceof Error) toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchApplicant();
  }, [id]);

  if (loading) return <FormSkeleton />;

  return (
    <div>
      <div className="flex gap-12 items-center">
        <h2 className=" text-sm font-semibold mb-6">
          Vacancy: <span className="text-green-500">{jobTitle}</span>
        </h2>

        <h2 className=" text-sm font-semibold mb-6">
          Applications:{" "}
          <span className="text-green-500">{applicants?.length}</span>
        </h2>
      </div>

      {applicants.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Full Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Applied Date</TableHead>
              <TableHead>Resources (PDF)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {applicants.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.email}</TableCell>
                <TableCell>{item.phone?.slice(0, 15)}</TableCell>
                <TableCell>
                  {moment(item.appliedAt).format("MMM Do YYYY")}
                </TableCell>
                <TableCell className="flex gap-4">
                  <Link href={item.resumeUrl} target="_blank">
                    <Icon
                      icon="material-icon-theme:pdf"
                      width="24"
                      height="24"
                    />
                  </Link>
                  <Link href={item.coverLetter} target="_blank">
                    <Icon
                      icon="material-icon-theme:email"
                      width="24"
                      height="24"
                    />
                  </Link>

                  <AlertDialog>
                    <AlertDialogTrigger
                      onClick={() => setSelectedApplicant(item)}
                    >
                      <Icon
                        icon="fluent-color:chat-bubbles-question-16"
                        width="24"
                        height="24"
                      />
                    </AlertDialogTrigger>

                    <AlertDialogContent className="!max-w-2xl overflow-y-scroll max-h-[80vh]">
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Answers from {selectedApplicant?.name}
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          {selectedApplicant?.answers?.length > 0 ? (
                            <div className="space-y-4 mt-4">
                              {selectedApplicant.answers.map(
                                (ans: Answers, index: number) => (
                                  <div
                                    key={ans.id}
                                    className="border rounded-lg p-4"
                                  >
                                    <p className="font-medium text-gray-800 text-xs">
                                      <span className="text-red-500">
                                        Q{index + 1}
                                      </span>
                                      : {ans.question?.text}
                                    </p>
                                    <p className="text-gray-600 mt-2 text-xs">
                                      <span className="font-semibold text-green-500">
                                        Answer:
                                      </span>{" "}
                                      {ans.textAnswer || "N/A"}
                                    </p>
                                  </div>
                                )
                              )}
                            </div>
                          ) : (
                            <p className="text-gray-500 mt-2">
                              No answers provided.
                            </p>
                          )}
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogCancel className="bg-primarymain hover:bg-primarymain/90 hover:text-white w-fit px-4 text-white">
                        Close
                      </AlertDialogCancel>
                    </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <NoData />
      )}
    </div>
  );
};

export default ApplicantsPage;
