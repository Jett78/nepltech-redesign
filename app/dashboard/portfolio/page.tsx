import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import React from "react";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

const page = () => {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-black text-base font-semibold">Portfolio</h2>
        <Link href="/dashboard/portfolio/add">
          <Button>
            <Icon icon="gridicons:add" width="24" height="24" />
            Add Portfolio
          </Button>
        </Link>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Image</TableHead>
            <TableHead>Is Active</TableHead>

            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>La Cosmetics</TableCell>
            <TableCell>
              <Image
                src="/logo/logo.png"
                alt="portfolio image"
                width={100}
                height={100}
                className="h-14 sm:w-20 min-w-14 object-contain"
              />
            </TableCell>

            <TableCell>
              {" "}
              <Badge className="bg-green-500">Yes</Badge>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Link href={`/dashboard/portfolio/edit`}>
                  <Icon
                    icon="lucide:edit"
                    width="20"
                    height="20"
                    className="text-blue-500"
                  />
                </Link>
                <AlertDialog>
                  <AlertDialogTrigger>
                    <Icon
                      icon="ant-design:delete-outlined"
                      width="20"
                      height="20"
                      className="text-red-500"
                    />
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Are you absolutely sure?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently
                        remove your data from our servers.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
};

export default page;
