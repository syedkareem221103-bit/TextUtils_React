import React from "react";
import photo from "../assets/Photograph.jpeg";
import "./About.css";

export default function About(){
    return(
       <>
        <div className="card">

            <img className="profile"
            src={photo}
            alt="Profile"
            style={{width: '200px', height: '200px', justifyContent: 'center'}}/>

            <h1>Hello, I'm <span>Your Name</span></h1>

            <div className="role">
            Computer Science Student | Web Developer
            </div>

            <h2>About Me</h2>

            <p>
            Hello! I'm a passionate Computer Science student who loves
            technology, programming and building creative digital
            experiences. I enjoy learning new skills, solving problems
            and turning ideas into reality through code.
            </p>

            <h2>My Skills</h2>

            <div className="skills">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>Python</span>
            <span>Java</span>
            <span>C</span>
            </div>

            <h2>My Goal</h2>

            <p>
            My goal is to become a skilled software developer,
            work on innovative projects and continuously improve
            my technical knowledge.
            </p>

            <div className="social">
            <a href="https://github.com/">GitHub</a>
            <a href="https://linkedin.com/">LinkedIn</a>
            </div>

            <a className="contact" href="mailto:yourmail@example.com">
            Contact Me
            </a>

        </div>

       </>
    );
}