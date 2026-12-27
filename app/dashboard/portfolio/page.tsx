"use client";
import { Button } from "@/components/ui/button";
import { TableSkeleton } from "@/components/dashboard-skeletons";
import { useQuery } from "@tanstack/react-query";
import { Icon } from "@iconify/react";
import Link from "next/link";
import React from "react";
import { portfolioService } from "@/services/portfolio-service";
import { Portfolio } from "@/types/portfolio";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import NoData from "../no-data";
import PortfolioTable from "@/components/tables/portfolio-table";

const PortfolioPage = () => {
  const { data: portfolio = [], isLoading } = useQuery<Portfolio[]>({
    queryKey: ["portfolio"],
    queryFn: () => portfolioService.fetchAllPortfolio(),
  });

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-lg font-semibold text-secondarymain">Portfolio</h2>
        <Link href="/dashboard/portfolio/add">
          <Button className="flex items-center gap-2">
            <Icon icon="gridicons:add" width="20" height="20" />
            Add Portfolio
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <TableSkeleton />
      ) : portfolio.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Portfolio Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="hidden md:table-cell">
                Cover Image
              </TableHead>
              <TableHead className="hidden md:table-cell">Status</TableHead>
              <TableHead className="hidden md:table-cell">Created At</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {portfolio.map((por) => (
              <PortfolioTable key={por.id} por={por} />
            ))}
          </TableBody>
        </Table>
      ) : (
        <NoData />
      )}
    </div>
  );
};

export default PortfolioPage;
