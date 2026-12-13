import {
  AppShell,
  Icon,
  IconButton,
  Layout,
  Spinner,
} from "@astryxdesign/core";
import { Outlet, useLocation, useNavigate } from "react-router";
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
import { PowerIcon } from "@heroicons/react/24/outline";
import {
  SideNav,
  SideNavHeading,
  SideNavItem,
  SideNavSection,
} from "@astryxdesign/core/SideNav";
import { useLoading } from "../../common/useLoadingHooks";
import { cn } from "../../common/helpers";
import { useAuth } from "../../services/auth/auth-context";

const SideBar = () => {
  const { isAuthenticated, profile, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <SideNav
      header={
        <SideNavHeading
          icon={
            <NavIcon icon={<PackageIcon style={{ width: 16, height: 16 }} />} />
          }
          heading="SAAS STARTER"
          headingHref="/"
        />
      }
    >
      <div className="px-2 flex justify-between leading-[1.8]">
        Hi, {profile?.user?.full_name}
        <IconButton
          label="Logout"
          icon={<Icon icon={PowerIcon} color="inherit" />}
          onClick={() => {
            logout();
            navigate("/login");
          }}
        />
      </div>
      <SideNavSection title="Main" isHeaderHidden>
        <SideNavItem
          label="Dashboard"
          icon={HomeIcon}
          isSelected={location.pathname === "/"}
          href="/"
        />
      </SideNavSection>
      <SideNavSection title="Organization">
        <SideNavItem
          label="Team"
          icon={UsersIcon}
          href="/users"
          isSelected={location.pathname === "/users"}
        />
        <SideNavItem label="Settings" icon={SettingsIcon} href="#">
          <SideNavItem label="Profile" icon={UserIcon} href="/update-profile" />
          <SideNavItem
            label="Subscription"
            icon={CreditCardIcon}
            href="/subscription"
            isSelected={location.pathname === "/subscription"}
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
