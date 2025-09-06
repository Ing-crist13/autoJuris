'use client';

import { ScaleIcon, ArrowRightStartOnRectangleIcon, UserIcon, Cog6ToothIcon } from "@heroicons/react/16/solid";
import Link from "next/link";

const headerVariants = {
    top: 'bg-[#16332E]',
}

export default function Header({ className = '', ...props }) {
    return (
        <header className={`w-full fixed top-0 left-0 z-50 bg-[#16332E] py-3 px-4 shadow-md ${className}`}>
            <div className="flex flex-row items-center justify-between">
                {/* Logo à esquerda */}
                <div className="flex items-center gap-2">
                    <ScaleIcon className="size-6 md:size-8 text-white"/>
                    <h2 className="font-sans font-bold text-white text-lg md:text-xl">AUTOJURIS</h2>
                </div>

                {/* Ícones à direita */}
                <div className="flex items-center gap-4 md:gap-6">
                    <Link href="/configuracoes">
                        <Cog6ToothIcon title="Configurações" className="size-6 md:size-7 cursor-pointer text-white hover:text-gray-200 transition-colors" />
                    </Link>
                    <Link href="/perfil">
                        <UserIcon title="Perfil" className="size-6 md:size-7 cursor-pointer text-white hover:text-gray-200 transition-colors" />
                    </Link>
                    <Link href="/login">
                        <ArrowRightStartOnRectangleIcon title="Sair" className="size-6 md:size-7 cursor-pointer text-white hover:text-gray-200 transition-colors" />
                    </Link>
                </div>
            </div>
        </header>
    );
}