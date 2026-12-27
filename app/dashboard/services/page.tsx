"use client";
import { Button } from "@/components/ui/button";
import { TableSkeleton } from "@/components/dashboard-skeletons";
import { useQuery } from "@tanstack/react-query";
import { Icon } from "@iconify/react";
import Link from "next/link";
import React from "react";
import { serviceService } from "@/services/service-service";
import { ServiceItem } from "@/types/service";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import NoData from "../no-data";
import ServiceTable from "@/components/tables/service-table";

const ServicesPage = () => {
  const { data: services = [], isLoading } = useQuery<ServiceItem[]>({
    queryKey: ["services"],
    queryFn: () => serviceService.fetchAllServices(),
  });

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-lg font-semibold text-secondarymain">Services</h2>
        <Link href="/dashboard/services/add">
          <Button className="flex items-center gap-2">
            <Icon icon="gridicons:add" width="20" height="20" />
            Add Service
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <TableSkeleton />
      ) : services.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Service Name</TableHead>
              <TableHead className="hidden md:table-cell">
                Cover Image
              </TableHead>
              <TableHead className="hidden md:table-cell">
                Sort Order
              </TableHead>
              <TableHead className="hidden md:table-cell">Created At</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {services.map((service) => (
              <ServiceTable key={service.id} service={service} />
            ))}
          </TableBody>
        </Table>
      ) : (
        <NoData />
      )}
    </div>
  );
};

export default ServicesPage;
