import { useState } from "react";
import scss from "./Heder.module.scss";
import frame from "../../assets/Frame 85.svg";
import search from "../../assets/Search2.svg";
import log_in from "../../assets/log_in.svg";
import escape from "../../assets/escape.svg";
import List from "../../assets/List.svg";
import frame_7 from "../../assets/Frame 7.svg";

const Heder = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobOpen, setIsMobOpen] = useState(false);

  return (
    <section className={scss.Heder}>
      <div className={scss.container}>
        <div className={scss.logo}>
          <img src={frame} alt="" />
        </div>
        <div className={scss.contai_a}>
          <a href="">Продукция</a>
          <a href="">Материалы</a>
          <a href="">О нас</a>
          <a href="">Контакты</a>
          <div className={scss.search_log_in}>
            <div className={scss.search_contai}>
              {!isSearchOpen && (
                <div className={scss.bloc_search}>
                  <img
                    src={search}
                    alt="Поиск"
                    onClick={() => setIsSearchOpen(true)}
                    className={scss.icon}
                  />
                </div>
              )}
              {isSearchOpen && (
                <div className={scss.search}>
                  <img src={search} alt="" />
                  <input type="text" placeholder="Найти" />
                  <img
                    src={escape}
                    alt="Закрыть"
                    onClick={() => setIsSearchOpen(false)}
                    className={scss.icon}
                  />
                </div>
              )}
            </div>
            <img src={log_in} alt="Логин" />
          </div>
        </div>
      </div>
      <div className={scss.container_add}>
        <div className={scss.contai_logo}>
          <div className={scss.logo}>
            <img src={frame} alt="" />
          </div>
          <div className={scss.search_log_in}>
            <div className={scss.search_contai}>
              {!isSearchOpen && (
                <img
                  src={search}
                  alt="Поиск"
                  onClick={() => setIsSearchOpen(true)}
                  className={scss.icon}
                />
              )}
              {isSearchOpen && (
                <div className={scss.search}>
                  <img src={search} alt="" />
                  <input type="text" placeholder="Найти" />
                  <img
                    src={escape}
                    alt="Закрыть"
                    onClick={() => setIsSearchOpen(false)}
                    className={scss.icon}
                  />
                </div>
              )}
            </div>
            <img src={log_in} alt="Логин" />
          </div>
        </div>
        <hr />
        <div className={scss.contai_a}>
          <a href="">Продукция</a>
          <a href="">Материалы</a>
          <a href="">О нас</a>
          <a href="">Контакты</a>
        </div>
        <hr />
      </div>
      <div className={scss.container_mob}>
        <div className={scss.logo}>
          <img src={frame} alt="" />
        </div>
        <hr />
        <div className={scss.conteiner}>
          <div className={scss.logo_mob}>
            {!isMobOpen && (
              <img
                src={List} 
                alt="меню"
                onClick={() => setIsMobOpen(true)}
                className={scss.mob_menu}
              />
            )}
            {isMobOpen && (
              <div className={scss.mob_menu_open}>
                <div className={scss.logo_menu}>
                  <img src={frame} alt="" />
                </div>
                <img
                  src={frame_7}
                  alt="закрыть"
                  onClick={() => setIsMobOpen(false)}
                  className={scss.mob_close}
                />
                <div className={scss.mob_links}>
                  <a href="">Продукция</a>
                  <a href="">Материалы</a>
                  <a href="">О нас</a>
                  <a href="">Контакты</a>
                </div>
              </div>
            )}
          </div>
          <div className={scss.contai_mob}>
            <div className={scss.search_contai}>
              {!isSearchOpen && (
                <img
                  src={search}
                  alt="Поиск"
                  onClick={() => setIsSearchOpen(true)}
                />
              )}
              {isSearchOpen && (
                <div className={scss.search}>
                  <img src={search} alt="" />
                  <input type="text" placeholder="Найти" />
                  <img
                    src={escape}
                    alt="Закрыть"
                    onClick={() => setIsSearchOpen(false)}
                  />
                </div>
              )}
            </div>
            <div className={scss.log_in}>
              <img src={log_in} alt="" />
            </div>
          </div>
        </div>
        <hr />
      </div>
    </section>
  );
};

export default Heder;
