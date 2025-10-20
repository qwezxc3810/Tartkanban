import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import LoginModal from "../Login/Login.jsx";
import {
  HeaderContainer,
  HeaderLeft,
  HeaderRight,
  HeaderTitle,
  HeaderTitleLogo,
  HeaderTitleText,
  HeaderTitleTextImg,
  HeaderForm,
  HeaderInput,
  HeaderRightTitle,
  HeaderMenu,
} from "./Header.styled.js";
import tartLogo from "../../assets/images/Tart-logo.png";
import tartText from "../../assets/images/Tart-text.png";

export default function Header() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };
  const handleSearchSubmit = (e) => {
    e.preventDefault();

    if (search.trim() === "") {
      alert("검색어를 입력해 주세요.");
      return;
    }
    navigate(`/search?query=${encodeURIComponent(search)}`);
    setSearch("");
  };

  const handleModalOpen = () => {
    setIsModalOpen((prev) => !prev);
  };
  const onClose = () => {
    setIsModalOpen(false);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    onClose();
  };

  return (
    <HeaderContainer>
      <HeaderLeft>
        <HeaderTitle href="/index.html">
          <HeaderTitleText>
            <HeaderTitleLogo src={tartLogo} alt="타르트" />
            <HeaderTitleTextImg src={tartText} alt="메인페이지로 이동" />
          </HeaderTitleText>
        </HeaderTitle>

        <HeaderForm onSubmit={handleSearchSubmit}>
          <label htmlFor="search"> </label>
          <HeaderInput
            id="search"
            type="text"
            placeholder="업무 검색..."
            value={search}
            onChange={handleSearchChange}
          />

          <button type="submit"> 검색</button>
        </HeaderForm>
      </HeaderLeft>
      <HeaderRight>
        <HeaderRightTitle>메뉴</HeaderRightTitle>
        <HeaderMenu>
          <button type="button">+ 새 카드 추가</button>
          <button type="button">알림</button>
          {isLoggedIn ? (
            <button type="button">프로필</button>
          ) : (
            <button type="button" onClick={handleModalOpen}>
              로그인
            </button>
          )}
          {isModalOpen && (
            <LoginModal
              onLoginSuccess={handleLogin}
              onClose={onClose}
              isOpen={isModalOpen}
            />
          )}
        </HeaderMenu>
      </HeaderRight>
    </HeaderContainer>
  );
}
