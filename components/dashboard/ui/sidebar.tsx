'use client'

import { useEffect, useRef, useState } from 'react'
import { useAppProvider } from '@/app/app-provider'
import { useSelectedLayoutSegments } from 'next/navigation'
import { Transition } from '@headlessui/react'
import { getBreakpoint } from '../utils/utils'
import SidebarLink from './sidebar-link'
import Logo from './logo'
import { ChartNoAxesCombined, Flame, FileWarning, Search, KeyRound, Workflow, ServerCog, ShieldAlert, Cpu } from 'lucide-react'

export default function Sidebar({
  variant = 'default',
}: {
  variant?: 'default' | 'v2'
}) {
  const sidebar = useRef<HTMLDivElement>(null)
  const { sidebarOpen, setSidebarOpen } = useAppProvider()
  const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(true)
  const segments = useSelectedLayoutSegments()
  const [breakpoint, setBreakpoint] = useState<string | undefined>(getBreakpoint())
  const expandOnly = !sidebarExpanded && (breakpoint === 'lg' || breakpoint === 'xl')

  useEffect(() => {
    const clickHandler = ({ target }: { target: EventTarget | null }): void => {
      if (!sidebar.current) return
      if (!sidebarOpen || sidebar.current.contains(target as Node)) return
      setSidebarOpen(false)
    }
    document.addEventListener('click', clickHandler)
    return () => document.removeEventListener('click', clickHandler)
  })

  useEffect(() => {
    const keyHandler = ({ keyCode }: { keyCode: number }): void => {
      if (!sidebarOpen || keyCode !== 27) return
      setSidebarOpen(false)
    }
    document.addEventListener('keydown', keyHandler)
    return () => document.removeEventListener('keydown', keyHandler)
  })

  useEffect(() => {
    const handleBreakpoint = () => setBreakpoint(getBreakpoint())
    window.addEventListener('resize', handleBreakpoint)
    return () => window.removeEventListener('resize', handleBreakpoint)
  }, [breakpoint])

  return (
    <div className={`min-w-fit ${sidebarExpanded ? 'sidebar-expanded' : ''}`}>
      {/* Sidebar backdrop (mobile only) */}
      <Transition
        as="div"
        className="fixed inset-0 bg-gray-900 bg-opacity-30 z-40 lg:hidden lg:z-auto"
        show={sidebarOpen}
        enter="transition-opacity ease-out duration-200"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="transition-opacity ease-out duration-100"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
        aria-hidden="true"
      />

      {/* Sidebar */}
      <Transition
        show={sidebarOpen}
        unmount={false}
        as="div"
        id="sidebar"
        ref={sidebar}
        className={`flex lg:!flex flex-col absolute z-40 left-0 top-0 lg:static lg:left-auto lg:top-auto lg:translate-x-0 h-[100dvh] overflow-y-scroll lg:overflow-y-auto no-scrollbar w-72 lg:w-20 lg:sidebar-expanded:!w-72 2xl:!w-72 shrink-0 bg-white p-4 transition-all duration-200 ease-in-out ${variant === 'v2' ? 'border-r border-gray-200' : 'border-r border-gray-100 shadow-sm'}`}
        enterFrom="-translate-x-full"
        enterTo="translate-x-0"
        leaveFrom="translate-x-0"
        leaveTo="-translate-x-full"
      >
        {/* Sidebar header */}
        <div className="flex justify-between mb-10 pr-3 sm:px-2">
          <button
            className="lg:hidden text-gray-500 hover:text-gray-600"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-controls="sidebar"
            aria-expanded={sidebarOpen}
          >
            <span className="sr-only">Close sidebar</span>
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M10.7 18.7l1.4-1.4L7.8 13H20v-2H7.8l4.3-4.3-1.4-1.4L4 12z" />
            </svg>
          </button>
          <Logo />
        </div>

        {/* Links */}
        <div className="space-y-8">
          {/* ── OVERVIEW ── */}
          <div>
            <h3 className="text-xs uppercase text-gray-400 font-semibold pl-3 mb-3">
              <span className="hidden lg:block lg:sidebar-expanded:hidden 2xl:hidden text-center w-6" aria-hidden="true">•••</span>
              <span className="lg:hidden lg:sidebar-expanded:block 2xl:block">Overview</span>
            </h3>
            <ul>
              <li className="mb-1">
                <SidebarLink href="/dashboard">
                  <div className="flex items-center">
                    <ServerCog className={`shrink-0 w-4 h-4 ${segments.length === 1 && segments[0] === 'dashboard' ? 'text-violet-500' : 'text-gray-400'}`} />
                    <span className={`text-sm font-medium ml-3 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200 ${segments.length === 1 && segments[0] === 'dashboard' ? 'text-violet-600 font-bold' : 'text-gray-700'}`}>
                      Overview
                    </span>
                  </div>
                </SidebarLink>
              </li>
            </ul>
          </div>

          {/* ── CERTIFICATION ── */}
          <div>
            <h3 className="text-xs uppercase text-gray-400 font-semibold pl-3 mb-3">
              <span className="hidden lg:block lg:sidebar-expanded:hidden 2xl:hidden text-center w-6" aria-hidden="true">•••</span>
              <span className="lg:hidden lg:sidebar-expanded:block 2xl:block">Certification</span>
            </h3>
            <ul className="space-y-1">
              <li>
                <SidebarLink href="/dashboard/agents">
                  <div className="flex items-center">
                    <Cpu className={`shrink-0 w-4 h-4 ${segments.includes('agents') ? 'text-violet-500' : 'text-gray-400'}`} />
                    <span className={`text-sm font-medium ml-3 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200 ${segments.includes('agents') ? 'text-violet-600 font-bold' : 'text-gray-700'}`}>
                      Agent Registry
                    </span>
                  </div>
                </SidebarLink>
              </li>
              <li>
                <SidebarLink href="/dashboard/certify">
                  <div className="flex items-center">
                    <Search className={`shrink-0 w-4 h-4 ${segments.includes('certify') ? 'text-violet-500' : 'text-gray-400'}`} />
                    <span className={`text-sm font-medium ml-3 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200 ${segments.includes('certify') ? 'text-violet-600 font-bold' : 'text-gray-700'}`}>
                      Run Certification
                    </span>
                  </div>
                </SidebarLink>
              </li>
              <li>
                <SidebarLink href="/dashboard/reports">
                  <div className="flex items-center">
                    <FileWarning className={`shrink-0 w-4 h-4 ${segments.includes('reports') ? 'text-violet-500' : 'text-gray-400'}`} />
                    <span className={`text-sm font-medium ml-3 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200 ${segments.includes('reports') ? 'text-violet-600 font-bold' : 'text-gray-700'}`}>
                      Reports
                    </span>
                  </div>
                </SidebarLink>
              </li>
              <li>
                <SidebarLink href="/dashboard/traps">
                  <div className="flex items-center">
                    <ShieldAlert className={`shrink-0 w-4 h-4 ${segments.includes('traps') ? 'text-violet-500' : 'text-gray-400'}`} />
                    <span className={`text-sm font-medium ml-3 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200 ${segments.includes('traps') ? 'text-violet-600 font-bold' : 'text-gray-700'}`}>
                      Trap Suite
                    </span>
                  </div>
                </SidebarLink>
              </li>
            </ul>
          </div>

          {/* ── INTELLIGENCE ── */}
          <div>
            <h3 className="text-xs uppercase text-gray-400 font-semibold pl-3 mb-3">
              <span className="hidden lg:block lg:sidebar-expanded:hidden 2xl:hidden text-center w-6" aria-hidden="true">•••</span>
              <span className="lg:hidden lg:sidebar-expanded:block 2xl:block">Intelligence</span>
            </h3>
            <ul className="space-y-1">
              <li>
                <SidebarLink href="/dashboard/risk">
                  <div className="flex items-center group">
                    <span className="text-gray-300 mr-2 text-[10px] w-2 pl-1 mb-[1px] group-hover:text-violet-300 transition-colors">→</span>
                    <span className={`text-sm font-medium ml-2 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200 ${segments.includes('risk') ? 'text-violet-600' : 'text-gray-700'}`}>
                      Risk Surface Map
                    </span>
                  </div>
                </SidebarLink>
              </li>
              <li>
                <SidebarLink href="/dashboard/failures">
                  <div className="flex items-center group">
                    <span className="text-gray-300 mr-2 text-[10px] w-2 pl-1 mb-[1px] group-hover:text-violet-300 transition-colors">→</span>
                    <span className={`text-sm font-medium ml-2 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200 ${segments.includes('failures') ? 'text-violet-600' : 'text-gray-700'}`}>
                      Failure Heatmap
                    </span>
                  </div>
                </SidebarLink>
              </li>
              <li>
                <SidebarLink href="/dashboard/compliance">
                  <div className="flex items-center group">
                    <span className="text-gray-300 mr-2 text-[10px] w-2 pl-1 mb-[1px] group-hover:text-violet-300 transition-colors">→</span>
                    <span className={`text-sm font-medium ml-2 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200 ${segments.includes('compliance') ? 'text-violet-600' : 'text-gray-700'}`}>
                      Compliance Map
                    </span>
                  </div>
                </SidebarLink>
              </li>
            </ul>
          </div>

          {/* ── SETTINGS ── */}
          <div>
            <h3 className="text-xs uppercase text-gray-400 font-semibold pl-3 mb-3">
              <span className="hidden lg:block lg:sidebar-expanded:hidden 2xl:hidden text-center w-6" aria-hidden="true">•••</span>
              <span className="lg:hidden lg:sidebar-expanded:block 2xl:block">Settings</span>
            </h3>
            <ul className="space-y-1">
              <li>
                <SidebarLink href="/dashboard/settings/keys">
                  <div className="flex items-center group">
                    <span className="text-gray-300 mr-2 text-[10px] w-2 pl-1 mb-[1px] group-hover:text-violet-300 transition-colors">→</span>
                    <span className={`text-sm font-medium ml-2 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200 ${segments.includes('keys') ? 'text-violet-600' : 'text-gray-700'}`}>
                      API Keys
                    </span>
                  </div>
                </SidebarLink>
              </li>
              <li>
                <SidebarLink href="/dashboard/settings/integrations">
                  <div className="flex items-center group">
                    <span className="text-gray-300 mr-2 text-[10px] w-2 pl-1 mb-[1px] group-hover:text-violet-300 transition-colors">→</span>
                    <span className={`text-sm font-medium ml-2 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200 ${segments.includes('integrations') ? 'text-violet-600' : 'text-gray-700'}`}>
                      Integrations
                    </span>
                  </div>
                </SidebarLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 mt-auto border-t border-gray-100">
          <div className="px-3 py-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 shrink-0 shadow-[0_0_8px_rgba(74,222,128,0.5)]"></div>
              <span className="text-[11px] font-mono text-gray-400 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200 uppercase tracking-widest mt-0.5">
                DC-CORE • LIVE
              </span>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  )
}