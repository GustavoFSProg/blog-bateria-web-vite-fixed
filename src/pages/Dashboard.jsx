// import { useState } from "react";
import styled from "styled-components";
// import api from "../api";
// import { useNavigate } from "react-router-dom";
import HeaderAdmin from "../Components/HeaderAdmin";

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

function Dashboard() {
  const Avatar = localStorage.getItem("Avatar");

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
            marginTop: "-350px",
          }}
        >
          <h1 style={{ fontSize: "34px" }}>DASHBOARD</h1>
          <h2>Bem-vindo, {localStorage.getItem("Nome")}!</h2>
          <img
            src={Avatar}
            alt="Avatar"
            style={{ width: "158px", marginTop: "20px", borderRadius: "10%" }}
          />
        </div>
      </ContainerGeral>
    </>
  );
}

export default Dashboard;
