import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row  ">
        <h1 className="fs-3 text-center">People</h1>
      </div>
      <div
        className="row p-5 "
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-5 text-center">
          <img
            src="Media\images\nithin-kamath.jpg"
            style={{ borderRadius: "100%", width: "65%" }}
          />
          <h4 className="mt-4 mb-4">Nithin Kamath</h4>
          <h6>Founder, CEO</h6>
        </div>
        <div className="col-6 p-5">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          Playing basketball is his zen.
          <p>
            <p>
              Connect on <a href=""style={{textDecoration:"none"}}>Homepage</a>/ <a href=""style={{textDecoration:"none"}}>TradingQnA</a> /{" "}
              <a href=""style={{textDecoration:"none"}}>Twitter</a>
            </p>
          </p>
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "40px",
          justifyItems: "center",
          marginTop: "50px",
        }}
      >
        <div style={{ textAlign: "center", margin: "20px" }}>
          <img
            src="Media\images\Nikhil.jpg"
            alt="member"
            style={{
              width: "250px",
              height: "250px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
          <h3>Nikhil Kamath</h3>
          <p>Co-founder & CFO</p>
          <details>
            <summary>Bio</summary>
            <p>
              Nikhil is an astute and experienced investor, and he heads
              financial planning at Zerodha. An avid reader, he always
              appreciates a good game of chess.
            </p>
          </details>
        </div>

        <div
          style={{
            textAlign: "center",
            margin: "20px",
          }}
        >
          <img
            src="Media\images\Kailash.jpg"
            alt="member"
            style={{
              width: "250px",
              height: "250px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
          <h3>Dr. Kailash Nadh</h3>
          <p>CTO</p>
          <details>
            <summary>Bio</summary>
            <p>
              Kailash has a PhD in Artificial Intelligence & Computational
              Linguistics, and is the brain behind all our technology and
              products. He has been a developer from his adolescence and
              continues to write code every day.
            </p>
          </details>
        </div>

        <div
          style={{
            textAlign: "center",
            margin: "20px",
          }}
        >
          <img
            src="Media\images\Venu.jpg"
            alt="member"
            style={{
              width: "250px",
              height: "250px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
          <h3>Venu Madhav</h3>
          <p>COO</p>
          <details>
            <summary>Bio</summary>
            <p>
              Venu is the backbone of Zerodha taking care of operations and
              ensuring that we are compliant to rules and regulations. He has
              over a dozen certifications in financial markets and is also
              proficient in technical analysis. Workouts, cycling, and
              adventuring is what he does outside of Zerodha.
            </p>
          </details>
        </div>
        <div style={{ textAlign: "center", margin: "20px" }}>
          <img
            src="Media\images\Seema.jpg"
            alt="member"
            style={{
              width: "250px",
              height: "250px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
          <h3>Seema Patil</h3>
          <p>Director</p>
          <details>
            <summary>Bio</summary>
            <p>
              Seema who has lead the quality team since the beginning of
              Zerodha, is now a director. She is an extremely disciplined
              fitness enthusiast.
            </p>
          </details>
        </div>
        <div style={{ textAlign: "center", margin: "20px" }}>
          <img
            src="Media\images\karthik.jpg"
            alt="member"
            style={{
              width: "250px",
              height: "250px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
          <h3>Karthik Rangappa</h3>
          <p>Chief of Education</p>
          <details>
            <summary>Bio</summary>
            <p>
              Karthik "Guru" Rangappa single handledly wrote Varsity, Zerodha's
              massive educational program. He heads investor education
              initiatives at Zerodha and loves stock markets, classic rock,
              single malts, and photography.
            </p>
          </details>
        </div>
        <div style={{ textAlign: "center", margin: "20px" }}>
          <img
            src="Media\images\Austin.jpg"
            alt="member"
            style={{
              width: "250px",
              height: "250px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
          <h3>Austin Prakesh</h3>
          <p>Director Strategy</p>
          <details>
            <summary>Bio</summary>
            <p>
              Austin is a successful self-made entrepreneur from Singapore. His
              area of specialty revolves around helping organisations including
              grow by optimizing revenue streams and creating growth strategies.
              He is a boxing enthusiast and loves collecting exquisite watches.
            </p>
          </details>
        </div>
      </div>
    </div>
  );
}

export default Team;
