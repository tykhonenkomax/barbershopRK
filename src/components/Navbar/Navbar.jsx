import React from 'react';
import { useState, useEffect } from 'react';
import { Button } from '../../components';
import { FaBars } from "react-icons/fa";
import { MdClose } from "react-icons/md";

import './navbar.scss';

const Navbar = () => {
    const menu = menuLinks;
    const [activeNav, setActiveNav] = useState("#home");
    const [menuShow, setMenuShow] = useState(false);
    const [lastScrollTop, setLastScrollTop] = useState(0);

    const handleClick = (e) => {
        setActiveNav(e.target.ref);
        setMenuShow(false);
    }

    // Sticky Menu Area
    useEffect(() => {
        window.addEventListener("scroll", isSticky);
        return () => {
            window.removeEventListener("scroll", isSticky);
        };
    });

    /* Method that will fix header after a specific scrollable */
    const isSticky = () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const header = document.querySelector(".header");

        scrollTop <= lastScrollTop && scrollTop !== 0
            ? (header.classList.add('sticky'))
            : (header.classList.remove('sticky'));

        setLastScrollTop(scrollTop <= 0 ? 0 : scrollTop);

        // active link effect on each section
        document.querySelectorAll('section').forEach((el, i) => {
            if (el.offsetTop - document.querySelector('.header').clientHeight <= scrollTop) {
                document.querySelectorAll('.nav li').forEach((item) => {
                    if (item.classList.contains('active')) {
                        item.classList.remove('active');
                    }
                })
                document.querySelectorAll('.nav li')[i].classList.add('active');
            }
        })
    };

    // disable scrolling when the menu is open
    useEffect(() => {
        menuShow ?
            document.body.style.overflow = 'hidden'
            : document.body.style.overflow = 'unset';
    }, [menuShow]);

    return (
        <nav className='navbar'>
            <button
                type="button"
                className={!menuShow ? "navbar__hamburger btn_show" : "navbar__hamburger btn_hide"}
                aria-label="Відкрити меню"
                aria-controls="main-navigation-menu"
                aria-expanded={menuShow}
                onClick={() => setMenuShow(true)}
            >
                <FaBars aria-hidden="true" />
            </button>
            <button
                type="button"
                className={menuShow ? "navbar__close btn_show" : "navbar__close btn_hide"}
                aria-label="Закрити меню"
                aria-controls="main-navigation-menu"
                onClick={() => setMenuShow(false)}
            >
                <MdClose aria-hidden="true" />
            </button>
            <div
                id="main-navigation-menu"
                className={menuShow ? "navbar__wrapper show" : "navbar__wrapper hide"}
                aria-hidden={!menuShow}
            >

                <nav className="nav">
                    <ul className="nav__list">
                        {menu.map((link) =>
                            <li className={link.ref === activeNav ? 'nav__item active' : 'nav__item'}
                                key={link.id}
                                onClick={(e) => handleClick(e, link.ref)}>
                                <a href={link.ref}>{link.title}</a>
                            </li>
                        )}
                        <a href="https://w.wlaunch.net/c/rock_n_roll_hair/b/4926a617-9693-11ea-8c6f-75bfbdeb2ab4/s">
                            <Button text="Записатися"/>
                        </a>
                    </ul>
                </nav>
            </div>
        </nav>
    )
}

export default Navbar;

const menuLinks = [
    {
        id: 1,
        title: "Головна",
        ref: "#home",
        active: true
    },
    {
        id: 2,
        title: "Про нас",
        ref: "#about",
        active: false
    },
    {
        id: 3,
        title: "Барбери",
        ref: "#barbers",
        active: false
    },
    {
        id: 4,
        title: "Категорії барберів",
        ref: "#services",
        active: false
    },
    {
        id: 5,
        title: "Галерея",
        ref: "#gallery",
        active: false
    },
    {
        id: 6,
        title: "Контакти",
        ref: "#contact",
        active: false
    },
    {
        id: 7,
        title: "Залишити відгук",
        ref: "https://g.page/r/CTJA_DdBBT9DEAE/review",
        active: false
    }
];
