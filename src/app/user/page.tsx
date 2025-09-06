"use client";
import { useState } from "react";
import Input from "../components/forms";
import Header from "../components/header";
import NavBar from "../components/navBar";
import Button from "../components/Button";
import { useRouter } from 'next/navigation';
import { Modal } from "../components/Modal"
import { useForm  } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

type LoginFormInputs = {
  cpf: string;
  nome: string;
  data: string;
  cep: number;
  logradouro: string;
  cidade: string;
  UF: string;
  email: string;
  telefone: number;
  oab: number;
  ufoab: string;
};

const registerSchema = yup.object({
  cpf: yup.string().required('Campo obrigatório').matches(/^\d{11}$/, 'O CPF deve conter 11 dígitos.'),
  nome: yup.string().required('Campo obrigatório'),
  data: yup.string().required('Campo obrigatório'),
  cep: yup.number().typeError('Campo obrigatório').required('Campo obrigatório'),
  logradouro: yup.string().required('Campo obrigatório'),
  cidade: yup.string().required('Campo obrigatório'),
  UF: yup.string().required('Campo obrigatório'),
  email: yup.string().email('Formato inválido').required('Campo obrigatório'),
  telefone: yup.number().typeError('Campo obrigatório').required('Campo obrigatório'),
  oab: yup.number().typeError('Campo obrigatório').required('Campo obrigatório'),
  ufoab: yup.string().required('Campo obrigatório'),
});

export default function User(){
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>({
    resolver: yupResolver(registerSchema),
  });
  
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: null, // 'cancelamento' ou 'confirmacao'
  });
  
  const router = useRouter();

  const handleOpenModal = (type) => {
    setModalState({ isOpen: true, type: type });
  };
  
  const handleCloseModal = () => {
    setModalState({ isOpen: false, type: null });
  };

  const handleConfirmSave = (data: LoginFormInputs) => {
    console.log('Dados salvos!', data);
    handleCloseModal();
  };

  const handleConfirmCancel = () => {
    handleCloseModal();
    router.push('/listUser');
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
            <h1 className="text-2xl md:text-3xl font-inter text-center text-gray-800 mb-6 md:mb-8 pb-4 border-b border-gray-300">
              Cadastrar usuários
            </h1>
            
            <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
              {/* CPF */}
              <div className="flex flex-col ">
                <Input label="CPF*" type="number" placeholder="" {...register('cpf')} />
                {errors.cpf && <p className="text-red-500 text-sm mt-1">{errors.cpf.message}</p>}
              </div>
              
              {/* Nome completo */}
              <div className="flex flex-col md:col-span-2">
                <Input label="Nome completo*" type="text" placeholder="" {...register('nome')} />
                {errors.nome && <p className="text-red-500 text-sm mt-1">{errors.nome.message}</p>}
              </div>

              {/* Data de nascimento */}
              <div className="flex flex-col">
                <Input label="Data de nascimento*" type="date" placeholder="" {...register('data')} />
                {errors.data && <p className="text-red-500 text-sm mt-1">{errors.data.message}</p>}
              </div>
              
              {/* CEP */}
              <div className="flex flex-col">
                <Input label="CEP*" type="text" placeholder="00000-000" {...register('cep')} />
                {errors.cep && <p className="text-red-500 text-sm mt-1">{errors.cep.message}</p>}
              </div>
              
              {/* Logradouro */}
              <div className="flex flex-col md:col-span-2">
                <Input label="Logradouro*" type="text" placeholder="Rua, av." {...register('logradouro')} />
                {errors.logradouro && <p className="text-red-500 text-sm mt-1">{errors.logradouro.message}</p>}
              </div>
              
              {/* Cidade */}
              <div className="flex flex-col">
                <Input label="Cidade*" type="text" placeholder="" {...register('cidade')} />
                {errors.cidade && <p className="text-red-500 text-sm mt-1">{errors.cidade.message}</p>}
              </div>
              
              {/* UF */}
              <div className="flex flex-col">
                <Input label="UF*" type="text" placeholder="" {...register('UF')} />
                {errors.UF && <p className="text-red-500 text-sm mt-1">{errors.UF.message}</p>}
              </div>
              
              {/* E-mail */}
              <div className="flex flex-col md:col-span-2">
                <Input label="E-mail*" type="email" placeholder="emaildousuario@email.com" {...register('email')} />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
              </div>
              
              {/* Telefone */}
              <div className="flex flex-col">
                <Input label="Telefone*" type="tel" placeholder="(00) 00000-0000" {...register('telefone')} />
                {errors.telefone && <p className="text-red-500 text-sm mt-1">{errors.telefone.message}</p>}
              </div>
              
              {/* Nº OAB */}
              <div className="flex flex-col">
                <Input label="Nº OAB*" type="text" placeholder="" {...register('oab')} />
                {errors.oab && <p className="text-red-500 text-sm mt-1">{errors.oab.message}</p>}
              </div>
              
              {/* UF OAB */}
              <div className="flex flex-col">
                <Input label="UF OAB*" type="text" placeholder="UF OAB" {...register('ufoab')} />
                {errors.ufoab && <p className="text-red-500 text-sm mt-1">{errors.ufoab.message}</p>}
              </div>
              
              {/* Perfil de Usuário */}
              <div className="flex flex-col md:col-span-2 lg:col-span-3">
                <label className="text-black mb-2 font-medium">Perfil de Usuário*</label>
                <select className="border text-black border-gray-400 rounded-lg p-3 outline-0 focus:border-[#16332E] transition-colors">
                  <option value="">Selecione...</option>
                  <option value="Administrador">N1 - Administrador</option>
                  <option value="Gestor">N2 - Advogado</option>
                  <option value="Usuário Comum">N3 - Colaborador</option>
                </select>
              </div>
            </form>

            {modalState.type === 'cancelamento' && (
              <Modal
                isOpen={modalState.isOpen}
                title="Deseja realmente cancelar?"
                message="Os dados serão perdidos e a ação não poderá ser desfeita."
                buttons={
                  <>
                    <button onClick={handleConfirmCancel} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition">OK</button>
                    <button onClick={handleCloseModal} className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition">Voltar</button>
                  </>
                }
              />
            )}

            {modalState.type === 'confirmacao' && (
              <Modal
                isOpen={modalState.isOpen}
                title="Confirmar Cadastro?"
                message="Confirme os dados para prosseguir com o cadastro do usuário."
                buttons={
                  <>
                    <button onClick={handleSubmit(handleConfirmSave)} className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition">Confirmar</button>
                    <button onClick={handleCloseModal} className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition">Cancelar</button>
                  </>
                }
              />
            )}

            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 items-center justify-center mt-8"> 
              <Button onClick={handleSubmit(() => handleOpenModal('confirmacao'))} className="w-full sm:w-auto">
                Cadastrar
              </Button>
              <Button variant="cancel" onClick={() => handleOpenModal('cancelamento')} className="w-full sm:w-auto">
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}