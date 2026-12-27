"use client";
import React from "react";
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
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { auditService } from "@/services/audit-service";
import { AuditRequest } from "@/types/audit";
import NoData from "../no-data";

const STATUSES = ["NEW", "CONTACTED", "DONE"] as const;

const statusBadge = (status: string) =>
  status === "DONE"
    ? "bg-green-500/20 text-green-600"
    : status === "CONTACTED"
      ? "bg-amber-500/20 text-amber-600"
      : "bg-secondarymain/10 text-secondarymain";

const AuditRequestsPage = () => {
  const {
    data,
    isLoading,
    refetch: mutate,
  } = useQuery<AuditRequest[]>({
    queryKey: ["audit-requests"],
    queryFn: () => auditService.fetchAllAuditRequests(),
  });

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await auditService.updateAuditRequestStatus(id, status);
      toast.success("Status updated");
      mutate();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Update failed");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await auditService.deleteAuditRequest(id);
      toast.success("Audit request deleted");
      mutate();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Delete failed");
    }
  };

  if (isLoading) return <TableSkeleton />;

  const requests = data ?? [];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-lg font-semibold text-secondarymain">
          Audit Requests
        </h2>
      </div>

      {requests.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="hidden md:table-cell">Contact</TableHead>
              <TableHead>Website</TableHead>
              <TableHead className="hidden md:table-cell">Score</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden lg:table-cell">Date</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map((request) => (
              <TableRow key={request.id}>
                <TableCell className="font-medium">{request.name}</TableCell>
                <TableCell className="hidden md:table-cell">
                  <div className="text-sm">{request.email}</div>
                  {request.phone && (
                    <div className="text-xs text-zinc-500">{request.phone}</div>
                  )}
                </TableCell>
                <TableCell>
                  <a
                    href={request.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-secondarymain hover:underline break-all"
                  >
                    {request.websiteUrl}
                  </a>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {request.score ?? "—"}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Badge className={statusBadge(request.status)}>
                      {request.status}
                    </Badge>
                    <select
                      value={request.status}
                      onChange={(e) =>
                        handleStatusChange(request.id, e.target.value)
                      }
                      className="rounded-md border border-input bg-white px-2 py-1 text-xs"
                    >
                      {STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                </TableCell>
                <TableCell className="hidden lg:table-cell">
                  {new Date(request.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <button className="text-red-500 cursor-pointer text-sm">
                        Delete
                      </button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete audit request?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This permanently deletes the request from{" "}
                          {request.name} for {request.websiteUrl}.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(request.id)}
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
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

export default AuditRequestsPage;
