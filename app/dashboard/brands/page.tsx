import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import React from "react";
import Link from "next/link";
import { Brand } from "@/types/brand";
import { brandService } from "@/services/brand-service";
import NoData from "../no-data";
import { MESSAGES } from "@/constants/messages";
import BrandTable from "@/components/tables/brand-table";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const page = async () => {
  let brand: Brand[] = [];
  try {
    brand = await brandService.fetchAllBrand();
  } catch (error) {
    console.error(MESSAGES.BRAND.ERROR, error);
    brand = [];
  }
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-secondarymain text-base font-semibold">Brands</h2>
        <Link href="/dashboard/brands/add">
          <Button>
            <Icon icon="gridicons:add" width="24" height="24" />
            Add Brand
          </Button>
        </Link>
      </div>

      {brand.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Brand Name</TableHead>
              <TableHead className="hidden md:table-cell">
                Cover Image
              </TableHead>
              <TableHead className="hidden md:table-cell">Status</TableHead>
              <TableHead className="hidden md:table-cell">Created At</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {brand.map((brand) => (
              <BrandTable key={brand.id} brand={brand} />
            ))}
          </TableBody>
        </Table>
      ) : (
        <NoData />
      )}
    </div>
  );
};

export default page;
