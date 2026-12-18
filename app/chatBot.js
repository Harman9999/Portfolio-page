"use client";

import { useState } from "react";

export default function ChatBot() {
    const [chatVisible, setChatVisible] = useState(false);

    return (
        <div className="chatbot-container">
            {chatVisible && (
                <div className="portfolio-chat">
                    <header><h2>Get to know me!</h2></header>
                    <ul className="chatbox">
                        <li className="ch incoming">
                            <span className="material-symbols-outlined">👾</span>
                            <p>Hello! <br />Ask me anything about Harmandeep!</p>
                        </li>
                        <li className="ch outgoing">
                            <p>How are his projects?</p>
                        </li>
                    </ul>
                    <div className="chat-input">
                        <textarea placeholder="Ask me anything about Harmandeep..."></textarea>
                        <span id="send-btn">send</span>
                    </div>
                </div>
            )}

            <button
                className="chatbot-toggle"
                onClick={() => setChatVisible(!chatVisible)}
                aria-label={chatVisible ? "Close chatbot" : "Open chatbot"}
                aria-expanded={chatVisible}>
                {chatVisible ? "X" : "👾"}
            </button>

        </div>
    );
}