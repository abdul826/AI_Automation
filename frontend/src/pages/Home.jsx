import {
  ArrowUp,
  Bot,
  ChevronDown,
  Coins,
  ImagePlus,
  LogOut,
  Plus,
  Settings,
  UserRound,
  Workflow,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { logoutApi } from "@/features/auth";
import { setUserData } from "@/redux/userSlice";

// Original UI styles
const hideScrollbar =
  "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

const darkPanel =
  "border border-white/10 bg-white/[0.04] shadow-[0_20px_60px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl";

const menuContent =
  "rounded-2xl border border-white/10 bg-[#1d2026]/95 p-1.5 text-zinc-100 shadow-2xl shadow-black/50 backdrop-blur-xl";

const menuItem =
  "rounded-xl text-zinc-300 focus:bg-white/10 focus:text-white";

const menuSeparator = "bg-white/10";

const iconBtn =
  "size-9 rounded-xl border border-white/10 bg-white/[0.05] p-0 text-zinc-300 hover:bg-white/10 hover:text-white";

const whiteBtn =
  "rounded-xl border-0 bg-white text-zinc-900 hover:bg-zinc-200 hover:text-zinc-900";

export default function Home() {
  const [logoutLoading, setLogoutLoading] = useState(false);
  const {userData} = useSelector(state=>state.user);

  const dispatch = useDispatch()

  // user logout hoga is function se
  const handleLogout = async (e) => {
    e.preventDefault();

    try {
      setLogoutLoading(true);

      await logoutApi();

      dispatch(setUserData(null));

    } catch (error) {
      console.error("Logout failed:", error);

    } finally {
      setLogoutLoading(false);
    }
  };


  return (
    <div className="relative flex h-dvh flex-col overflow-hidden bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,#2b2f3a_0%,#191b21_55%,#121317_100%)] text-white">

      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.35)_100%)]"
      />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col">

        {/* HEADER */}
        <header className="z-30 flex h-16 shrink-0 items-center justify-between px-4 sm:px-6">

          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-white text-zinc-900">
              <Workflow size={17} />
            </span>

            <span className="text-sm font-medium tracking-tight">
              AutoMate AI
            </span>
          </div>

          {/* Header Right */}
          <div className="flex items-center gap-2.5">

            {/* Main Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  aria-label="Open menu"
                  className={iconBtn}
                >
                  <Workflow size={16} />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className={`w-56 ${menuContent}`}
              >
                <DropdownMenuItem
                  className={`${menuItem} gap-2.5 py-2.5`}
                >
                  <Bot size={16} />
                  My agents
                </DropdownMenuItem>

                <DropdownMenuSeparator className={menuSeparator} />

                <DropdownMenuItem
                  className={`${menuItem} gap-2.5 py-2.5`}
                >
                  <Plus size={16} />
                  Create new agent
                </DropdownMenuItem>

                <DropdownMenuSeparator className={menuSeparator} />

                <DropdownMenuItem
                  className={`${menuItem} gap-2.5 py-2.5`}
                >
                  <Settings size={16} />
                  Integrations
                </DropdownMenuItem>

                <DropdownMenuSeparator className={menuSeparator} />

                <DropdownMenuItem
                  className={`${menuItem} gap-2.5 py-2.5`}
                >
                  <Coins size={16} />
                  Pricing
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Open profile menu"
                  className="flex size-9 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.05]"
                >
                {userData?.profilePicture? <img src={userData?.profilePicture} alt="ProfilePicture" referrerPolicy="no-referrer" className="size-full object-cover" />:<UserRound
                    size={17}
                    className="text-zinc-300"
                  />}
                  
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className={`w-64 ${menuContent}`}
              >

                {/* Credits */}
                <DropdownMenuItem
                  className={`${menuItem} flex cursor-pointer items-center justify-between gap-3 py-2.5`}
                >
                  <span className="flex items-center gap-2.5">
                    <Coins
                      size={16}
                      className="text-violet-300"
                    />
                    <span className="text-sm">
                      Credits
                    </span>
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white">
                      0
                    </span>

                    <span className="text-[11px] text-zinc-500">
                      Buy more
                    </span>
                  </span>
                </DropdownMenuItem>

                <DropdownMenuSeparator className={menuSeparator} />

                {/* User Details */}
                <div className="flex items-center gap-3 px-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      User
                    </p>

                    <p className="truncate text-xs text-zinc-500">
                      {userData?.email ? userData.email: ""}
                    </p>
                  </div>
                </div>

                <DropdownMenuSeparator className={menuSeparator} />

                {/* Logout */}
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer gap-2.5 rounded-xl py-2.5 text-red-400 focus:bg-red-500/10 focus:text-red-400"
                >
                <LogOut size={16} />{logoutLoading ? "Logging out..." : "Logout"}
                </DropdownMenuItem>

              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* MAIN */}
        <main className="flex min-h-0 flex-1 flex-col">
          <section className="flex min-h-0 flex-1 flex-col">

            {/* Chat Area */}
            <div
              className={`min-h-0 flex-1 overflow-y-auto ${hideScrollbar}`}
            >
              <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col gap-5 px-4 py-8 sm:px-6">

                {/* Welcome Screen */}
                <div className="flex flex-1 flex-col items-center justify-center pb-8 text-center">

                  <div className="mb-7 grid size-14 place-items-center rounded-2xl bg-white text-zinc-900">
                    <Workflow size={26} />
                  </div>

                  <p className="text-base text-violet-300/80">
                    Hi, User
                  </p>

                  <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Can I help you with anything?
                  </h1>

                  <p className="mt-4 max-w-sm text-xs leading-5 text-zinc-500">
                    Ask questions, automate tasks, or upload an image
                    to prepare an Instagram post.
                  </p>

                </div>

              </div>
            </div>

            {/* BOTTOM INPUT SECTION */}
            <div className="z-20 w-full shrink-0 px-3 pb-3 pt-2 sm:px-5 sm:pb-4">

              <div
                className={`mx-auto w-full max-w-2xl rounded-2xl p-3 transition-colors focus-within:border-white/25 ${darkPanel}`}
              >

                {/* Textarea */}
                <Textarea
                  placeholder="Ask me anything..."
                  className={`min-h-20 resize-none border-0 !bg-transparent px-2 py-1.5 text-sm text-white shadow-none placeholder:text-zinc-500 focus-visible:ring-0 ${hideScrollbar}`}
                />

                {/* Bottom Actions */}
                <div className="flex items-center justify-between gap-3 pt-2">

                  {/* Left Actions */}
                  <div className="flex min-w-0 items-center gap-2">

                    {/* Image Upload UI */}
                    <Button
                      type="button"
                      variant="ghost"
                      aria-label="Attach image"
                      title="Attach image"
                      className="size-8 rounded-lg text-zinc-300 hover:bg-white/10 hover:text-white"
                    >
                      <ImagePlus size={17} />
                    </Button>

                    {/* Agent Dropdown */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          type="button"
                          variant="ghost"
                          className="h-8 max-w-48 gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 text-xs text-zinc-300 hover:bg-white/10 hover:text-white"
                        >
                          <Bot
                            size={14}
                            className="shrink-0"
                          />

                          <span className="truncate">
                            Select agent
                          </span>

                          <ChevronDown size={12} />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        align="start"
                        side="top"
                        className={`mb-2 w-60 ${menuContent}`}
                      >

                        <DropdownMenuItem
                          disabled
                          className={menuItem}
                        >
                          No agents found
                        </DropdownMenuItem>

                        <DropdownMenuSeparator
                          className={menuSeparator}
                        />

                        <DropdownMenuItem
                          className={`${menuItem} gap-2`}
                        >
                          <Plus size={15} />
                          Create new agent
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          className={`${menuItem} gap-2`}
                        >
                          <Settings size={15} />
                          Manage agents
                        </DropdownMenuItem>

                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {/* Right Actions */}
                  <div className="flex items-center gap-2">

                    <Button
                      type="button"
                      variant="ghost"
                      className="h-8 rounded-lg px-3 text-xs text-zinc-400 hover:bg-white/10 hover:text-white"
                    >
                      New chat
                    </Button>

                    <Button
                      type="button"
                      size="icon"
                      aria-label="Send message"
                      className={`size-8 shrink-0 ${whiteBtn} disabled:bg-white/10 disabled:text-zinc-500`}
                    >
                      <ArrowUp size={16} />
                    </Button>

                  </div>
                </div>
              </div>

              {/* Footer */}
              <p className="mx-auto mt-3 max-w-2xl text-center text-[10px] text-zinc-600">
                AutoMate AI can make mistakes. Verify important information.
              </p>

            </div>

          </section>
        </main>

      </div>
    </div>
  );
}