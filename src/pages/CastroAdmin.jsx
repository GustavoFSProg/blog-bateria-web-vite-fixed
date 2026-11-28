// import { useState } from "react";
import styled from "styled-components";
// import api from "../api";
// import { useNavigate } from "react-router-dom";
import HeaderAdmin from "../Components/HeaderAdmin";
import { useState } from "react";
import api from "../api";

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
  margin-left: 280px;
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

function CadastroAdmin() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState([]);

  async function Cadastro(event) {
    event.preventDefault();
    try {
      const data = new FormData();

      data.append("avatar", avatar);
      data.append("name", name);
      data.append("email", email);
      data.append("password", password);

      const post = await api.post("/create-admin", data);

      if (!post) {
        return alert("Erro no cadastro!");
      }

      return alert("Usuário Cadastrado com sucesso!");
    } catch (error) {
      return alert("ERRO!!", error);
    }
  }

  return (
    <>
      <HeaderAdmin />
      <ContainerGeral>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",

            color: "white",
            marginBottom: "30px",
            marginTop: "-250px",
          }}
        >
          <h1 style={{ fontSize: "34px" }}>CADASTRO DE ADMINS!</h1>

          <form
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
              height: "auto",
              justifyContent: "center",
              // marginTop: "-300px",
              marginLeft: "-220px",
            }}
            onSubmit={Cadastro}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                // alignItems: "center",
                width: "50%",
                height: "auto",
                justifyContent: "center",
                marginLeft: "100px",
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
                Selecione o Avatar
              </span>
              <input
                placeholder="Selecione o Avatar"
                style={{
                  display: "flex",
                  width: "355px",
                  height: "28px",
                  padding: "5px",
                  borderRadius: "10px",
                  paddingLeft: "10px",
                }}
                id={avatar}
                name={avatar}
                type="file"
                onChange={(e) => setAvatar(e.target.files[0])}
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
                marginTop: "20px",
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
                Nome
              </span>
              <input
                placeholder="Nome"
                style={{
                  display: "flex",
                  width: "355px",
                  height: "28px",
                  padding: "5px",
                  borderRadius: "10px",
                  paddingLeft: "10px",
                }}
                value={name}
                id={name}
                name={name}
                type="text"
                onChange={(e) => setName(e.target.value)}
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
                marginTop: "20px",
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

            <Button type="submit">CADASTRAR ADMINISTRADOR</Button>
          </form>
        </div>
      </ContainerGeral>
    </>
  );
}

export default CadastroAdmin;
