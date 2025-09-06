"use client";
import { useState } from "react";
import Button from "../components/Button";
import Header from "../components/header";
import NavBar from "../components/navBar";
import { useRouter } from 'next/navigation';
import SearchBar from "../components/searchBar";

export default function ListUser(){
    const router = useRouter();
    
    const handleRegister = () => {
        router.push('/processos');
    };
    
    return(
        <div className="bg-amber-50 min-h-screen"> 
            <Header />
            
            <div className="flex pt-16"> 
                <div> 
                    <NavBar/>
                </div>
                
                <div className="w-full ml-16 md:ml-22 px-4 py-8"> 
                    <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl mx-auto max-w-6xl">
                        <h1 className="text-2xl md:text-3xl font-light text-center text-gray-800 mb-6 md:mb-8 pb-4 border-b border-gray-300"> 
                            Processos
                        </h1>
                        
                        <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-center justify-between mb-6 md:mb-8">
                            <div className="w-full md:w-auto md:flex-1">
                                <SearchBar/>
                            </div>
                            <div className="w-full md:w-auto">
                                <Button onClick={handleRegister} className="w-full md:w-auto"> 
                                    Cadastrar 
                                </Button>
                            </div>
                        </div>
                        
                        {/* Aqui viria a lista de usuários */}
                        <div className="bg-gray-100 rounded-lg p-6 text-center text-gray-500">
                            Lista de processos será exibida aqui
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}