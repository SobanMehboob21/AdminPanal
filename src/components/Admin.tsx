import React, { useState, useRef } from "react";
import logo from "../assets/logo.webp";
import green from "../assets/green.webp";
import yellow from "../assets/yellow.webp";
import grey from "../assets/gray.webp";
import blue from "../assets/blue.webp";
import ava1 from "../assets/ava1.webp";
import ava2 from "../assets/ava2.webp";
import ava3 from "../assets/ava3.webp";
import ava4 from "../assets/ava4.webp";
import sec_img from "../assets/sec_img.webp";
import sec_two_1 from "../assets/sec_two_1.webp";
import sec_two_2 from "../assets/sec_two_2.webp";
import third__card from "../assets/three__card.webp";

import "../stylesheet/Admin.css";

const Admin = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [isCollapse, setIsCollapse] = useState(false);

  function handleClick() {
    setIsOpen(!isOpen);
  }
  function handleCollapse() {
    setIsCollapse(!isCollapse);
  }

  return (
    <section className="admin-panel">
      {isOpen ? (
        <div className="left-side-bar">
          <div className="side-bar-header">
            <div className="logo">
              <img className="side-logo" src={logo} />
              <p className="p-20">Project M.</p>
            </div>
            <div className="logo-icon">
              <button className="icon-btn" onClick={handleClick}>
                <i className="ri-arrow-left-double-line"></i>
              </button>
            </div>
          </div>

          <div className="header">
            <ul>
            
              <li>
               
                <a href=""> <i className="ri-function-fill"></i> Home</a>
              </li>
              <li>
               
                <a href=""> <i className="ri-message-2-line"></i> Messages</a>
              </li>
              <li>
                
                <a href=""><i className="ri-apps-2-line"></i> Tasks</a>
              </li>
              <li>
                
                <a href=""><i className="ri-group-line"></i> Members</a>
              </li>
              <li>
                
                <a href=""><i className="ri-settings-4-fill"></i> Settings</a>
              </li>
            </ul>
          </div>

          <div className="projects-header">
            <div className="project-top">
              <p>MY PROJECTS</p>
              <button className="icon-btn">
                <i className="ri-add-box-line"></i>
              </button>
            </div>
          </div>

          <div className="header" id="header__2">
            <ul>
              <li>
                <img src={green} />
                <a href="">Mobile app </a>
                <div className="header__f">
                
                <a href=""><i className="ri-more-line"></i></a>
                </div>
              </li>
              <li>
                <img src={yellow} />
                <a href="">Website Redesign</a>
              </li>
              <li>
                <img src={grey} />
                <a href="">Design System</a>
              </li>
              <li>
                <img src={blue} />
                <a href="">Wireframes</a>
              </li>
            </ul>
          </div>

          <div className="card">
            <div className="l-f-i">
              <i className="ri-lightbulb-line"></i>
            </div>
            <div className="l-f-c">
              <p className="one">Thoughts Time</p>

              <p className="two">
                We don’t have any notice for you, till then you can share your
                thoughts with your peers.
              </p>
              <input className="two" type="text" placeholder="Write a message" />
             
            </div>
          </div>
        </div>
      ) : (
        <button className="collapse" onClick={handleClick}>
          <i className="ri-arrow-right-double-line"></i>
        </button>
      )}
      {/*  */} {/*  */}
      <div className="right-container">
        
        <div className="right-header">
          <div className="input-field">
            <i className="ri-search-line"></i>
            <input
              className="text-field"
              type="text"
              placeholder="Search for anything..."
            />
          </div>

          <div className="header-items">
            <div className="header-icons">
              <a href="">
                <i className="ri-calendar-2-line"></i>
              </a>
              <a href="">
                <i className="ri-questionnaire-line"></i>
              </a>
              <a href="">
                <i className="ri-notification-3-line"></i>
              </a>
            </div>

            <div className="header-name">
              <p className="admin-name">Anima Agrawal</p>
              <p className="place">U.P, India</p>
            </div>

            <div className="header-dropdown">
              <button className="drop-down" onClick={handleCollapse}>
                <i className="ri-arrow-drop-down-line"></i>
              </button>
              {isCollapse ? (
                <div className="dropdown-content">
                  <a href="#">Link 1</a>
                  <a href="#">Link 2</a>
                  <a href="#">Link 3</a>
                </div>
              ) : (
                " "
              )}
            </div>
          </div>
        </div>

        <div className="check">

        <div className="mobi">
          <div className="app">
            <a href="" className="app__h">
              Mobile App
            </a>
            <a className="links" href="">
              <i className="ri-pencil-line"></i>
            </a>
            <a className="links" href="">
              <i className="ri-link-m"></i>
            </a>
          </div>

          <div className="avatar">
            <a href="">
              <i className="ri-add-box-line"></i> Invite
            </a>
            <div className="avatar-img-set">
              <img className="avatar-img" src={ava1} />
              <img className="avatar-img" src={ava2} />
              <img className="avatar-img" src={ava3} />
              <img className="avatar-img" src={ava4} />
              <img className="avatar-img" src={ava4} />
            </div>
          </div>
        </div>

        <div className="filter">
          <div className="filter-btn">
            <button className="filter-i">
              <i className="ri-filter-line"></i> Filter
              <i className="ri-arrow-down-s-line"></i>
            </button>
            <button>
              <i className="ri-calendar-line"></i> Today
              <i className="ri-arrow-down-s-line"></i>
            </button>
          </div>

          <div className="share">
            <button className="grp">
              <i className="ri-group-line"></i> Share
            </button>
            <span className="border"></span>
            <button className="line">
              <i className="ri-menu-line"></i>
            </button>
            <button className="menu">
              <i className="ri-apps-2-line"></i>
            </button>
          </div>
        </div>

        <div className="main-cards">
          <div className="first-card" id="maid__card__width">
            <div className="card-header">
              <div className="card-header-first-part">
                <img className="bulet" src={blue} />
                <p className="h__t">To Do</p>
                <p className="h__num">4</p>
              </div>
              <div className="card-header-icon">
                <button>
                  <i className="ri-add-box-line"></i>
                </button>
              </div>
            </div>

            <div className="first-card-content-wrapper">
              <div className="first-card-h-content">
                <div className="badge">
                  <span className="b_d">Low</span>
                  <p className="c__h">Brainstorming</p>
                  <p className="c__p">
                    Brainstorming brings team members' diverse experience into
                    play.
                  </p>
                </div>

                <div className="more">
                  <button>
                    <i className="ri-more-line"></i>
                  </button>
                </div>
              </div>

              <div className="first-card-b-content">
                <div className="card_1_avatar">
                  <img className="ava" src={ava1} />
                  <img className="ava" src={ava1} />
                  <img className="ava" src={ava1} />
                </div>
                <div className="c__b__data">
                  <div className="comments">
                    <i className="ri-message-2-line"></i>
                    12 comments
                  </div>
                  <div className="files">
                    <i className="ri-file-3-line"></i> 0 files
                  </div>
                </div>
              </div>
            </div>

            <div className="first-card-content-wrapper">
              <div className="first-card-h-content">
                <div className="badge">
                  <span className="b_d" id="b_d_h">
                    High
                  </span>
                  <p className="c__h">Research</p>
                  <p className="c__p">
                    User research helps you to create an optimal product for
                    users.
                  </p>
                </div>

                <div className="more">
                  <button>
                    <i className="ri-more-line"></i>
                  </button>
                </div>
              </div>

              <div className="first-card-b-content">
                <div className="card_1_avatar">
                  <img className="ava" src={ava1} />
                  {/* <img className="ava" src={ava1} /> */}
                  <img className="ava" src={ava1} />
                </div>
                <div className="c__b__data">
                  <div className="comments">
                    <i className="ri-message-2-line"></i>
                    10 comments
                  </div>
                  <div className="files">
                    <i className="ri-file-3-line"></i> 3 files
                  </div>
                </div>
              </div>
            </div>

            <div className="first-card-content-wrapper">
              <div className="first-card-h-content">
                <div className="badge">
                  <span className="b_d" id="b_d_h">
                    High
                  </span>
                  <p className="c__h">Wireframes</p>
                  <p className="c__p">
                    Low fidelity wireframes include the most basic content and
                    visuals.
                  </p>
                </div>

                <div className="more">
                  <button>
                    <i className="ri-more-line"></i>
                  </button>
                </div>
              </div>

              <div className="first-card-b-content">
                <div className="card_1_avatar">
                  <img className="ava" src={ava1} />
                  <img className="ava" src={ava1} />
                  <img className="ava" src={ava1} />
                </div>
                <div className="c__b__data">
                  <div className="comments">
                    <i className="ri-message-2-line"></i>
                    12 comments
                  </div>
                  <div className="files">
                    <i className="ri-file-3-line"></i> 0 files
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/*  */}
          <div className="second-card" id="maid__card__width">
            <div className="card-header">
              <div className="card-header-first-part">
                <img className="bulet" src={yellow} />
                <p className="h__t">To Do</p>
                <p className="h__num">3</p>
              </div>
            </div>

            <div className="first-card-content-wrapper">
              
              <div className="first-card-h-content">
                <div className="badge">
                  <span className="b_d">Low</span>
                  <p className="c__h">Onboarding Illustrations </p>
                  <img className="sec__c_img" src={sec_img} />
                </div>

                <div className="more">
                  <button>
                    <i className="ri-more-line"></i>
                  </button>
                </div>
              </div>

              <div className="first-card-b-content">
                <div className="card_1_avatar">
                  <img className="ava" src={ava1} />
                  <img className="ava" src={ava1} />
                  <img className="ava" src={ava1} />
                </div>
                <div className="c__b__data">
                  <div className="comments">
                    <i className="ri-message-2-line"></i>
                    14 comments
                  </div>
                  <div className="files">
                    <i className="ri-file-3-line"></i> 15 files
                  </div>
                </div>
              </div>
            </div>

            <div className="first-card-content-wrapper">
              <div className="first-card-h-content">
                <div className="badge">
                  <span className="b_d">Low</span>
                  <p className="c__h">Onboarding Illustrations </p>
                  {/* <img className="sec__c_img" src={sec_img} /> */}
                  <div className="s__2__imgs">
                    <img src={sec_two_1} />
                    <img src={sec_two_2} />
                  </div>
                </div>

                <div className="more">
                  <button>
                    <i className="ri-more-line"></i>
                  </button>
                </div>
              </div>

              <div className="first-card-b-content">
                <div className="card_1_avatar">
                  <img className="ava" src={ava1} />
                  <img className="ava" src={ava1} />
                  <img className="ava" src={ava1} />
                </div>
                <div className="c__b__data">
                  <div className="comments">
                    <i className="ri-message-2-line"></i>
                    14 comments
                  </div>
                  <div className="files">
                    <i className="ri-file-3-line"></i> 15 files
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/*  */}
          <div className="third-card" id="maid__card__width">
            <div className="card-header">
              <div className="card-header-first-part">
                <img className="bulet" src={blue} />
                <p className="h__t">Done</p>
                <p className="h__num">2</p>
              </div>
            </div>

            <div className="first-card-content-wrapper">
              <div className="first-card-h-content">
                <div className="badge">
                  <span className="b_d" id="b_d_C">
                    Completed
                  </span>
                  <p className="c__h">Mobile App Design</p>
                  <img className="sec__c_img" src={sec_img} />
                </div>

                <div className="more">
                  <button>
                    <i className="ri-more-line"></i>
                  </button>
                </div>
              </div>

              <div className="first-card-b-content">
                <div className="card_1_avatar">
                  <img className="ava" src={ava1} />
                  <img className="ava" src={ava1} />
                  <img className="ava" src={ava1} />
                </div>
                <div className="c__b__data">
                  <div className="comments">
                    <i className="ri-message-2-line"></i>
                    14 comments
                  </div>
                  <div className="files">
                    <i className="ri-file-3-line"></i> 15 files
                  </div>
                </div>
              </div>
            </div>

            
            <div className="first-card-content-wrapper">
              <div className="first-card-h-content">
                <div className="badge">
                  <span className="b_d" id="b_d_C">
                    Completed
                  </span>
                  <p className="c__h">Mobile App Design</p>
                  <img className="third_card" src={third__card} />
                </div>

                <div className="more">
                  <button>
                    <i className="ri-more-line"></i>
                  </button>
                </div>
              </div>

              <div className="first-card-b-content">
                <div className="card_1_avatar">
                  <img className="ava" src={ava1} />
                  <img className="ava" src={ava1} />
                  <img className="ava" src={ava1} />
                </div>
                <div className="c__b__data">
                  <div className="comments">
                    <i className="ri-message-2-line"></i>
                    14 comments
                  </div>
                  <div className="files">
                    <i className="ri-file-3-line"></i> 15 files
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/*  */}
        </div>
</div>
      </div>
      {/**/}
    </section>
  );
};

export default Admin;


