"use client";
import {
  Award,
  Banknote,
  Bell,
  ClipboardList,
  Menu,
  MonitorPlay,
  Search,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { useState } from "react";
import LogoSvg from "@/assets/logo.png";
import { cn } from "@/lib/utils";

interface HeaderProps {
  isSidebarCollapsed: boolean;
  isSidebarHidden?: boolean;
  pageTitle?: string;
  onMenuClick?: () => void;
  onProfileClick?: () => void;
  bottomContent?: React.ReactNode;
}

const Header = ({
  isSidebarCollapsed,
  isSidebarHidden = false,
  pageTitle,
  onMenuClick,
  onProfileClick,
  bottomContent,
}: HeaderProps) => {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const pathname = usePathname();
  const isStudentsPage = pathname === "/dashboard/students";
  const isTutorsPage = pathname === "/dashboard/tutors";
  const isInstitutesPage = pathname === "/dashboard/institutes";
  const isCoursesPage = pathname === "/dashboard/courses";
  const isAIControlPage = pathname === "/dashboard/ai-control";
  const isLiveClassesPage = pathname === "/dashboard/live-classes";
  const isBillingPage = pathname === "/dashboard/billing";
  const isReportsPage = pathname === "/dashboard/reports";

  const isSpecialPage =
    isStudentsPage ||
    isTutorsPage ||
    isInstitutesPage ||
    isCoursesPage ||
    isAIControlPage ||
    isLiveClassesPage ||
    isBillingPage ||
    isReportsPage;

  const routeTitles: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/dashboard/students": "Students",
    "/dashboard/tutors": "Tutors",
    "/dashboard/institutes": "Institutes",
    "/dashboard/courses": "My Courses",
    "/dashboard/assignments": "Assignments",
    "/dashboard/ai-control": "AI Control",
    "/dashboard/live-classes": "Live Classes",
    "/dashboard/billing": "Billing",
    "/dashboard/reports": "Reports",
    "/dashboard/ai-tutor": "AI Tutor",
    "/dashboard/practice": "Practice (LSRW)",
    "/dashboard/listening": "Practice (LSRW)",
    "/dashboard/listening2": "Practice (LSRW)",
    "/dashboard/assessments": "Assessments",
    "/dashboard/certificates": "Certificates",
    "/dashboard/payments": "Payments & Billing",
    "/dashboard/speaking2": "Practice (LSRW)",
    "/dashboard/speaking3": "Practice (LSRW)",
    "/dashboard/Reading1": "Practice (LSRW)",
    "/dashboard/Reading2": "Practice (LSRW)",
    "/dashboard/writing": "Practice (LSRW)",
    "/dashboard/writing2": "Practice (LSRW)",
    "/dashboard/profile": "My profile",
  };
  const dynamicTitle =
    pageTitle || routeTitles[pathname] || "Dashboard Overview";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 z-60 flex flex-col shadow bg-white transition-all duration-300 ease-in-out",
          "left-0", // Default left for mobile
          !isSidebarHidden &&
            (isSidebarCollapsed ? "lg:left-[72px]" : "lg:left-[260px]") // Desktop offset
        )}
      >
        {/* Top Row - Main Header */}
        <div className="flex h-20 items-center gap-4 px-4 md:px-8 w-full">
          <div className="flex items-center gap-3 shrink-0">
            {/* Company Logo and Name when Sidebar is Hidden */}
            {isSidebarHidden && (
              <div className="flex items-center gap-3 mr-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#31564E]/10">
                  <Image
                    src={LogoSvg}
                    alt="Logo"
                    width={24}
                    height={24}
                    className="h-6 w-6"
                  />
                </div>
                <span className="text-xl font-bold text-foreground hidden md:block">
                  SmartEdLabs
                </span>
              </div>
            )}

            {/* Menu Button for Mobile */}
            <button
              onClick={onMenuClick}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg lg:hidden hover:bg-accent transition-colors",
                isSidebarHidden && "hidden"
              )}
              aria-label="Open Menu"
            >
              <Menu className="h-6 w-6 text-foreground" />
            </button>

            {/* Left Section - Page Title (Desktop only) */}
            {!isSidebarHidden && (
              <div className="hidden md:flex flex-col">
                <h1 className="text-xl md:text-[24px] font-semibold font-inter text-black line-clamp-1 leading-tight tracking-tight animate-in fade-in duration-500">
                  {dynamicTitle}
                </h1>
              </div>
            )}
          </div>

          <div
            className={cn(
              "hidden md:block transition-all duration-300",
              isSpecialPage || isSidebarHidden
                ? "flex-1 max-w-[430px] mx-auto" // Center search with fix length when sidebar is hidden
                : "ml-auto w-full max-w-[430px]"
            )}
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search lessons, tutors..."
                className="h-11 w-full rounded-full border border-transparent bg-[#F3F4F6] pl-11 pr-4 text-[15px] font-normal text-gray-900 placeholder:text-gray-500 outline-none transition-all focus:border-gray-300 focus:bg-white focus:ring-4 focus:ring-gray-100"
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2 md:gap-3 ml-auto md:ml-0">
            {/* Search Icon for mobile screens */}
            <button className="flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground md:hidden hover:bg-accent transition-colors">
              <Search className="h-5 w-5" />
            </button>

            {/* Settings Button */}
            <button
              className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 transition-all hover:bg-gray-50 shadow-sm"
              aria-label="Settings"
            >
              <Settings className="h-5 w-5" />
            </button>

            {/* Notification Bell */}
            <button
              onClick={() => setIsNotificationsOpen(true)}
              className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 transition-all hover:bg-gray-50 shadow-sm"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
            </button>

            {/* User Profile */}
            <button
              onClick={onProfileClick}
              className="flex items-center gap-3 rounded-full hover:bg-accent text-left transition-colors pl-1 pr-2 py-1"
            >
              <div className="border border-gray-300 rounded-full p-[2px]">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 overflow-hidden">
                  <Image
                    width={36}
                    height={36}
                    src="/tutor_headshot.png"
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="hidden sm:flex flex-col text-left">
                <span className="font-semibold text-[15px] text-gray-900 leading-tight">
                  Dhurandhar
                </span>
                <span className="text-[13px] text-gray-500 font-normal leading-tight">
                  dhurandar@smartedlabs.com
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Bottom Row - Optional Subheader */}
        {bottomContent && (
          <div className="w-full border-t border-slate-100 animate-in slide-in-from-top duration-300">
            {bottomContent}
          </div>
        )}
      </header>

      {/* Notifications Slide-over Panel */}
      <div
        className={cn(
          "fixed inset-0 z-100 transition-opacity duration-300",
          isNotificationsOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/5"
          onClick={() => setIsNotificationsOpen(false)}
        />

        {/* Panel */}
        <div
          className={cn(
            "absolute top-0 right-0 h-full w-[420px] max-w-[calc(100vw-40px)] bg-white shadow-2xl transition-transform duration-300 flex flex-col rounded-l-[30px]",
            isNotificationsOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          {/* External Close Button */}
          <button
            onClick={() => setIsNotificationsOpen(false)}
            className="absolute -left-5 top-8 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md border border-gray-100 hover:bg-gray-50 z-10"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>

          {/* Header */}
          <div className="px-8 mt-10 mb-6">
            <h2 className="text-[24px] font-semibold font-inter text-black">
              Notifications
            </h2>
          </div>

          {/* Tabs */}
          <div className="px-8 mb-6">
            <div className="flex items-center gap-1 bg-[#F5F7F7] p-1.5 rounded-full ">
              {["All", "class", "assignment", "payment", "AI"].map(
                (tab, idx) => (
                  <button
                    key={tab}
                    className={cn(
                      "flex-1 text-[14px] font-semibold font-inter py-1.5 rounded-full capitalize transition-colors",
                      idx === 0
                        ? "bg-[#31564E] text-white"
                        : "text-black/80 hover:text-black"
                    )}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Notification List */}
          <div className="flex-1  px-8 pb-8 space-y-3 scrollbar-none">
            {/* Card 1 */}
            <div className="bg-[#E4EBE9] rounded-2xl p-4 flex gap-4">
              <div className="bg-white rounded-[14px] h-11 w-11 shrink-0 flex items-center justify-center shadow-sm">
                <MonitorPlay className="h-5 w-5 text-[#31564E]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-0.5">
                  <h4 className="font-semibold text-[16px] text-black font-inter ">
                    Upcoming Live Class
                  </h4>
                  <span className="text-[12px] text-[#5C5680]/70 font-medium font-inter whitespace-nowrap">
                    2 hours ago
                  </span>
                </div>
                <p className="text-[14px] text-black font-regular font-inter ">
                  Your class{" "}
                  <span className="font-semibold text-[#2F2950] text-[14px] font-inter">
                    'Basic Conversation Practice'
                  </span>{" "}
                  starts...
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#E4EBE9] rounded-2xl p-4 flex gap-4">
              <div className="bg-white rounded-[14px] h-11 w-11 shrink-0 flex items-center justify-center shadow-sm">
                <Sparkles className="h-5 w-5 text-[#8B5CF6]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-0.5">
                  <h4 className="font-semibold text-[16px] text-black font-inter ">
                    Daily Insight Ready
                  </h4>
                  <span className="text-[12px] text-[#5C5680]/70 font-medium font-inter whitespace-nowrap">
                    5 hours ago
                  </span>
                </div>
                <p className="text-[14px] text-black font-regular font-inter ">
                  The AI has analysed your last session. You improved your{" "}
                  <span className="font-semibold text-[#8B5CF6] text-[14px] font-inter">
                    intonation by 15%
                  </span>
                  . See your feedback.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#E4EBE9] rounded-2xl p-4 flex gap-4">
              <div className="bg-white rounded-[14px] h-11 w-11 shrink-0 flex items-center justify-center shadow-sm">
                <ClipboardList className="h-5 w-5 text-[#F97316]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-0.5">
                  <h4 className="font-semibold text-[16px] text-black font-inter ">
                    Assignment Deadline
                  </h4>
                  <span className="text-[12px] text-[#5C5680]/70 font-medium font-inter whitespace-nowrap">
                    1 day ago
                  </span>
                </div>
                <p className="text-[14px] text-black font-regular font-inter ">
                  The submission for{" "}
                  <span className="font-semibold text-[#31564E] text-[14px] font-inter">
                    'Phonetics 101: Midterm Project'
                  </span>{" "}
                  closes in 24 hours.
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-[#E4EBE9] rounded-2xl p-4 flex gap-4">
              <div className="bg-white rounded-[14px] h-11 w-11 shrink-0 flex items-center justify-center shadow-sm">
                <Banknote className="h-5 w-5 text-[#3B82F6]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-0.5">
                  <h4 className="font-semibold text-[16px] text-black font-inter ">
                    Subscription Renewal
                  </h4>
                  <span className="text-[12px] text-[#5C5680]/70 font-medium font-inter whitespace-nowrap">
                    1 day ago
                  </span>
                </div>
                <p className="text-[14px] text-black font-regular font-inter ">
                  Your premium cognitive sanctuary plan will renew on the 15th.
                  Please check your payment method.
                </p>
              </div>
            </div>

            {/* Card 5 */}
            <div className="bg-white border border-[#E6E6E6] rounded-2xl p-4 flex gap-4 opacity-70">
              <div className="bg-[#F8F9F9] rounded-[14px] h-11 w-11 shrink-0 flex items-center justify-center">
                <Award className="h-5 w-5 text-[#889592]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-0.5">
                  <h4 className="font-semibold text-[16px] text-[#2F2950] font-inter ">
                    Level 1 Completed
                  </h4>
                  <span className="text-[12px] text-[#5C5680]/70 font-medium font-inter whitespace-nowrap">
                    3 days ago
                  </span>
                </div>
                <p className="text-[14px] text-[#5C5680] font-inter  font-regular">
                  Congratulations! You've successfully unlocked the Intermediate
                  Cognitive Track.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
