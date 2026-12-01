import { Button } from "@/components/ui/button";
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
import { MESSAGES } from "@/constants/messages";
import NoData from "../no-data";
import DemoSiteTable from "@/components/tables/demo-site-table";

const DemoSitePage = async () => {
  let demoSites: DemoSite[] = [];
  try {
    demoSites = await demoSiteService.fetchAllDemoSite();
  } catch (error) {
    console.error(MESSAGES.DEMO_SITES.ERROR, error);
    demoSites = [];
  }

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

      {demoSites.length > 0 ? (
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
