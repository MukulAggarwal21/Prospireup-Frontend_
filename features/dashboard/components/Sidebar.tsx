import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { FREELANCE_NAV_ITEMS } from "@/constants/freelance.constants";
import { JOB_NAV_ITEMS } from "@/constants/job.constants";
import { useToast } from "@/providers/toast-provider";
import Image from "next/image";
// Optimized Icons for tighter display
const Icons = {
  Overview: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
      />
    </svg>
  ),
  Job: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Freelance: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
    </svg>
  ),
  Interviews: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Bookmarks: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
    </svg>
  ),
  Blog: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
    </svg>
  ),
  Messages: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
  Payment: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  ),
  Account: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0c0 1.5 4 1.5 4 0M10 15h.01" />
    </svg>
  ),
  Support: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  Logout: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
  ),
};

interface MenuItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  hasSubmenu?: boolean;
  isExpanded?: boolean;
  onClick?: () => void;
  locked?: boolean;
}

const MenuItem = ({
  icon: Icon,
  label,
  active = false,
  hasSubmenu,
  isExpanded,
  onClick,
  locked = false,
}: MenuItemProps) => (
  <div
    onClick={onClick}
    className={`flex items-center px-4 py-2 rounded-lg text-[13px] font-medium transition-colors mb-1 select-none shrink-0
            ${
              locked
                ? 'opacity-40 cursor-not-allowed text-zinc-500'
                : active
                  ? 'bg-zinc-900 text-white shadow-sm cursor-pointer'
                  : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 cursor-pointer'
            }`}
  >
    <span className={`mr-3 ${active && !locked ? "text-white" : "text-zinc-400"}`}>
      <Icon />
    </span>
    <span className="flex-1 truncate">{label}</span>
    {hasSubmenu && (
      <svg
        className={`w-3 h-3 transition-transform duration-200 ${active ? "text-zinc-400" : "text-zinc-300"} ${isExpanded ? "rotate-90" : ""}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5l7 7-7 7"
        />
      </svg>
    )}
  </div>
);

interface SubMenuItemProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

const SubMenuItem = ({ label, active, onClick }: SubMenuItemProps) => (
  <div
    onClick={onClick}
    className={`pl-11 pr-4 py-1.5 text-[12px] cursor-pointer transition-colors rounded-md mb-0.5 select-none
            ${active ? "text-zinc-900 font-semibold bg-zinc-100" : "text-zinc-500 font-medium hover:text-zinc-700 hover:bg-zinc-50"}`}
  >
    {label}
  </div>
);

interface SidebarProps {
  onClose?: () => void;
  /** When true, all nav items are disabled and clicks show a toast instead of navigating */
  locked?: boolean;
}

const Sidebar = ({ onClose, locked = false }: SidebarProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const { addToast } = useToast();
  const [isFreelanceExpanded, setIsFreelanceExpanded] = useState(
    pathname.startsWith("/dashboard/freelancing"),
  );
  const [isJobExpanded, setIsJobExpanded] = useState(
    pathname.startsWith("/dashboard/jobs"),
  );

  const isActive = (path: string) => {
    if (
      path === "/dashboard" &&
      (pathname === "/dashboard" || pathname === "/dashboard/")
    )
      return true;
    if (path !== "/dashboard" && pathname.startsWith(path)) return true;
    return false;
  };

  const isExactActive = (path: string) => {
    return pathname === path || pathname === path + "/";
  };

  const isFreelanceSection = pathname.startsWith("/dashboard/freelancing");
  const isJobSection = pathname.startsWith("/dashboard/jobs");

  const handleNavigation = (path: string) => {
    if (locked) {
      addToast('Complete your profile setup to access this section', 'info');
      return;
    }
    // Collapse freelance menu when navigating away from freelance section
    if (!path.startsWith("/dashboard/freelancing")) {
      setIsFreelanceExpanded(false);
    }
    // Collapse job menu when navigating away from jobs section
    if (!path.startsWith("/dashboard/jobs")) {
      setIsJobExpanded(false);
    }
    router.push(path);
    if (onClose) onClose();
  };

  const handleFreelanceClick = () => {
    if (!isFreelanceExpanded) {
      setIsFreelanceExpanded(true);
      handleNavigation("/dashboard/freelancing");
    } else {
      setIsFreelanceExpanded(false);
    }
  };

  const handleJobClick = () => {
    if (!isJobExpanded) {
      setIsJobExpanded(true);
      handleNavigation("/dashboard/jobs");
    } else {
      setIsJobExpanded(false);
    }
  };

  return (
    <div className="w-55 h-full bg-white border-r border-zinc-200 flex flex-col z-30 shadow-xl xl:shadow-none">
      {/* Logo */}
      <div className="h-17.5 flex items-center  mx-auto ">
        <Image
          src="/assets/logowithoutback.png"
          alt="ProspireUp Logo"
          width={160}
          height={96}
          priority
          className="h-24 w-auto object-contain"
        />
      </div>

      {/* Navigation */}
      <div className="flex-1 px-3 overflow-y-auto no-scrollbar scroll-smooth flex flex-col gap-0.5 py-2">
        <div className=" shrink-0">
          <div className="text-[11px] font-semibold text-zinc-400 px-4 mb-2 uppercase tracking-wide"></div>
          <MenuItem
            icon={Icons.Overview}
            label="Overview"
            active={isActive("/dashboard") && !isFreelanceSection && !isJobSection}
            locked={locked}
            onClick={() => handleNavigation("/dashboard")}
          />
          <MenuItem
            icon={Icons.Job}
            label="Job"
            hasSubmenu
            active={isJobSection}
            isExpanded={isJobExpanded}
            locked={locked}
            onClick={handleJobClick}
          />

          {/* Job Sub-items — animated expand */}
          <div
            className={`overflow-hidden transition-all duration-200 ease-in-out ${
              isJobExpanded ? "max-h-50 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="py-1">
              {JOB_NAV_ITEMS.map((item) => (
                <SubMenuItem
                  key={item.key}
                  label={item.label}
                  active={isExactActive(item.path)}
                  onClick={() => handleNavigation(item.path)}
                />
              ))}
            </div>
          </div>

          {/* Freelance with expandable sub-menu */}
          <MenuItem
            icon={Icons.Freelance}
            label="Freelance"
            hasSubmenu
            active={isFreelanceSection}
            isExpanded={isFreelanceExpanded}
            locked={locked}
            onClick={handleFreelanceClick}
          />

          {/* Freelance Sub-items — animated expand */}
          <div
            className={`overflow-hidden transition-all duration-200 ease-in-out ${
              isFreelanceExpanded ? "max-h-50 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="py-1">
              {FREELANCE_NAV_ITEMS.map((item) => (
                <SubMenuItem
                  key={item.key}
                  label={item.label}
                  active={isExactActive(item.path)}
                  onClick={() => handleNavigation(item.path)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="shrink-0 flex flex-col gap-0.5">
          <MenuItem
            icon={Icons.Interviews}
            label="Interviews"
            active={isActive("/dashboard/interviews")}
            locked={locked}
            onClick={() => handleNavigation("/dashboard/interviews")}
          />
          <MenuItem
            icon={Icons.Bookmarks}
            label="Bookmarks"
            active={isActive("/dashboard/bookmarks")}
            locked={locked}
            onClick={() => handleNavigation("/dashboard/bookmarks")}
          />
          <MenuItem
            icon={Icons.Blog}
            label="Blog"
            active={isActive("/dashboard/blogs")}
            locked={locked}
            onClick={() => handleNavigation("/dashboard/blogs")}
          />
          <MenuItem
            icon={Icons.Messages}
            label="Messages"
            active={isActive("/dashboard/messages")}
            locked={locked}
            onClick={() => handleNavigation("/dashboard/messages")}
          />
          <MenuItem
            icon={Icons.Payment}
            label="Payment History"
            active={isActive("/dashboard/payments")}
            locked={locked}
            onClick={() => handleNavigation("/dashboard/payments")}
          />
          <MenuItem
            icon={Icons.Account}
            label="Account"
            active={isActive("/dashboard/account")}
            locked={locked}
            onClick={() => handleNavigation("/dashboard/account")}
          />
          <MenuItem
            icon={Icons.Support}
            label="Support"
            active={isActive("/dashboard/support")}
            locked={locked}
            onClick={() => handleNavigation("/dashboard/support")}
          />
        </div>
      </div>

      {/* Logout */}
      <div className="p-3 border-t border-zinc-50 mt-auto shrink-0">
        <div className="flex items-center px-4 py-2 text-red-500 font-medium text-[13px] cursor-pointer hover:bg-red-50 rounded-lg transition-colors">
          <span className="mr-3">
            <Icons.Logout />
          </span>
          Log Out
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
