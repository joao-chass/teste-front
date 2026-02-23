import { Metadata } from 'next';
import LoginForm from './LoginForm'; // componente cliente separado

export const metadata: Metadata = {
  title: 'Login - Minha Loja',
};

export default function LoginPage() {
  return (
    <div >
      <LoginForm />
    </div>
  );
}