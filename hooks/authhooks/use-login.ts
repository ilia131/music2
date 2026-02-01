import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/redux/hook";
import { useLoginMutation } from "@/redux/services/authApiSlice";
import { setAuth } from "@/redux/features/authSlice"; 
import { toast } from 'react-toastify';
import { useState, ChangeEvent, FormEvent } from 'react';

interface LoginFormData {
  email: string;
  password: string;
}

export default function useLogin() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  });

  const { email, password } = formData;

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const result = await login({ email, password }).unwrap();

      const access = result.access;
      const refresh = result.refresh;

      if (!access || !refresh) {
        throw new Error("توکن دریافت نشد");
      }

      localStorage.setItem('access', access);
      localStorage.setItem('refresh', refresh);

      dispatch(setAuth({ access, refresh })); 
      toast.success('به صفحه کاربری خود خوش آمدید!!', {
        icon: false,
        closeButton: false,
        rtl: true,
        progressClassName: 'my-custom-progress-bar',
        style: {
          backgroundColor: '#db2777',
          color: 'white',
          textAlign: 'right',
          direction: 'rtl',
          fontFamily: 'nikan',
        },
      });

      router.push('/');
    } catch (err: any) {
      const errorMsg = err?.data?.detail || err?.message || 'ورود ناموفق';
      toast.error(errorMsg);
    }
  };

  return {
    email,
    password,
    onChange,
    onSubmit,
    isLoading,
  };
}