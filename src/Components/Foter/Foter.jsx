import scss from "./Foter.module.scss";
import frame from "../../assets/Frame 85_2.svg";
import pic from "../../assets/pic.svg";
import pic_2 from "../../assets/pic_2.svg";
import pic_3 from "../../assets/pic_3.svg";
import Frama from "../../assets/Frame 199.svg";

function Foter() {
  return (
    <section className={scss.Foter}>
      <div className={scss.container}>
        <div className={scss.container_title_img}>
          <div className={scss.title}>
            <h1>Simple скетчбук</h1>
            <span>
              80 листов, твердая обложка, бумага <br /> Fabriano 200 г/м2.
              Подойдет и для <br /> графики и для акварели. Для самых <br />{" "}
              смелых творческих замыслов!
            </span>
            <button>Купить</button>
          </div>
          <div className={scss.title_mob}>
            <h1>Simple скетчбук</h1>
            <span>
              80 листов, твердая обложка, бумага Fabriano 200 г/м2. Подойдет и
              для графики и для акварели. Для самых смелых творческих замыслов!
            </span>
            <button>Купить</button>
          </div>
          <div className={scss.img}>
            <img src={pic} alt="" />
          </div>
          <div className={scss.img_mob}>
            <img src={pic_2} alt="" />
          </div>
        </div>
        <div className={scss.container_title_img_mob}>
          <div className={scss.img_mob_500}>
            <img src={pic_3} alt="" />
          </div>
          <div className={scss.title_mob_500}>
            <h1>Simple скетчбук</h1>
            <span>
              80 листов, твердая обложка, бумага Fabriano 200 г/м2. Подойдет и
              для графики и для акварели. Для самых смелых творческих замыслов!
            </span>
            <button>Купить</button>
          </div>
        </div>
        <div className={scss.contai_foter}>
          <div className={scss.logo}>
            <img src={frame} alt="" />
            <img src={Frama} alt="" />
          </div>
          <div className={scss.fot}>
            <p>SIMPLE ® 2021</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Foter;
