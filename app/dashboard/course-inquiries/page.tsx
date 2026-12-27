"use client";
import { Icon } from "@iconify/react";
import { TableSkeleton } from "@/components/dashboard-skeletons";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useState } from "react";
import toast from "react-hot-toast";
import { Label } from "@/components/ui/label";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import NoData from "../no-data";
import { useEffect } from "react";
import { courseService } from "@/services/course-service";

type CourseInquiryProps = {
    id:string;
  name: string;
  email: string;
  phone: string;
};

const CourseInquiry = () => {
  const queryClient = useQueryClient();
  const [selectedInquiry, setSelectedInquiry] =
    useState<CourseInquiryProps | null>(null);

  const fetchInquiry = async (): Promise<CourseInquiryProps[]> => {
    const res = await courseService.fetchAllCourseInquiry();

    return res;
  };

  useEffect(() => {
    courseService.markInquiryRead().then(() => {
      queryClient.invalidateQueries({ queryKey: ["inquiryUnreadCount"] });
      mutate();
    });
  }, []);

  const {
    data: inquiry,
    error,
    isLoading,
    refetch: mutate,
  } = useQuery({
    queryKey: ["course-inquiries"],
    queryFn: fetchInquiry,
  });

  const handleDelete = async (id: string) => {
    try {
      await courseService.deleteCourseInquiry(id);
      toast.success("Inquiry Info Deleted Successfully");
      mutate();
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    }
  };

  if (isLoading) return <TableSkeleton />;

  if (error) {
    return <NoData />;
  }

  return (
    <div>
      <h2 className="text-secondarymain text-base font-semibold mb-6">
        Course Inquiry
      </h2>

      {inquiry && inquiry.length > 0 ? (
        <section>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Full Name</TableHead>
                <TableHead className="hidden md:table-cell">Email</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inquiry.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.name}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    {item.email}
                  </TableCell>
                  <TableCell>{item.phone.slice(0, 15)}</TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2">
                      <AlertDialog>
                        <AlertDialogTrigger
                          onClick={() => setSelectedInquiry(item)}
                        >
                          <Icon
                            icon="iconamoon:eye-light"
                            width="22"
                            height="22"
                            className="text-secondarymain hover:scale-110 ease-in-out duration-200"
                          />
                        </AlertDialogTrigger>
                        <AlertDialogContent className="sm:max-w-2xl">
                          <AlertDialogHeader>
                            <AlertDialogTitle className="text-center">
                              Inquiry Details
                            </AlertDialogTitle>
                            <AlertDialogDescription className="space-y-2">
                              {selectedInquiry && (
                                <div className="space-y-4">
                                  <div className="space-y-2">
                                    <Label className="text-xs">Full Name</Label>
                                    <p className="border rounded-md md:p-3 p-2 text-start ">
                                      {selectedInquiry.name}
                                    </p>
                                  </div>
                                  <div className="space-y-2">
                                    <Label className="text-xs">Email</Label>
                                    <p className="border rounded-md md:p-3 p-2 text-start overflow-x-auto">
                                      {selectedInquiry.email}
                                    </p>
                                  </div>
                                  <div className="space-y-2 col-span-2">
                                    <Label className="text-xs">Contact</Label>
                                    <p className="border rounded-md md:p-3 p-2 text-start overflow-x-auto">
                                      {selectedInquiry.phone}
                                    </p>
                                  </div>
                                </div>
                              )}
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogCancel className="w-fit bg-primarymain hover:bg-primarymain/90 hover:text-white  text-white">
                            Cancel
                          </AlertDialogCancel>
                        </AlertDialogContent>
                      </AlertDialog>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Icon
                            icon="ant-design:delete-outlined"
                            width="24"
                            height="24"
                            className="text-red-500 bg-white p-1 rounded-full hover:scale-125 ease-in-out duration-300"
                          />
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              Are you absolutely sure?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will
                              permanently remove from your dashboard.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(item.id || "")}
                            >
                              Continue
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>
      ) : (
        <NoData />
      )}
    </div>
  );
};

export default CourseInquiry;
