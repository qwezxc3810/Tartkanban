import styled from "styled-components";

// Header Container

export const HeaderContainer = styled.header`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #ccc;
`;

// Header Left Section

export const HeaderLeft = styled.section`
  display: flex;
  align-items: center;
  gap: 50px;
  padding-left: 20px;
`;

export const HeaderTitleText = styled.h1`
  display: flex;
  align-items: center;
`;

export const HeaderTitleLogo = styled.img`
  width: 100px;
  height: 100px;
`;

export const HeaderTitle = styled.a`
  display: flex;
  align-items: center;
`;

export const HeaderTitleTextImg = styled.img`
  width: 100px;
  height: 100px;
  margin-left: -10px;
`;

export const HeaderForm = styled.form`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const HeaderInput = styled.input`
  width: 200px;
  padding: 8px;
  border-radius: 5px;
`;

// Header Right Section

export const HeaderRight = styled.section`
  display: "flex";
  align-items: center;
  gap: 50px;
  padding-right: 20px;
`;

export const HeaderRightTitle = styled.h2`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

export const HeaderMenu = styled.nav`
  display: flex;
  gap: 20px;
`;
