"use client";
import { Icon } from "@iconify/react";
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
import { Contact } from "@/types/contact";
import toast from "react-hot-toast";
import { Label } from "@/components/ui/label";
import Loading from "@/app/loading";
import { MESSAGES } from "@/constants/messages";
import useSWR from "swr";
import { contactService } from "@/services/inbox-service";
import NoData from "../no-data";
import DashboardPagination from "@/components/dashboard-pagination";

const ContactInbox = () => {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchInbox = async (): Promise<Contact[]> => {
    const res = await contactService.fetchAllInbox(page);
    setTotalPages(res?.meta?.totalPages ?? 1);

    return res.contacts;
  };

  const {
    data: inbox,
    error,
    isLoading,
    mutate,
  } = useSWR(["contactInbox", page], fetchInbox, {
    revalidateOnFocus: true,
  });

  const handleDelete = async (id: string) => {
    try {
      await contactService.deleteContact(id);
      toast.success(MESSAGES.CONTACT.DELETE_SUCCESS);
      mutate();
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    }
  };

  if (isLoading) return <Loading />;

  if (error) {
    return <NoData />;
  }

  return (
    <div>
      <h2 className="text-secondarymain text-base font-semibold mb-6">Inbox</h2>

      {inbox && inbox.length > 0 ? (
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
              {inbox.map((item) => (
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
                          onClick={() => setSelectedContact(item)}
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
                              Inbox Details
                            </AlertDialogTitle>
                            <AlertDialogDescription className="space-y-2">
                              {selectedContact && (
                                <div className="grid grid-cols-2  gap-4">
                                  <div className="space-y-2">
                                    <Label className="text-xs">Full Name</Label>
                                    <p className="border rounded-md md:p-3 p-2 text-start overflow-x-auto">
                                      {selectedContact.name}
                                    </p>
                                  </div>
                                  <div className="space-y-2">
                                    <Label className="text-xs">Email</Label>
                                    <p className="border rounded-md md:p-3 p-2 text-start overflow-x-auto">
                                      {selectedContact.email}
                                    </p>
                                  </div>
                                  <div className="space-y-2">
                                    <Label className="text-xs">Contact</Label>
                                    <p className="border rounded-md md:p-3 p-2 text-start overflow-x-auto">
                                      {selectedContact.phone}
                                    </p>
                                  </div>
                                  <div className="space-y-2">
                                    <Label className="text-xs">Address</Label>
                                    <p className="border rounded-md md:p-3 p-2 text-start overflow-x-auto">
                                      {selectedContact.address}
                                    </p>
                                  </div>
                                  <div className="space-y-2 col-span-2">
                                    <Label className="text-xs">Message</Label>
                                    <p className="border h-20 rounded-md md:p-3 p-2 text-start overflow-x-auto">
                                      {selectedContact.phone}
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

export default ContactInbox;
