"use client";
import { useState } from "react";
import Header from "../components/header";
import NavBar from "../components/navBar";
import Input from "../components/forms";
import Button from "../components/Button";
import { useRouter } from 'next/navigation';
import { Modal } from "../components/Modal";

export default function Teses(){
    const [modalState, setModalState] = useState({
        isOpen: false,
        type: null, // 'cancelamento' ou 'confirmacao'
    });
    
    const handleOpenModal = (type) => {
        setModalState({ isOpen: true, type: type });
    };
    
    //função para fechar o modal
    const handleCloseModal = () => {
        setModalState({ isOpen: false, type: null });
    };

    const handleConfirmSave = () => {
        // Lógica para salvar os dados
        console.log('Dados salvos!');
        // ... redirecionar, exibir mensagem de sucesso, etc.
        handleCloseModal();
    };

    const handleConfirmCancel = () => {
        // Lógica para limpar o formulário e redirecionar
        handleCloseModal();
        router.push('/home');
    };

    const [nomeTese, setNomeTese] = useState("");
    const [areaAssociada, setArea] = useState("");
    const router = useRouter();

    return(
        <div className="bg-amber-50 min-h-screen"> 
            <Header />
            
            <div className="flex pt-16"> 
                <div> 
                    <NavBar/>
                </div>
                
                <div className="w-full ml-16 md:ml-22 px-4 py-8 md:px-8"> 
                    <div className="flex flex-col justify-center bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 shadow-xl mx-auto max-w-4xl"> 
                        <h1 className="text-2xl md:text-3xl font-light text-center text-gray-800 mb-6 md:mb-8 pb-4 border-b border-gray-300"> 
                            Cadastrar teses
                        </h1> 
                        
                        <form className="flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-12 mb-8"> 
                            <div className="flex-1"> 
                                <label className="text-black mb-2 block font-medium">Nome da tese</label>
                                <Input 
                                    className="w-full border border-gray-400 rounded-lg p-3 ps-3 outline-0 text-black focus:border-[#16332E] transition-colors"
                                    type="text"
                                    placeholder="Digite o nome da tese"
                                    value={nomeTese}
                                    onChange={(e) => setNomeTese(e.target.value)}
                                />
                            </div>
                            
                            <div className="flex-1"> 
                                <label className="text-black mb-2 block font-medium">Área Associada</label>
                                <Input 
                                    className="w-full border border-gray-400 rounded-lg p-3 ps-3 outline-0 text-black focus:border-[#16332E] transition-colors"
                                    type="text"
                                    placeholder="Digite a área associada"
                                    value={areaAssociada}
                                    onChange={(e) => setArea(e.target.value)}
                                />
                            </div>
                        </form>
                        
                        {/* Renderização da Modal */}
                        {modalState.type === 'cancelamento' && (
                            <Modal
                                isOpen={modalState.isOpen}
                                title="Deseja realmente cancelar?"
                                message="Os dados serão perdidos e a ação não poderá ser desfeita."
                                buttons={
                                    <>
                                        <button
                                            onClick={handleConfirmCancel}
                                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                                        >
                                            OK
                                        </button>
                                        <button
                                            onClick={handleCloseModal}
                                            className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
                                        >
                                            Voltar
                                        </button>
                                    </>
                                }
                            />
                        )}
                        
                        {modalState.type === 'confirmacao' && (
                            <Modal
                                isOpen={modalState.isOpen}
                                title="Confirmar Cadastro?"
                                message="Confirme os dados para prosseguir com o cadastro da tese."
                                buttons={
                                    <>
                                        <button
                                            onClick={handleConfirmSave}
                                            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
                                        >
                                            Confirmar
                                        </button>
                                        <button
                                            onClick={handleCloseModal}
                                            className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
                                        >
                                            Cancelar
                                        </button>
                                    </>
                                }
                            />
                        )}
                        
                        <div className="flex flex-col sm:flex-row gap-4 md:gap-6 items-center justify-center mt-8"> 
                            <Button onClick={() => handleOpenModal('confirmacao')}> 
                                Cadastrar 
                            </Button>
                            <Button variant="cancel" onClick={() => handleOpenModal('cancelamento')}> 
                                Cancelar 
                            </Button>
                        </div>
                    </div>
                </div>
            </div>  
        </div>
    );
}