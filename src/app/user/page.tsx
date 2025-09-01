"use client";
import { useState } from "react";
import Input from "../components/forms";
import Header from "../components/header";
import NavBar from "../components/navBar";
import Button from "../components/Button";
import { useRouter } from 'next/navigation';
import { Modal } from "../components/Modal"
import { useForm  } from "react-hook-form";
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
    <div className="bg-amber-50"> 
      <div className="pb-18 bg-[#16332E]"> 
        <Header className="object-top"/>
      </div>
      <div className="flex"> 
        <div> 
          <NavBar/>
        </div>
        
        <div className="flex flex-col gap-10 bg-white rounded-[2rem] p-12 w-300 shadow-xl pb-8 m-20 ms-80"> 
          <h1 className="text-3xl font-inter font-light text-center text-gray-800 mb-10 border-b-1 border-b-gray-500 ms-10 me-10">Cadastrar usuários</h1>
          
          <form className="flex flex-row gap-20 flex-wrap"> 
            
            <div className="flex flex-col">
              <Input label="CPF" type="number" placeholder="" {...register('cpf', { valueAsNumber: true })} />
              {errors.cpf && <p className="text-red-500 text-sm mt-1">{errors.cpf.message}</p>}
            </div>
            
            <div className="flex flex-col">
              <Input label="Nome completo" type="text" placeholder="" {...register('nome')} />
              {errors.nome && <p className="text-red-500 text-sm mt-1">{errors.nome.message}</p>}
            </div>

            <div className="flex flex-col">
              <Input label="Data de nascimento" type="date" placeholder="" {...register('data')} />
              {errors.data && <p className="text-red-500 text-sm mt-1">{errors.data.message}</p>}
            </div>
            
            <div className="flex gap-30"> </div>
              <div className="flex flex-col">
                <Input label="CEP" type="number" placeholder="00000-00" {...register('cep', { valueAsNumber: true })} />
                 {errors.cep && <p className="text-red-500 text-sm mt-1">{errors.cep.message}</p>}
                </div>
                <div className="flex flex-col">
                <Input label="Logradouro" type="text" placeholder="Rua, av." {...register('logradouro')} />
                {errors.logradouro && <p className="text-red-500 text-sm mt-1">{errors.logradouro.message}</p>}
                </div>
                <div className="flex flex-col">
                <Input label="Cidade" type="text" placeholder="" {...register('cidade')} />
                {errors.cidade && <p className="text-red-500 text-sm mt-1">{errors.cidade.message}</p>}
                </div>
                <div className="flex flex-col">
                <Input label="UF" type="text" placeholder="" {...register('UF')} />
                {errors.UF && <p className="text-red-500 text-sm mt-1">{errors.UF.message}</p>}
                </div>
 
            <div className="flex flex-col">
              <Input label="E-mail" type="email" placeholder="emaildousuario@email.com" {...register('email')} />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>
            
            <div className="flex flex-col">
              <Input label="Telefone" type="tel" placeholder="(00)00000-0000" {...register('telefone', { valueAsNumber: true })} />
              {errors.telefone && <p className="text-red-500 text-sm mt-1">{errors.telefone.message}</p>}
            </div>
            
            <div className="flex flex-col">
              <Input label="Nº OAB" type="number" placeholder="" {...register('oab', { valueAsNumber: true })} />
              {errors.oab && <p className="text-red-500 text-sm mt-1">{errors.oab.message}</p>}
            </div>
            
            <div className="flex flex-col">
              <Input label="UF OAB" type="text" placeholder="UF OAB" {...register('ufoab')} />
              {errors.ufoab && <p className="text-red-500 text-sm mt-1">{errors.ufoab.message}</p>}
            </div>
            
            <div className="mb-4 flex flex-col">
              <label className="text-black ms-2">Perfil de Usuário</label>
              <select className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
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
                  <button onClick={() => {
                    if (handleSubmit(handleConfirmSave)()) {
                      handleCloseModal();
                    }
                  }} className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition">Confirmar</button>
                  <button onClick={handleCloseModal} className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition">Cancelar</button>
                </>
              }
            />
          )}

          <div className="flex gap-10 items-center justify-center"> 
            <Button onClick={() => handleSubmit((data) => handleOpenModal('confirmacao'))()} className="w-30">Cadastrar</Button>
            <Button variant="cancel" onClick={() => handleOpenModal('cancelamento')} className="">Cancelar</Button>
          </div>
        </div>
      </div>
    </div>
  );
}