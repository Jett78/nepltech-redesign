"use client";
import { Button } from "@/components/ui/button";
import { TableSkeleton } from "@/components/dashboard-skeletons";
import { useQuery } from "@tanstack/react-query";
import { Icon } from "@iconify/react";
import Link from "next/link";
import React from "react";
import { demoSiteService } from "@/services/demo-site-service";
import { DemoSite } from "@/types/demo-site";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import NoData from "../no-data";
import DemoSiteTable from "@/components/tables/demo-site-table";

const DemoSitePage = () => {
  const { data: demoSites = [], isLoading } = useQuery<DemoSite[]>({
    queryKey: ["demo-sites"],
    queryFn: () => demoSiteService.fetchAllDemoSite(),
  });

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-lg font-semibold text-secondarymain">Demo Sites</h2>
        <Link href="/dashboard/demo-sites/add">
          <Button className="flex items-center gap-2">
            <Icon icon="gridicons:add" width="20" height="20" />
            Add Demo Site
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <TableSkeleton />
      ) : demoSites.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Demo Site Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="hidden md:table-cell">
                Project Type
              </TableHead>
              <TableHead className="hidden md:table-cell">
                Cover Image
              </TableHead>
              <TableHead className="hidden md:table-cell">Status</TableHead>
              <TableHead className="hidden md:table-cell">Created At</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {demoSites.map((site) => (
              <DemoSiteTable key={site.id} site={site} />
            ))}
          </TableBody>
        </Table>
      ) : (
        <NoData />
      )}
    </div>
  );
};

export default DemoSitePage;
