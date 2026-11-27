import Header from "../Components/Header";
import styled from "styled-components";

const Button = styled.button`
  display: flex;
  background: lightblue;
  color: black;
  justify-content: center;
  font-size: 18px;
  cursor: pointer;

  width: 375px;
  height: auto;
  padding: 12px;
  border-radius: 10px;
  margin-top: 22px;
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

function Login() {
  return (
    <>
      <Header />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          height: "100vh",
          justifyContent: "center",
          background: "lightblue",
        }}
      >
        <div style={{ display: "flex", marginTop: "-350px" }}>
          <h1>Login</h1>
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
            <span style={{ marginBottom: "7px", fontWeight: "bold" }}>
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
              type="email"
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
            }}
          >
            <span
              style={{
                marginBottom: "7px",
                marginTop: "15px",
                fontWeight: "bold",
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
              type="password"
            />
          </div>

          <Button type="submit">Entrar</Button>
        </form>
      </div>
    </>
  );
}

export default Login;
