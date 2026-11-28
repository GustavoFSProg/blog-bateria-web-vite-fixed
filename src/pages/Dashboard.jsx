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

function Dashboard() {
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
          <h1 style={{ fontSize: "34px" }}>DASHBOARD</h1>
        </div>
      </ContainerGeral>
    </>
  );
}

export default Dashboard;
