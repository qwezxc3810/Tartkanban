import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Layout/Header.jsx";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <main className="main" style={{ background: "#F9FAFB", padding: "30px" }}>
        <section
          className="main-top"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2>프로젝트 보드</h2>
          <button type="button">+ 새 목록 추가</button>
        </section>
        <section
          className="board"
          style={{
            width: "350px",
            marginTop: "50px",
            paddingInline: "20px",
            border: "1px solid #ccc",
            borderRadius: "12px",
          }}
        >
          <h3 className="sr-only">카드 콘테이너</h3>
          <article
            className="card"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignContent: "center",
              gap: "20px",
            }}
          >
            <div
              className="card-title"
              style={{
                display: "flex",
                justifyContent: "space-between",
                paddingInline: "20px",
              }}
            >
              <h3>할 일</h3>
              <button type="button">...</button>
            </div>
            <div
              className="card-text"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                padding: "20px",
              }}
            >
              <button type="button" className="card-btn">
                + 카드 추가
              </button>
              <button
                type="button"
                className="card-btn card-detail"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                  padding: "20px",
                }}
              >
                <p>태그</p>
                <h4>Lorem.</h4>
                <p>Lorem, ipsum.</p>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <p>일정</p>
                  <p>누가 참여</p>
                </div>
              </button>
            </div>
          </article>
        </section>
      </main>
    </BrowserRouter>
  );
}

export default App;
