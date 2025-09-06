
"use client";

import { DocumentTextIcon, ChartBarIcon, UserGroupIcon, 
    ClipboardDocumentIcon, HomeIcon, UserPlusIcon, CalendarDateRangeIcon, 
    } from "@heroicons/react/24/outline";
import Link from "next/link";

function NavBar(){
    return (
        <nav className="flex flex-col items-center justify-between w-16 md:w-22 bg-[#16332E] h-screen p-4 md:p-6 fixed left-0 top-14 z-30"> {/* Alterado top-0 para top-16 */}
            <div className="flex flex-col items-center gap-6 md:gap-10 w-full">
                <Link href="/home">
                    <HomeIcon title="Home" className="size-6 md:size-8 cursor-pointer text-white" />
                </Link>
                <Link href="/listUser">
                    <UserPlusIcon title="Usuarios" className="size-6 md:size-8 cursor-pointer text-white" />
                </Link>
                <Link href="/listTeses">
                    <DocumentTextIcon title="Teses" className="size-6 md:size-8 cursor-pointer text-white" />
                </Link>
                <Link href="/relatorios">
                    <ChartBarIcon title="Relatorios" className="size-6 md:size-8 cursor-pointer text-white" />
                </Link>
                <Link href="/entrevistas">
                    <UserGroupIcon title="Entrevista" className="size-6 md:size-8 cursor-pointer text-white" />
                </Link>
                <Link href="/listProcessos">
                    <ClipboardDocumentIcon title="Processos" className="size-6 md:size-8 cursor-pointer text-white" />
                </Link>
                <Link href="/#">
                    <CalendarDateRangeIcon title="Agenda" className="size-6 md:size-8 cursor-pointer text-white" />
                </Link>
            </div>
            
           
        </nav>
    );
} 

export default NavBar;