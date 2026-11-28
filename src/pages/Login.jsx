import { useState } from "react";
import Header from "../Components/Header";
import styled from "styled-components";
import api from "../api";
import { useNavigate } from "react-router-dom";

const Button = styled.button`
  display: flex;
  background: lightblue;
  color: #00004d;
  justify-content: center;
  font-size: 20px;
  cursor: pointer;
  font-weight: bold;

  width: 375px;
  height: auto;
  padding: 12px;
  border-radius: 10px;
  margin-top: 34px;
  margin-left: 40px;
  transition: all 0.8s ease;

  &:hover {
    background: blue;
    color: white;
  }

  @media screen and (max-width: 750px) {
    /* margin-left: 10px; */
  }
`;

const ContainerGeral = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  height: 100vh;
  justify-content: center;
  background-image: linear-gradient(to bottom, #00004d, #000080);

  @media screen and (max-width: 750px) {
    /* display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center; */
  }
`;

function Login() {
  const [email, setEmail] = useState("gusta@gmail.com");
  const [password, setPassword] = useState("cacete");

  const navigate = useNavigate();

  async function getLogin(event) {
    event.preventDefault();
    try {
      const dados = { email: email, password: password };

      const { data } = await api.post("/login", dados);

      if (!data) {
        return alert("Usuário ou senha incorretos");
      }

      console.log(data);
      localStorage.setItem("Token", data.token);
      localStorage.setItem("Avatar", data.data.avatar);
      localStorage.setItem("Nome", data.data.name);

      navigate("/dashboard");

      //  return alert("Login realizado com sucesso!"), (window.location.href = "/");
      return alert("Login realizado com sucesso!");
    } catch (error) {
      return alert(`Erro! Usuário ou senha incorretos!`, error);
    }
  }
  return (
    <>
      <Header />
      <ContainerGeral>
        <div
          style={{
            display: "flex",

            color: "white",
            marginBottom: "30px",
            marginTop: "-350px",
          }}
        >
          <h1 style={{ fontSize: "34px" }}>LOGIN</h1>
        </div>
        <form
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
            height: "auto",
            justifyContent: "center",
            // marginTop: "-300px",
          }}
          onSubmit={getLogin}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              // alignItems: "center",
              width: "20%",
              height: "auto",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                marginBottom: "7px",
                fontSize: "21px",

                color: "white",

                fontWeight: "bold",
              }}
            >
              E-mail
            </span>
            <input
              placeholder="Email"
              style={{
                display: "flex",
                width: "355px",
                height: "28px",
                padding: "5px",
                borderRadius: "10px",
                paddingLeft: "10px",
              }}
              value={email}
              id={email}
              name={email}
              type="email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              // alignItems: "center",
              width: "20%",
              height: "auto",
              justifyContent: "center",
              marginTop: "5px",
            }}
          >
            <span
              style={{
                marginBottom: "7px",
                marginTop: "15px",
                fontWeight: "bold",
                color: "white",
                fontSize: "21px",
              }}
            >
              Senha
            </span>
            <input
              placeholder="Senha"
              style={{
                display: "flex",
                width: "355px",
                height: "28px",
                padding: "5px",
                borderRadius: "10px",
                paddingLeft: "10px",
              }}
              value={password}
              id={password}
              name={password}
              type="password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit">Entrar</Button>
        </form>
      </ContainerGeral>
    </>
  );
}

export default Login;
