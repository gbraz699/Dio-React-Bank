export const loginService = (): void => {
    // Lógica de login será implementada aqui no futuro
    alert("Bom dia! Serviço de login ainda não implementado.");
}

import { Field, Input, Stack, Button,Checkbox } from "@chakra-ui/react"
import { useForm } from "react-hook-form"
import { PasswordInput } from "../components/ui/password-input"

import "../App.css"


interface FormValues {
  email: string
  password: string
}

export const CardLogin = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
      } = useForm<FormValues>()
    
      const onSubmit = (data: FormValues) => {
        console.log(data)
      }
    
      return (
        <>
          
          <h2 className="Login_h2">Faça o login</h2>
    
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack gap="4" maxW="sm">
              {/* EMAIL */}
              <Field.Root required invalid={!!errors.email}>
                <Field.Label>
                  Email <Field.RequiredIndicator />
                </Field.Label>
                <Input
                  placeholder="Enter your email" size={"lg"}
                  {...register("email", { required: "Email é obrigatório" })}
                />
                <Field.HelperText>We'll never share your email.</Field.HelperText>
                <Field.ErrorText>{errors.email?.message}</Field.ErrorText>
              </Field.Root>
    
              {/* SENHA */}
              <Field.Root required invalid={!!errors.password}>
                <Field.Label>Senha</Field.Label>
                <PasswordInput
                  placeholder="Enter your password" size={"lg"}
                  {...register("password", { required: "Senha é obrigatória" })}
                />
                <Field.ErrorText>{errors.password?.message}</Field.ErrorText>
              </Field.Root>
              {/* LEMBRAR ME */}
              <Checkbox.Root style={{padding: "10px"}}>
                <Checkbox.HiddenInput />
                <Checkbox.Control />
                <Checkbox.Label>Lembrar-me</Checkbox.Label>
                </Checkbox.Root>
    
              <Button type="submit" colorPalette={'purple'} className="connect" onClick={loginService}>
                Entrar
              </Button>
            </Stack>
          </form>
        </>
      )
}