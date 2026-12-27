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
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Label } from "@/components/ui/label";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import NoData from "../no-data";
import DashboardPagination from "@/components/dashboard-pagination";
import { courseService } from "@/services/course-service";
import { Student } from "@/types/course";
import moment from "moment";

const Students = () => {
  const queryClient = useQueryClient();
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const fetchStudent = async (): Promise<Student[]> => {
    const res = await courseService.fetchAllStudent(page);
    setTotalPages(res?.meta?.totalPages ?? 1);
    return res;
  };

  useEffect(() => {
    courseService.markRead().then(() => {
      queryClient.invalidateQueries({ queryKey: ["studentUnreadCount"] });
      mutate();
    });
  }, []);

  const {
    data: students,
    error,
    isLoading,
    refetch: mutate,
  } = useQuery({
    queryKey: ["students", page],
    queryFn: fetchStudent,
  });

  const handleDelete = async (id: string) => {
    try {
      await courseService.deleteStudent(id);
      toast.success("Student deleted successfully");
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
        Students
      </h2>

      {students && students.length > 0 ? (
        <section>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Full Name</TableHead>
                <TableHead className="hidden md:table-cell">Email</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Class Start Date</TableHead>
                <TableHead>Applied At</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.name}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    {item.email}
                  </TableCell>
                  <TableCell>{item.phone}</TableCell>
                  <TableCell>{item.course}</TableCell>
                  <TableCell>
                    {" "}
                    {moment(item.startDate).format("MMM Do YYYY")}
                  </TableCell>
                  <TableCell>
                    {" "}
                    {moment(item.appliedAt).format("MMM Do YYYY")}
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2">
                      <AlertDialog>
                        <AlertDialogTrigger
                          onClick={() => setSelectedStudent(item)}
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
                              Student Details
                            </AlertDialogTitle>
                            <AlertDialogDescription className="space-y-2">
                              {selectedStudent && (
                                <div className="grid grid-cols-2  gap-4">
                                  <div className="space-y-2">
                                    <Label className="text-xs">Full Name</Label>
                                    <p className="border rounded-md md:p-3 p-2 text-start overflow-x-auto">
                                      {selectedStudent.name}
                                    </p>
                                  </div>
                                  <div className="space-y-2">
                                    <Label className="text-xs">Email</Label>
                                    <p className="border rounded-md md:p-3 p-2 text-start overflow-x-auto">
                                      {selectedStudent?.email || "NA"}
                                    </p>
                                  </div>
                                  <div className="space-y-2">
                                    <Label className="text-xs">Contact</Label>
                                    <p className="border rounded-md md:p-3 p-2 text-start overflow-x-auto">
                                      {selectedStudent.phone}
                                    </p>
                                  </div>
                                  <div className="space-y-2">
                                    <Label className="text-xs">Address</Label>
                                    <p className="border rounded-md md:p-3 p-2 text-start overflow-x-auto">
                                      {selectedStudent.address || "NA"}
                                    </p>
                                  </div>
                                  <div className="space-y-2 ">
                                    <Label className="text-xs">
                                      Class Start Date
                                    </Label>
                                    <p className="border rounded-md md:p-3 p-2 text-start overflow-x-auto">
                                      {moment(selectedStudent.startDate).format(
                                        "MMM Do YYYY"
                                      )}
                                    </p>
                                  </div>
                                  <div className="space-y-2 ">
                                    <Label className="text-xs">Course</Label>
                                    <p className="border rounded-md md:p-3 p-2 text-start overflow-x-auto">
                                      {selectedStudent.course}
                                    </p>
                                  </div>

                                  <div className="space-y-2 col-span-2">
                                    <Label className="text-xs">Message</Label>
                                    <p className="border h-20 rounded-md md:p-3 p-2 text-start overflow-x-auto">
                                      {selectedStudent.message || ""}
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

          <DashboardPagination
            page={page}
            setPage={setPage}
            totalPages={totalPages}
          />
        </section>
      ) : (
        <NoData />
      )}
    </div>
  );
};

export default Students;
