"use client";
import { Icon } from "@iconify/react";
import React, { useEffect, useState } from "react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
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
import { Contact } from "@/types/contact";
import { contactService } from "@/services/inbox-service";
import { Label } from "@/components/ui/label";
import NoData from "../no-data";
import toast from "react-hot-toast";
import Loading from "@/app/loading";

const InoxPage = () => {
  const [loading, setLoading] = useState(false);
  const [inbox, setInbox] = React.useState<Contact[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchInbox = async () => {
      try {
        setLoading(true);
        const inbox: Contact[] = await contactService.fetchAllInbox();
        setInbox(inbox);
      } catch (error) {
        if (error instanceof Error) toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchInbox();
  }, []);

  if (loading) return <Loading />;

  return (
    <div>
      <h2 className="text-secondarymain text-base font-semibold mb-6">Inbox</h2>

      {inbox.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Full Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Message</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inbox.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.email}</TableCell>
                <TableCell>{item.phone.slice(0, 15)}</TableCell>

                <TableCell>
                  <div className="flex items-center gap-2">
                    <AlertDialog>
                      <AlertDialogTrigger
                        onClick={() => setSelectedMessage(item.message)}
                      >
                        <Icon
                          icon="iconamoon:eye-light"
                          width="24"
                          height="24"
                          className="text-primarymain"
                        />
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogDescription className="space-y-4">
                            <Label>Message</Label>
                            <div className="whitespace-pre-line my-4 border rounded-md p-4">
                              {selectedMessage}
                            </div>
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogCancel className="bg-primarymain hover:bg-primarymain/90 hover:text-white  text-white">
                          Cancel
                        </AlertDialogCancel>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div>
          <NoData />
        </div>
      )}
    </div>
  );
};

export default InoxPage;
