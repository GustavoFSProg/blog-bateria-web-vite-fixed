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
  font-size: 18px;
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
  height: auto;
  justify-content: center;
  background-image: linear-gradient(to bottom, #00004d, #000080);

  @media screen and (max-width: 750px) {
    /* display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center; */
  }
`;

function CadastroPost() {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState([]);

  async function Cadastro(event) {
    event.preventDefault();
    try {
      const data = new FormData();

      data.append("image", image);
      data.append("title", title);
      data.append("description", description);
      data.append("text", text);

      const post = await api.post("/create-post", data);

      if (!post) {
        return alert("Erro no cadastro!");
      }

      return alert("Post Cadastrado com sucesso!");
    } catch (error) {
      console.log(`ERRO: ${error}`);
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
            // marginTop: "-250px",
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
                Imagem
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
                id={image}
                name={image}
                type="file"
                onChange={(e) => setImage(e.target.files[0])}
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
                Título
              </span>
              <input
                placeholder="Título"
                style={{
                  display: "flex",
                  width: "355px",
                  height: "28px",
                  padding: "5px",
                  borderRadius: "10px",
                  paddingLeft: "10px",
                }}
                value={title}
                id={title}
                name={title}
                type="text"
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                // alignItems: "center",
                width: "auto",
                height: "auto",
                justifyContent: "center",
                marginTop: "20px",
                marginLeft: "200px",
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
                Descrição
              </span>

              <textarea
                placeholder="Descrição"
                cols="60"
                rows="7"
                value={description}
                id={description}
                name={description}
                style={{
                  fontSize: "17px",
                  padding: "7px",
                  fontFamily: "Roboto",
                }}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                // alignItems: "center",
                width: "100%",
                height: "auto",
                justifyContent: "center",
                marginTop: "5px",
                marginLeft: "205px",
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
                Texto:
              </span>
              <textarea
                placeholder="Texto"
                cols="100"
                rows="30"
                value={text}
                id={text}
                name={text}
                style={{
                  fontSize: "17px",
                  padding: "7px",
                  fontFamily: "Roboto",
                }}
                onChange={(e) => setText(e.target.value)}
              ></textarea>
            </div>

            <Button type="submit">CADASTRAR POST</Button>
          </form>
        </div>
      </ContainerGeral>
    </>
  );
}

export default CadastroPost;
