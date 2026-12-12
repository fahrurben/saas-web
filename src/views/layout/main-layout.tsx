import { AppShell, Layout, Spinner } from "@astryxdesign/core";
import { Outlet } from "react-router";
import { NavIcon } from "@astryxdesign/core/NavIcon";

import {
  ChartBarIcon as ChartIcon,
  FolderIcon,
  UsersIcon,
  Cog6ToothIcon as SettingsIcon,
} from "@heroicons/react/24/outline";
import { HomeIcon } from "@heroicons/react/24/solid";
import { CubeIcon as PackageIcon } from "@heroicons/react/24/outline";
import { UserIcon } from "@heroicons/react/24/outline";
import { CreditCardIcon } from "@heroicons/react/24/outline";
import {
  SideNav,
  SideNavHeading,
  SideNavItem,
  SideNavSection,
} from "@astryxdesign/core/SideNav";
import { useLoading } from "../../common/useLoadingHooks";
import { cn } from "../../common/helpers";

const SideBar = () => {
  return (
    <SideNav
      header={
        <SideNavHeading
          icon={
            <NavIcon icon={<PackageIcon style={{ width: 16, height: 16 }} />} />
          }
          heading="SAAS STARTER"
          headingHref="#"
        />
      }
    >
      <SideNavSection title="Main" isHeaderHidden>
        <SideNavItem label="Dashboard" icon={HomeIcon} isSelected href="#" />
        <SideNavItem label="Analytics" icon={ChartIcon} href="#" />
        <SideNavItem label="Projects" icon={FolderIcon} href="#" />
      </SideNavSection>
      <SideNavSection title="Organization">
        <SideNavItem label="Team" icon={UsersIcon} href="/users" />
        <SideNavItem label="Settings" icon={SettingsIcon} href="#">
          <SideNavItem label="Profile" icon={UserIcon} href="/update-profile" />
          <SideNavItem
            label="Subscription"
            icon={CreditCardIcon}
            href="/subscription"
          />
        </SideNavItem>
      </SideNavSection>
    </SideNav>
  );
};

const MainLayout = () => {
  const { isLoading } = useLoading();

  return (
    <AppShell
      contentPadding={6}
      style={{ minHeight: "100%" }}
      sideNav={<SideBar />}
    >
      <Layout
        content={
          <>
            <Outlet />
            {isLoading && (
              <div
                className={cn(
                  "absolute inset-0 bg-[#e5e7eb]/30 z-50 flex justify-center items-center",
                )}
              >
                <Spinner size="xl" />
              </div>
            )}
          </>
        }
      />
    </AppShell>
  );
};

export default MainLayout;
