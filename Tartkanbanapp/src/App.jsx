import React from "react";
import tartLogo from "./assets/images/Tart-logo.png";
import tartText from "./assets/images/Tart-text.png";

function App() {
  return (
    <>
      <header
        className="header"
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #ccc",
        }}
      >
        <section
          className="header-left"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "50px",
            paddingLeft: "20px",
          }}
        >
          <div
            className="title"
            style={{
              display: "flex",
              alignItems: "center",
            }}
          >
            <h1 className="title-logo" style={{ margin: "0" }}>
              <img
                src={tartLogo}
                alt="tartkanban"
                style={{ width: "100px", height: "100px", marginTop: "12px" }}
              />
            </h1>
            <a
              className="title-text"
              href=".index.html"
              style={{ display: "flex", alignItems: "center" }}
            >
              <img
                src={tartText}
                alt="메인페이지로 이동"
                style={{ width: "100px", height: "100px", marginLeft: "-10px" }}
              />
            </a>
          </div>
          <form action="">
            <label htmlFor="">
              <input type="text" placeholder="업무 검색..." />
            </label>
          </form>
        </section>
        <section
          className="header-right"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "50px",
            paddingRight: "20px",
          }}
        >
          <h2 className="sr-only">메뉴</h2>
          <nav className="header-menu" style={{ display: "flex", gap: "20px" }}>
            <button type="button">+ 새 카드 추가</button>
            <button type="button">알림</button>
            <button type="button">로그인</button>
          </nav>
        </section>
      </header>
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
    </>
  );
}

export default App;
