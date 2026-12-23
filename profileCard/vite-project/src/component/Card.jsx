import React, { use } from 'react';
import styled from 'styled-components';

const Card = ({name,username,img,img2,insta,github,linkedin}) => {
    return (
        <StyledWrapper>
        <div className="card-container">
            <div className="comic-card" role="article" aria-labelledby="card-name">
            <div className="card-header">
                <img className="card-avatar" src={img}/>
                <div className="card-user-info">
                <p className="card-name" id="card-name">{name}</p>
                <p className="card-handle">@{username}</p>
                </div>
            </div>
            <div className="card-content">
                <img className="card-image-container" src={img2}/>
                <p className="card-caption">
                MEANWHILE... I've discovered a new source of ultimate creative power!
                </p>
            </div>
            <div className="card-actions">
                <a href={linkedin} target='_blank' className="action-button like-button" aria-label="Linkedin">
                    <svg className="action-button-icon" viewBox="0 0 24 24">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                    </svg>
                </a>
                <a href={insta} target='_blank' className="action-button comment-button" aria-label="Instagram">
                <svg className="action-button-icon" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>  
                </a>
                <a href={github} target='_blank' className="action-button share-button" aria-label="Github">
                <svg className="action-button-icon" viewBox="0 0 24 24">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
                </a>
            </div>
            </div>
        </div>
        </StyledWrapper>
    );
}

const StyledWrapper = styled.div`
  .card-container {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
    background-color: #f2f2f2;
    font-family: Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif;
    object-fit: cover;
    box-sizing: border-box; 
  }

  .comic-card {
    --paper-white: #fefae8;
    --primary-yellow: #ffd900;
    --accent-red: #d92b2b;
    --accent-blue: #2b80d9;
    --ink-black: #212121;
    --border-stroke: 0.15em;
    --dot-color: rgba(0, 0, 0, 0.2);

    position: relative;
    display: flex;
    flex-direction: column;
    width: 18em;
    max-width: 333px;
    max-height: 444px;
    background-color: var(--paper-white);
    border: var(--border-stroke) solid var(--ink-black);
    border-radius: 0.5em;
    padding: 1em;
    box-shadow: 0.5em 0.5em 0 var(--ink-black);
    transition:
      transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
      box-shadow 0.2s ease;
    transform-origin: bottom left;
  }

  .comic-card:hover {
    transform: translateY(-0.6em) rotate(-2deg);
    box-shadow: 0.8em 0.8em 0 0.1em var(--accent-red);
  }

  .card-header {
    display: flex;
    align-items: center;
    margin-bottom: 0.8em;
  }

  .card-avatar {
    width: 3.5em;
    height: 3.5em;
    border-radius: 50%;
    background: linear-gradient(45deg, var(--accent-blue), #6ba9e4);
    border: var(--border-stroke) solid var(--ink-black);
    flex-shrink: 0;
    transition: transform 0.3s ease;
    object-fit: cover;
  }

  .comic-card:hover .card-avatar {
    transform: scale(1.1);
  }

  .card-user-info {
    margin-left: 0.8em;
    text-transform: uppercase;
  }

  .card-name {
    margin: 0;
    font-size: 1.2em;
    font-weight: 300;
    color: var(--ink-black);
    background-color: var(--primary-yellow);
    padding: 0.1em 0.5em;
    clip-path: polygon(0 0, 100% 0, 95% 100%, 5% 100%);
    letter-spacing: 1px;
  }

  .card-handle {
    margin: 0.2em 0 0 0;
    font-size: 0.8em;
    color: var(--ink-black);
    font-weight: 100;
    letter-spacing: 2px;
  }

  .card-content {
    flex-grow: 1;
  }

  .card-image-container {
    width: 100%;
    height: 9em;
    border-radius: 0.2em;
    border: var(--border-stroke) solid var(--ink-black);
    overflow: hidden;
    background-color: var(--accent-blue);
    background-image: radial-gradient(
      circle,
      var(--dot-color) 0.05em,
      transparent 0.05em
    );
    background-size: 0.5em 0.5em;
    background-position:
      0 0,
      0.25em 0.25em;
    transition: transform 0.3s ease;
  }

  .comic-card:hover .card-image-container {
    transform: skewX(-3deg) scale(1.02);
  }

  .card-caption {
    position: relative;
    margin: 0.8em 0;
    padding: 0.6em 0.8em;
    background-color: var(--paper-white);
    border: var(--border-stroke) solid var(--ink-black);
    border-radius: 0.5em;
    font-size: 0.9em;
    line-height: 1.3;
    color: var(--ink-black);
  }

  .card-caption::after {
    content: "";
    position: absolute;
    bottom: -0.6em;
    left: 1.5em;
    width: 0;
    height: 0;
    border: 0.5em solid var(--ink-black);
    border-color: var(--ink-black) transparent transparent transparent;
  }

  .card-caption::before {
    content: "";
    position: absolute;
    bottom: -0.4em;
    left: 1.6em;
    width: 0;
    height: 0;
    border: 0.4em solid var(--paper-white);
    border-color: var(--paper-white) transparent transparent transparent;
  }

  .card-actions {
    display: flex;
    justify-content: space-around;
    margin-top: auto;
    padding-top: 0.5em;
  }

  .action-button {
    background-color: var(--primary-yellow);
    border: var(--border-stroke) solid var(--ink-black);
    padding: 0.5em;
    cursor: pointer;
    border-radius: 0.5em;
    box-shadow: 0.2em 0.2em 0 var(--ink-black);
    transition:
      transform 0.1s ease,
      box-shadow 0.1s ease,
      background-color 0.2s ease;
  }

  .action-button:hover {
    background-color: var(--accent-red);
  }

  .action-button:active {
    transform: translate(0.2em, 0.2em);
    box-shadow: none;
  }

  .action-button-icon {
    width: 1.3em;
    height: 1.3em;
    stroke-width: 3;
    stroke: var(--ink-black);
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
    display: block;
  }

  .action-button:hover .action-button-icon {
    stroke: var(--paper-white);
  }

  .like-button:hover .action-button-icon {
    fill: var(--paper-white);
  }`;

export default Card;
