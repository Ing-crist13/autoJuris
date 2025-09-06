import { UserIcon, DocumentTextIcon, ChartBarIcon, UserGroupIcon, ClipboardDocumentIcon, CalendarDateRangeIcon } from "@heroicons/react/24/outline";
import NavBar from "../components/navBar";
import Header from "@/app/components/header";
import Link from "next/link";

export default function Home(){
    return (
        <div className="bg-amber-50 min-h-screen"> 
            {/* Header fixo no topo */}
            <Header />
            
            <div className="flex pt-16"> 
                <div> 
                    <NavBar/>
                </div>
                
                <div className="w-full ml-16 md:ml-22 px-4 py-8 md:px-8 md:py-12"> 
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mt-4 md:mt-8"> 
                        <Link href="/listUser"> 
                            <div className="flex items-center gap-4 bg-[#507E7E] hover:bg-[#125959] rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg transition cursor-pointer h-full">
                                <UserIcon className="size-8 md:size-10 text-white"/> 
                                <div> 
                                    <h3 className="text-white font-bold text-sm md:text-base">Usuários</h3>
                                    <p className="text-white pt-1 md:pt-2 text-xs md:text-sm">Cadastrar, editar e excluir</p>
                                </div>
                            </div>
                        </Link>

                        <Link href="/teses"> 
                            <div className="flex items-center gap-4 bg-[#507E7E] hover:bg-[#125959] rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg transition cursor-pointer h-full">
                                <DocumentTextIcon className="size-8 md:size-10 text-white"/> 
                                <div> 
                                    <h3 className="text-white font-bold text-sm md:text-base">Teses</h3>
                                    <p className="text-white pt-1 md:pt-2 text-xs md:text-sm">Cadastrar, editar e excluir</p>
                                </div>
                            </div>
                        </Link>

                        <Link href="/relatorios">         
                            <div className="flex items-center gap-4 bg-[#507E7E] hover:bg-[#125959] rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg transition cursor-pointer h-full">
                                <ChartBarIcon className="size-8 md:size-10 text-white"/> 
                                <div> 
                                    <h3 className="text-white font-bold text-sm md:text-base">Relatórios</h3>
                                    <p className="text-white pt-1 md:pt-2 text-xs md:text-sm">Relatórios de produtividade</p>
                                </div>
                            </div>
                        </Link>

                        <Link href="/entrevistas"> 
                            <div className="flex items-center gap-4 bg-[#507E7E] hover:bg-[#125959] rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg transition cursor-pointer h-full">
                                <UserGroupIcon className="size-8 md:size-10 text-white"/> 
                                <div> 
                                    <h3 className="text-white font-bold text-sm md:text-base">Entrevista</h3>
                                    <p className="text-white pt-1 md:pt-2 text-xs md:text-sm">Pré cadastro do cliente, reclamação e empresa</p>
                                </div>
                            </div>
                        </Link>

                        <Link href="/processos"> 
                            <div className="flex items-center gap-4 bg-[#507E7E] hover:bg-[#125959] rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg transition cursor-pointer h-full">
                                <ClipboardDocumentIcon className="size-8 md:size-10 text-white"/> 
                                <div> 
                                    <h3 className="text-white font-bold text-sm md:text-base">Processo</h3>
                                    <p className="text-white pt-1 md:pt-2 text-xs md:text-sm">Cadastrar, editar e histórico</p>
                                </div>
                            </div>
                        </Link>

                        <Link href="/compromissos"> 
                            <div className="flex items-center gap-4 bg-[#507E7E] hover:bg-[#125959] rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg transition cursor-pointer h-full">
                                <CalendarDateRangeIcon className="size-8 md:size-10 text-white"/> 
                                <div> 
                                    <h3 className="text-white font-bold text-sm md:text-base">Agenda</h3>
                                    <p className="text-white pt-1 md:pt-2 text-xs md:text-sm">Cadastre e visualize seus compromissos</p>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>    
        </div>
    );
}