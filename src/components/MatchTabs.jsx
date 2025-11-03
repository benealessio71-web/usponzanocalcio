import React from "react";

const MatchTabs = ({ selectedTab, setSelectedTab }) => {
  return (
    <div className="tabs">
      <div className="container">
        <div className="tabs__nav">
          <div className="tabs__buttons-container">
            <div className="tabs__buttons" role="tablist">
              {/* Tab Statistiche */}
              <button
                id="tab-stats"
                role="tab"
                type="button"
                tabIndex={selectedTab === "tab-stats" ? "0" : "-1"}
                aria-selected={selectedTab === "tab-stats" ? "true" : "false"}
                className={`tabs__button ${
                  selectedTab === "tab-stats" ? "tabs__button--selected" : ""
                }`}
                onClick={() => setSelectedTab("tab-stats")}
              >
                <span className="tabs__button-label">
                  <svg
                    fill="#000000"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24px"
                    height="24px"
                    viewBox="0 0 45.96 45.96"
                  >
                    <title>Statistiche</title>
                    <g>
                      <g>
                        <path d="M12.98,43.064c0,1.599-1.296,2.896-2.896,2.896H5.876c-1.6-0.001-2.896-1.297-2.896-2.896V17.855c0-1.599,1.296-2.896,2.896-2.896h4.209c1.599,0,2.896,1.296,2.896,2.896L12.98,43.064z" />
                        <path d="M27.98,43.064c0,1.599-1.296,2.896-2.896,2.896h-4.208c-1.599,0-2.896-1.296-2.896-2.896V2.896C17.979,1.297,19.275,0,20.875,0h4.208c1.601,0.001,2.896,1.297,2.896,2.896V43.064z" />
                        <path d="M42.98,43.064c0,1.599-1.296,2.896-2.896,2.896h-4.209c-1.599,0-2.896-1.296-2.896-2.896V9.98c0-1.599,1.296-2.896,2.896-2.896h4.209c1.601,0,2.896,1.297,2.896,2.896V43.064z" />
                      </g>
                    </g>
                  </svg>
                </span>
              </button>

              {/* Tab Formazioni */}
              <button
                id="tab-line-ups"
                role="tab"
                type="button"
                tabIndex={selectedTab === "tab-line-ups" ? "0" : "-1"}
                aria-selected={
                  selectedTab === "tab-line-ups" ? "true" : "false"
                }
                className={`tabs__button ${
                  selectedTab === "tab-line-ups" ? "tabs__button--selected" : ""
                }`}
                onClick={() => setSelectedTab("tab-line-ups")}
              >
                <span className="tabs__button-label">
                  <svg
                    width="24px"
                    height="24px"
                    viewBox="0 0 8.4666669 8.4666669"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <title>Formazioni</title>
                    <g transform="translate(0,-288.53332)">
                      <path
                        d="M 10.462891 16.070312 C 4.9244824 18.277775 0.99608795 23.682844 0.99609375 30 A 1.0001 1.0001 0 0 0 2 31.003906 L 30 31.003906 A 1.0001 1.0001 0 0 0 30.996094 30 C 30.996099 23.68349 27.06876 18.278206 21.53125 16.070312 C 19.99994 17.27111 18.07881 17.996094 15.996094 17.996094 C 13.912967 17.996094 11.992832 17.271538 10.462891 16.070312 z"
                        style={{
                          fill: "#000000",
                          strokeWidth: "1.99999988",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                        }}
                        transform="matrix(0.26458333,0,0,0.26458333,0,288.53332)"
                      />
                      <path
                        d="M 15.996094 1.0039062 C 11.589664 1.0039062 8.0019573 4.5916469 8.0019531 8.9980469 C 8.0019573 13.404485 11.589664 17 15.996094 17 C 20.402524 17 23.998043 13.404485 23.998047 8.9980469 C 23.998043 4.5916469 20.402524 1.0039062 15.996094 1.0039062 z"
                        style={{
                          fill: "#000000",
                          strokeWidth: "1.99999988",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                        }}
                        transform="matrix(0.26458333,0,0,0.26458333,0,288.53332)"
                      />
                    </g>
                  </svg>
                </span>
              </button>

              {/* Tab Altri Giochi */}
              <button
                id="tab-games"
                role="tab"
                type="button"
                tabIndex={selectedTab === "tab-games" ? "0" : "-1"}
                aria-selected={selectedTab === "tab-games" ? "true" : "false"}
                className={`tabs__button ${
                  selectedTab === "tab-games" ? "tabs__button--selected" : ""
                }`}
                onClick={() => setSelectedTab("tab-games")}
              >
                <span className="tabs__button-label">
                  <svg
                    width="24px"
                    height="24px"
                    viewBox="0 -4.5 31 31"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#000000"
                  >
                    <title>Around the grounds</title>
                    <g fillRule="evenodd">
                      <g
                        transform="translate(-206.000000, -626.000000)"
                        fill="#000000"
                      >
                        <path d="M235,643 L216,643 C214.896,643 214,643.896 214,645 C214,646.104 214.896,647 216,647 L235,647 C236.104,647 237,646.104 237,645 C237,643.896 236.104,643 235,643 L235,643 Z M235,635 L216,635 C214.896,635 214,635.896 214,637 C214,638.104 214.896,639 216,639 L235,639 C236.104,639 237,638.104 237,637 C237,635.896 236.104,635 235,635 L235,635 Z M216,631 L235,631 C236.104,631 237,630.104 237,629 C237,627.896 236.104,627 235,627 L216,627 C214.896,627 214,627.896 214,629 C214,630.104 214.896,631 216,631 L216,631 Z M209,642 C207.343,642 206,643.343 206,645 C206,646.657 207.343,648 209,648 C210.657,648 212,646.657 212,645 C212,643.343 210.657,642 209,642 L209,642 Z M209,634 C207.343,634 206,635.343 206,637 C206,638.657 207.343,640 209,640 C210.657,640 212,638.657 212,637 C212,635.343 210.657,634 209,634 L209,634 Z M209,626 C207.343,626 206,627.343 206,629 C206,630.657 207.343,632 209,632 C210.657,632 212,630.657 212,629 C212,627.343 210.657,626 209,626 L209,626 Z" />
                      </g>
                    </g>
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchTabs;
