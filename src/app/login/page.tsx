"use client";
import Header from "@/app/components/header";
import Input from "@/app/components/forms";
import Button from "@/app/components/Button";
import Link from "next/link";
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

type LoginFormInputs = {
  email: string;
  password: string;
};

// Esquema de validação
const loginSchema = yup.object({
  email: yup.string().email('Email inválido').required('Email é obrigatório'),
  password: yup.string().min(6, 'Mínimo de 6 caracteres').required('Senha é obrigatória'),
});

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>({
    resolver: yupResolver(loginSchema),
  });

  const router = useRouter();

  const handleLogin = (data: LoginFormInputs) => {
    const fixedEmail = "admin@admin.com";
  const fixedPassword = "123456";
  if (data.email === fixedEmail && data.password === fixedPassword) {
    console.log("Login simulado bem-sucedido!");
    
    router.push('/home');
  } else {
    console.log("Login simulado falhou. Credenciais incorretas.");
    alert("Email ou senha incorretos.");
  }
};

  return (
    <div className=" min-h-screen bg-gradient-to-t from-[#16332E] to-[#1E5959] flex items-center justify-center">
      <div >
        <Header/>
      </div>

      <div className="flex flex-col bg-white rounded-[2rem] p-12 w-full max-w-sm shadow-xl pb-8"> 
        <h1 className="text-3xl font-inter font-thin text-center text-gray-800 mb-4" >LOGIN</h1>
        <form onSubmit={handleSubmit(handleLogin)} className="flex flex-col "> 
          <div className=""> 
            <Input 
              label=""
              type="email"
              placeholder="E-mail"
              {...register('email')}
            
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>
          <div> 
            <Input 
              type="password"
              placeholder="Senha"
              {...register('password')}
             
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
          </div>
          <div className="flex gap-3 items-center mt-4"> 
            <input type="checkbox" id="remember" className="w-4 h-4 " />
            <label htmlFor="remember" className="text-gray-600">Lembrar de mim</label>
          </div>
          <div className="flex gap-4 mt-6">  
            <Button type="submit" className="w-32 items-center"> Acessar </Button>
            <Button className="w-32 items-center" onClick={undefined} > Cadastrar </Button>
          </div>
        </form>
          <Link href="/recoverPassword" className="text-gray-500 text-sm/1 mt-6"> Esqueci minha senha </Link>
      </div>
    </div>
  );
}