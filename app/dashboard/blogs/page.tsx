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

import Link from "next/link";
import Image from "next/image";

const page = () => {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-black text-base font-semibold">Blogs</h2>
        <Link href="/dashboard/brands/add">
          <Button>
            <Icon icon="gridicons:add" width="24" height="24" />
            Add Blogs
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div className="flex flex-wrap sm:flex-nowrap gap-4 items-center p-4 shadow-sm  bg-zinc-50 border border-primarymain/20 hover:bg-white ease-in-out duration-300  rounded-md group">
          <Image
            src="/logo/logo.png"
            alt="avatar"
            width={1000}
            height={1000}
            className="sm:w-52 w-full h-40 object-cover rounded-md  "
          />
          <div className="space-y-2">
            <p className="text-xs text-secondarymain">22025-7-8</p>
            <h2 className="text-base font-semibold text-black/80">
              How to Build a Scalable Frontend Architecture
            </h2>
            <p className="text-lighttext line-clamp-3 text-sm">
              lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non
              risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing
              in, lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
              non risus. Suspendisse
            </p>
            <div className="flex items-center gap-2">
              <Link href={`/dashboard/blogs/edit`}>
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
                      This action cannot be undone. This will permanently remove
                      your data from our servers.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Continue</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
